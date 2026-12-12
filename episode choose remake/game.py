print("Загрузка модуля game")
from genericpath import getctime
from os import error
import os
from turtle import color
import paths
import json
from pathlib import Path
from time_format import time_format, today
from data import Data
from roulette import spin_roulette
from util import *
from youtube_utils import add_titles, add_empty_message
from directory_statistics import *
from pyperclip import paste
import telegram_utils
from console_output import hr
from console_output import warning_color, color_hex
import controls

from typing import TypedDict, overload, Literal


def get_short_name(name):
    local = {
        "Return to Castle Wolfenstein": "Wolfenstein",
        "Far Cry Primal": "Far Cry",
        "SnowRunner [ng+]": "SR",
        "Far Cry New Dawn": "Far Cry",
        "Battlefield Hardline": "Battlefield",
        "The Dark Pictures Anthology: Man of Medan": "Man of Medan",
    }

    if name in local:
        return local[name]

    s = ""
    break_chars = {":", "["}
    for c in name:
        c: str
        if c in break_chars or c.isnumeric():
            break
        s += c
    name = s.strip()

    l = []
    break_words = ["Remastered", "II"]
    for s in name.split(" "):
        if s in break_words:
            break
        l.append(s)
    if len(l) <= 2:
        name = " ".join(l)
    else:
        name = "".join([s[0] for s in l])

    return name


class GameDict(TypedDict):
    name: str
    count_session: int
    count_episode: int
    time_limit: int
    content_time: int
    user_time: int


class Game:
    def __init__(self, name: str, **kwargs: str):
        print(f"Инициализация {name}")
        try:
            self.id = paths.game_names.index(name)
        except ValueError:
            raise ValueError(f"Unknown game: {name}")

        self.name = name
        self.safe_name = kwargs.get("safe_name", name.replace(":", ""))
        self.short_name = get_short_name(name)
        self.extra_name = paths.extra_names[self.id]
        self.full_name = (
            f"{self.name}{f': {self.extra_name}' if self.extra_name else ''}"
        )

        self.color = paths.game_colors[self.id]
        self.colored_name = color_hex(self.name, self.color)

        # self.game_path = paths.game_paths[self.id]
        self.game_path = find_best_match(self.name, paths.games_dir)
        if self.game_path == None:
            print()
            print(hr("Ошибка инициализации", color="#ff0000"))
            print(f"{name}\nНе удалось найти путь к ярлыку игры.")
            while True:
                ...
        self.video_dir = Path.joinpath(paths.video_dir, self.safe_name)
        create_game_folder(self.video_dir, self.extra_name)

        stat = Data("stat")
        with open(
            Path.joinpath(paths.root_dir, "data.json"), "r", encoding="utf-8"
        ) as file:
            if self.name not in stat.games_list and self.id != 2:
                game_data: GameDict = {
                    "name": self.name,
                    "count_session": 0,
                    "count_episode": 0,
                    "time_limit": 120,
                    "content_time": 0,
                    "user_time": 0,
                }
                self.is_game_new = True
            else:
                game_data = json.load(file)["game"][self.id]
                self.is_game_new = False

        self.count_session = game_data["count_session"]
        self.count_episode = game_data["count_episode"]
        self.time_limit = game_data["time_limit"]
        self.content_time = game_data["content_time"]
        self.user_time = game_data["user_time"]

        if self.count_episode == self.count_session == 0:
            self.is_game_new = True

        self.chance = 1
        self.is_selected = False

        header_dir = paths.video_dir / "headers"
        header_extensions = [".jpg", ".png"]

        for ext in header_extensions:
            candidate = header_dir / f"{self.safe_name}{ext}"
            if candidate.exists():
                self.header = candidate
                break
        else:
            self.header = header_rename(self.safe_name)

    def content_time_format(self):
        content_time_debt = -self.content_time
        return f"{'+' if content_time_debt > 0 else ''}{content_time_debt}"

    def __repr__(self):
        return f"class {self.__class__.__name__}(\n{'\n'.join(f'{k} = {v!r}' for k, v in vars(self).items())})"

    def as_dict(self):
        return {
            "name": self.name,
            "count_session": self.count_session,
            "count_episode": self.count_episode,
            "time_limit": self.time_limit,
            "content_time": self.content_time,
            "user_time": self.user_time,
        }


def chance_calculate(
    games: list[Game], process_game_id: int = -1, queue: list[int] = []
):
    games[0].chance = 1
    games[1].chance = 1
    games[2].chance = 0

    count_session = [game.count_session for game in games[:2]]
    if process_game_id != -1:
        count_session[process_game_id] += 1

    for i in range(2):
        count_session[i] += queue.count(i)

    min_index = 0 if count_session[0] <= count_session[1] else 1
    games[min_index].chance += abs(count_session[0] - count_session[1])


def new_game(games: list[Game], stat: Data):
    for game in games[:2]:
        debug(f"{game.name}: {game.is_game_new}")
        if (
            game.is_game_new
            and stat.process_game_id == -1
            and games[game.id].video_dir.stat().st_birthtime
            > games[not (game.id)].video_dir.stat().st_birthtime
        ):
            stat.games_list[game.id] = game.name
            stat.queue = []

            games[(not game.id)].count_session = 0
            if stat.count_sr_session < 5:
                stat.count_sr_session = 5

            game.is_selected = True
            game.is_game_new = False


def get_selected_game(games: list[Game]):
    return next((game for game in games if game.is_selected), None)


def clear_selection(games: list[Game]):
    for game in games:
        game.is_selected = False


@overload
def select_game(
    games: list[Game],
    stat: Data,
    skip_roulette: bool = False,
    make_selection: Literal[True] = True,
    allow_queue: bool = True,
    allow_new_game: bool = True,
) -> Game: ...


@overload
def select_game(
    games: list[Game],
    stat: Data,
    skip_roulette: bool = False,
    make_selection: Literal[False] = False,
    allow_queue: bool = True,
    allow_new_game: bool = True,
) -> Game | None: ...


def select_game(
    games: list[Game],
    stat: Data,
    skip_roulette=False,
    make_selection: bool = True,
    allow_queue=True,
    allow_new_game=True,
) -> Game | None:
    # force new game (not in game list)
    selected_game = next((game for game in games[:2] if game.is_selected), None)
    if selected_game is not None:
        return selected_game

    # force from queue
    if len(stat.queue) > 0 and allow_queue:
        queue_game_id = stat.queue[0]
        games[queue_game_id].is_selected = make_selection
        return games[queue_game_id]

    # force new game (episodes == 0)
    # for game in games[:2]:
    #     if game.count_episode == 0:
    #         game.is_selected = make_selection
    #         return game

    # force new game (sessions == 0 and later game)
    if games[0].count_session == games[1].count_session == 0 and allow_new_game:
        if (
            games[0].video_dir.stat().st_birthtime
            < games[1].video_dir.stat().st_birthtime
        ):
            games[1].is_selected = make_selection
            return games[1]
        else:
            games[0].is_selected = make_selection
            return games[0]

    # force sr
    try:
        if stat.count_sr_session <= 0 and stat.count_sr_date <= today():
            games[2].is_selected = make_selection
            return games[2]
    except:
        pass

    # force unpopular game (games_log)
    if len(set(stat.games_log)) == 1:
        unpopular_game = next(
            (game for game in games[:2] if game.name not in stat.games_log), None
        )
        if unpopular_game is not None:
            unpopular_game.is_selected = make_selection
            return unpopular_game

    # no force
    if make_selection:
        selected_game = spin_roulette(games, skip=skip_roulette)
        selected_game.is_selected = make_selection
        return selected_game
    else:
        return False


def run_game(games: list[Game], stat: Data):
    selected_game = get_selected_game(games)

    print(f"Нажмите Enter, чтобы запустить...")
    print(f"{selected_game.full_name}")
    print(
        f"::({time_format(selected_game.time_limit)}):: [{selected_game.content_time_format()}]\n"
    )
    labels = {"-": "Пропустить запуск"}
    response = controls.get(labels)

    stat.make_backup()

    caption = f"{selected_game.short_name} № {selected_game.count_episode + 1}... {time_format(selected_game.time_limit)} [{selected_game.content_time_format()}]"
    stat.process_game_message_id = telegram_utils.send_image(
        selected_game.header, caption
    )

    if selected_game.id != 2:
        stat.add_game_log(selected_game.name)
        stat.queue = stat.queue[1:]

    chance_calculate(games)

    stat.process_game_id = selected_game.id

    return selected_game.game_path if response != "-" else "skip-run"


def unfinished_process(games: list[Game], stat: Data, duration: int):
    unfinished_game = games[stat.process_game_id]

    # склонение существительного
    time_left = unfinished_game.time_limit - duration
    if time_left % 10 == 1 and time_left % 100 != 11:
        form = "минута"
    elif time_left % 10 in {2, 3, 4} and not (time_left % 100 in {12, 13, 14}):
        form = "минуты"
    else:
        form = "минут"

    caption = f"{unfinished_game.full_name} № {unfinished_game.count_episode + 1}... {time_format(time_left)} [{unfinished_game.content_time_format()}]"
    telegram_utils.edit_caption(caption, stat.process_game_message_id)

    print(
        f"Сессия {unfinished_game.colored_name} ещё не завершена\nосталось {int(time_left)} {form}"
    )
    print("Запустить?")

    allowed_controls = ["-", "D", "--", "Q", "R", "I"]
    confirm = controls.get(allowed_controls)
    if confirm == "-":
        return "finish"
    elif confirm == "--":
        stat.restore_backup()
        return "redo"
    elif confirm == "Q":
        return "queue"
    elif confirm == "R":
        return "restart"
    elif confirm == "D":
        return "drop"
    elif confirm == "I":
        move_files(
            paths.video_dir / "OBS",
            get_disk_video(games),
            game_name=unfinished_game.short_name,
            initial_episode_number=unfinished_game.count_episode + 1,
        )
        return "reindex"

    return unfinished_game.game_path


def finished_process(
    games: list[Game],
    stat: Data,
    empty_messages,
    titles,
    is_last_session: bool,
    durations,
    is_final: bool | None = None,
):
    if is_final is None:
        is_final = is_last_session
    process_game_id = stat.process_game_id
    message_id = stat.process_game_message_id
    processed_game = games[process_game_id]
    duration = sum(durations) // 60
    extra_videos = count_extra_videos(durations, processed_game.time_limit)

    if is_last_session:
        duration = 120
    count_videos = get_count_videos()

    if not is_last_session:
        print(f"В {processed_game.colored_name}")
        print(f"есть {count_videos} видео продолжительностью {int(duration)} минут.")
        if extra_videos > 0:
            print(
                warning_color(
                    f"{extra_videos} {plural('лишнее', extra_videos)} видео. Переместите {plural('его', extra_videos)}"
                )
            )
            # TODO: автоматическое перемещение лишних видео
            exit()
        print("Добавить их к сумме?")
        user_time = controls.get(["W", "-"], with_numbers=True, prompt="Время: ")
    else:
        user_time = "-"

    if user_time == "":
        user_time = duration
    elif user_time == "-":
        user_time = games[process_game_id].time_limit
        is_last_session = True
    elif ":" in str(user_time):
        user_time = sumtime(user_time)
    elif user_time in {"W", "w"}:
        return processed_game.game_path
    else:
        user_time = int(user_time)
    processed_game.user_time = user_time
    equalize_time_limit(games, stat)

    processed_game.count_session += 1

    if processed_game.id != 2:
        stat.count_sr_session -= 1
    else:
        stat.count_sr_session += 5
        stat.count_sr_date = today() + 7 * 24 * 60 * 60

    print("\n" * 4)

    if not is_last_session:
        try:
            bufer_user_content_time = (
                sumtime(paste().split("\n")[-2].split()[1]) - 40 * get_count_videos()
            )
            print(f"В буфере обмена есть время контента: {bufer_user_content_time}")
        except:
            bufer_user_content_time = 0
        user_content_time = controls.get(
            ["-"], with_numbers=True, prompt="Введите продолжительность контента: "
        )
    else:
        user_content_time = "-"

    if user_content_time == "":
        user_content_time = bufer_user_content_time
    elif str(user_content_time).isdigit():
        val = int(user_content_time)
        if val >= 30:
            user_content_time = val - 40 * get_count_videos()
        else:
            user_content_time = val
    elif ":" in str(user_content_time):
        user_content_time = sumtime(user_content_time) - 40 * get_count_videos()
    elif " " in str(user_content_time):
        user_content_time = (
            sum([int(i) for i in user_content_time.split(" ") if i != ""])
            - 40 * get_count_videos()
        )
    elif user_content_time == "-":
        user_content_time = 0
        is_last_session = True
    else:
        user_content_time = int(user_content_time)
    processed_game.content_time += user_content_time

    add_titles(titles, processed_game, count_videos, is_final)
    add_empty_message(
        empty_messages, processed_game, count_videos, durations, message_id
    )
    telegram_utils.edit_caption(
        f"{processed_game.full_name}: № {processed_game.count_episode + 1}{f'-{processed_game.count_episode + count_videos}' if count_videos > 1 else ''}",
        message_id,
    )

    telegram_utils.delete_message(stat.time_info_message_id)
    stat.time_info_message_id = -1

    stat.process_game_id = -1
    stat.process_game_message_id = -1

    move_files(
        processed_game.video_dir,
        get_disk_video(games),
        game_name=processed_game.short_name,
        initial_episode_number=processed_game.count_episode + 1,
    )

    if is_final:
        print("Сбросить эпизоды?")
        choice = controls.get(["Y"], with_empty=True)
        if choice == "Y":
            processed_game.count_episode = 0
            processed_game.content_time = 0
        else:
            processed_game.count_episode += count_videos
    else:
        processed_game.count_episode += count_videos


def equalize_time_limit(games: list[Game], stat: Data):
    processed_game = games[stat.process_game_id]

    processed_game.time_limit -= processed_game.user_time - 120

    if processed_game.id != 2:
        difference = 120 - max(games[:2], key=lambda game: game.time_limit).time_limit

        for game in games[:2]:
            game.time_limit += difference
            game.user_time = 0

            if game.time_limit <= 0:
                game.time_limit += 120
                game.count_session += 1
                stat.count_sr_session -= 1
                stat.add_game_log(game.name)
    else:
        processed_game.user_time = 0
        while processed_game.time_limit <= 0:
            processed_game.time_limit += 120
            processed_game.count_session += 1
            stat.count_sr_session += 5
            stat.count_sr_date = today() + 7 * 24 * 60 * 60
