from io import BytesIO
import shutil
from PIL import Image
import requests
import win32api
import win32gui
import paths
from pathlib import Path
import difflib
from time_format import seconds_to_hhmmss
from steam_utils import select_header_by_game_name
from pyperclip import paste
import json
from typing import Literal
from dataclasses import dataclass
import typedload
from console_output import warning_color, error_color

video_formats = {".mp4", ".mkv"}
image_formats = {".png"}
header_formats = {".png", ".jpg"}
thumbnal_formats = {".png", ".jpg"}


def set_eng_layout():
    window_handle = win32gui.GetForegroundWindow()
    result = win32api.SendMessage(window_handle, 0x0050, 0, 0x04090409)
    return result


def move_files(target_dir: Path, start_index: int, game_name, initial_episode_number):
    obs_dir = paths.video_dir / "OBS"
    video_сtime = 0
    episode_number = initial_episode_number

    for file in sorted(obs_dir.iterdir(), key=lambda p: p.stat().st_birthtime):
        if file.is_file():
            if file.suffix in video_formats:
                start_index += 1
                video_сtime = move_video(
                    file, target_dir, start_index, game_name, episode_number
                )
                episode_number += 1
            elif file.suffix in image_formats and "Screenshot" in file.name:
                move_image(file, target_dir, start_index, video_сtime)
            else:
                move_file(file, target_dir)


def move_video(file: Path, target_dir, index, game_name, episode_number):
    video_ctime = file.stat().st_birthtime

    if file.stem.isdigit():
        new_name = file.stem
    else:
        new_name = f"{index}"

    new_name += f"__{game_name}-{episode_number}{file.suffix}"

    move_file(file, target_dir, new_name)

    return video_ctime


def move_image(file: Path, target_dir, index, video_ctime):
    image_ctime = file.stat().st_birthtime
    timecode = seconds_to_hhmmss(image_ctime - video_ctime)

    new_name = f"{index} {timecode}{file.suffix}"

    move_file(file, target_dir, new_name)


def move_file(file: Path, target_dir: Path, new_name=None):
    if new_name is None:
        new_name = file.name
    if file.name == new_name and file.parent == target_dir:
        return file

    target_path = target_dir / new_name

    if target_path.exists():
        stem = target_path.stem
        suffix = target_path.suffix
        counter = 1

        while target_path.exists():
            target_path = target_dir / f"{stem}({counter}){suffix}"
            counter += 1

    try:
        shutil.move(str(file), str(target_path))
        debug(f"Файл успешно перемещен в: {target_path}")
        return target_path
    except Exception as e:
        print(f"Ошибка перемещения {file}: {e}")
        return None


def move_thumbnails(dir: Path, target_dir_name=""):
    if not target_dir_name:
        target_dir_name = "!main"
    else:
        target_dir_name = target_dir_name.replace(":", "")

    target_dir = dir / target_dir_name

    target_dir.mkdir(exist_ok=True)

    for file in dir.iterdir():
        if file.is_dir():
            continue
        if file.suffix in thumbnal_formats:
            move_file(file, target_dir)


def create_game_folder(video_dir: Path, extra_name=""):
    video_dir.mkdir(exist_ok=True)
    previews_dir = video_dir / "previews"
    previews_dir.mkdir(exist_ok=True)

    extra_dir = video_dir / "extra"
    extra_dir.mkdir(exist_ok=True)

    if extra_name == "":
        extra_name = "main"
    else:
        extra_name = extra_name.replace(":", "")

    extra_name_dir = video_dir / "previews" / extra_name
    extra_name_dir.mkdir(exist_ok=True)


def header_rename(game_name: str) -> Path:
    headers_dir = Path.joinpath(paths.video_dir, "headers")
    header_path = Path.joinpath(headers_dir, game_name)

    found = False
    for ext in header_formats:
        default_file = Path.joinpath(headers_dir, f"header.{ext}")
        if default_file.exists():
            try:
                default_file.rename(header_path.with_suffix(f".{ext}"))
                found = True
                break
            except Exception as e:
                print(f"Ошибка при переименовании: {e}")
                while True:
                    pass

    if not found:
        print()
        print(f"Ошибка: {game_name}\nheader отсутствует")
        print("Установить из Steam?")
        input()

        print("Загрузка headers...")
        steam_header = select_header_by_game_name(game_name)
        saved_header = save_image_from_url(steam_header, header_path)
        if saved_header is not None:
            steam_logo = steam_header.replace("header.jpg", "logo.png")
            obs_dir = paths.video_dir / game_name / "logo"
            save_image_from_url(steam_logo, obs_dir)
            return saved_header

        while True:
            pass


def save_image_from_url(url: str, save_path: Path) -> Path | None:
    """
    Скачивает изображение по URL и сохраняет его в файл.

    Параметры:
    - url: str — URL изображения
    - save_path: Path — путь и имя файла для сохранения (например, Path("image.png"))

    Возвращает:
    - True, если изображение успешно сохранено
    - False, если произошла ошибка
    """
    ext = url.split(".")[-1]
    save_path = save_path.with_suffix(f".{ext}")
    try:
        response = requests.get(url, timeout=10)
        response.raise_for_status()
        img = Image.open(BytesIO(response.content))
        save_path.parent.mkdir(parents=True, exist_ok=True)
        img.save(save_path)
        print(f"Изображение сохранено: {save_path}")
        return save_path
    except Exception as e:
        print(f"Ошибка при сохранении изображения: {e}")
        return None


def intc(s):
    n = ""
    for c in s:
        if c.isdigit():
            n += c

    return n


def sumtime(time: str):
    if time.count(":") == 1:
        time += ":00"
    time_split = time.split(":")
    return int(time_split[-2]) + int(time_split[-3]) * 60


@dataclass
class StopwatchResponse:
    checkKey: Literal["episode_chooser"]
    sessionRemainingMinutes: int


def get_stopwatch_time() -> int:
    time = 0

    try:
        clipboard = paste()
        raw_data = json.loads(clipboard)
        data = typedload.load(raw_data, StopwatchResponse)
        clipboard_time = data.sessionRemainingMinutes
        time = clipboard_time
        print(f"В буфере обмена есть время контента: {clipboard_time}")
    except:
        ...

    return time


class VideosErrors:
    def __init__(
        self, durations: list[int], total_duration_limit: int, min_duration: int
    ):
        """Продолжительность в секундах
        Args:
            durations: Последовательность продолжительностей видео
            total_duration_limit: Ограничение на общую максимальную продолжительность видео
            min_duration: Минимальная продолжительность одного видео
        """
        self.has_errors = False
        self.extra_videos_count = 0
        self.short_videos_count = 0

        total_duration = 0

        for duration in durations:
            if total_duration >= total_duration_limit:
                self.extra_videos_count += 1
                self.has_errors = True
            if duration < min_duration:
                self.short_videos_count += 1
                self.has_errors = True

            total_duration += duration

    def print_warnings(self):
        if self.extra_videos_count > 0:
            print(
                error_color(
                    f"!! {self.extra_videos_count} {plural('лишнее', self.extra_videos_count)} видео. Переместите {plural('его', self.extra_videos_count)} !!"
                )
            )

        if self.short_videos_count > 0:
            print(
                warning_color(
                    f"{self.short_videos_count} {plural('короткое', self.short_videos_count)} видео. Проверьте {plural('его', self.short_videos_count)}"
                )
            )

        if self.has_errors:
            exit()


def find_best_match(
    game_name: str,
    games_directory: Path,
    default_dirs: list[Path] = [
        Path(r"D:\Files\Desktop"),
        Path(r"C:\Users\yura3\Desktop"),
        Path(r"C:\Users\Public\Desktop"),
    ],
) -> Path | None:
    folders = [folder for folder in games_directory.iterdir() if folder.is_dir()]
    folder_names = [folder.name for folder in folders]

    # Ищем лучшую папку для игры
    best_match = difflib.get_close_matches(game_name, folder_names, n=1, cutoff=0.8)
    if not best_match:
        return None

    # Достаем найденную папку игры (оригинальный регистр из списка совпадений)
    game_directory = next(folder for folder in folders if folder.name == best_match[0])

    # Проверяем, есть ли уже готовый ярлык game.lnk или game.url
    for suffix in [".lnk", ".url"]:
        game_lnk = game_directory / f"game{suffix}"
        if game_lnk.exists():
            return game_lnk

    # Ищем лучший ярлык внутри самой папки игры
    game_links = [
        link
        for link in game_directory.iterdir()
        if link.suffix.lower() in [".lnk", ".url"]
    ]
    best_links = difflib.get_close_matches(
        game_name, [link.name for link in game_links], n=1, cutoff=0.5
    )

    if best_links:
        return next(link for link in game_links if link.name == best_links[0])

    for default_dir in default_dirs:
        if not default_dir.exists():
            continue

        default_links = [
            link
            for link in default_dir.iterdir()
            if link.suffix.lower() in [".lnk", ".url"]
        ]
        best_default = difflib.get_close_matches(
            game_name, [link.name for link in default_links], n=1, cutoff=0.5
        )

        if best_default:
            best_link = next(
                link for link in default_links if link.name == best_default[0]
            )
            # Переносим и переименовываем в папку игры
            new_link = game_directory / f"game{best_link.suffix.lower()}"
            shutil.move(str(best_link), str(new_link))
            return new_link

    return None


def exit(text: str = ""):
    print(text)
    while True:
        ...


def plural(word: str, count):
    plural_map = {
        "лишнее": ["лишнее", "лишних"],
        "его": ["его", "их"],
        "короткое": ["короткое", "коротких"],
    }

    if word not in plural_map.keys():
        return word

    if count == 1:
        index = 0
    else:
        index = 1

    return plural_map[word][index]


def debug(s, debug_on=False):
    if debug_on:
        print(s)


def is_number(x: object) -> bool:
    if isinstance(x, bool):
        return False

    if isinstance(x, (int, float, complex)):
        return True

    if isinstance(x, str):
        try:
            float(x)
            return True
        except ValueError:
            return False

    return False


if __name__ == "__main__":
    # default_dirs: list[Path] = [
    #     Path(r"D:\Files\Desktop"),
    #     Path(r"C:\Users\yura3\Desktop"),
    #     Path(r"C:\Users\Public\Desktop"),]
    # game_name = "REANIMAL"
    # for default_dir in default_dirs:
    #     if not default_dir.exists():
    #         continue

    #     default_links = [
    #         link
    #         for link in default_dir.iterdir()
    #         if link.suffix.lower() in [".lnk", ".url"]
    #     ]
    #     best_default = difflib.get_close_matches(
    #         game_name, [link.name for link in default_links], n=1, cutoff=0.5
    #     )

    #     print(default_links)
    #     print(best_default)

    # print(find_best_match("Reanimal", Path(r"D:\Games")))

    move_thumbnails(Path(r"D:\Files\Videos\Teardown\previews"), "Art: Vandals")
