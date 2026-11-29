print("Загрузка модуля data")
from json import dump, load
from youtube_utils import EmptyMessage, EmptyMessageDict, Title, TitleDict
from pathlib import Path
import paths
from telegram_utils import delete_message

from typing import cast


class Data:
    games_list: list[str]
    count_sr_session: int
    count_sr_date: int
    durations: dict[str, float]
    games_log: list[str]
    process_game_id: int
    process_game_message_id: int
    empty_messages: list[EmptyMessage]
    titles: list[Title]
    last_update: int
    last_title_time: int
    time_info_message_id: int
    queue: list[int]

    def __init__(self, data_type: str) -> None:
        with open(
            Path.joinpath(paths.root_dir, "data.json"),
            "r",
            encoding="utf-8",
        ) as file:
            data = load(file)[data_type]

        if isinstance(data, dict):
            data = cast(dict[str, str], data)
            for key, value in data.items():
                setattr(self, key, value)

            if paths.is_sr_disabled:
                self.count_sr_session = 4242

        elif isinstance(data, list) and data_type == "empty_messages":
            data = cast(list[EmptyMessageDict], data)
            self.empty_messages = [EmptyMessage(**item) for item in data]

        elif isinstance(data, list) and data_type == "titles":
            data = cast(list[TitleDict], data)
            self.titles = [Title(**item) for item in data]

    def add_game_log(self, game_name: str):
        self.games_log = self.games_log[1:] + [game_name]

    def make_backup(self):
        with open(
            Path.joinpath(paths.root_dir, "data.json"), "r", encoding="utf-8"
        ) as file:
            data = load(file)

        data["stat_backup"] = data["stat"]

        with open(
            Path.joinpath(paths.root_dir, "data.json"), "w", encoding="utf-8"
        ) as file:
            dump(data, file)

    def restore_backup(self):
        backup = Data("stat_backup")
        if self.process_game_message_id != -1:
            delete_message(self.process_game_message_id)
        if self.time_info_message_id != -1:
            delete_message(self.time_info_message_id)
        for key, value in vars(backup).items():
            setattr(self, key, value)

    def __repr__(self):
        return f"class {self.__class__.__name__}(\n{'\n'.join(f'{k} = {v!r}' for k, v in vars(self).items())})"
