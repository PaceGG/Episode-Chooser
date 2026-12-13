from pathlib import Path
from typing import Iterable
from paths import video_dir


def _normalize_extensions(extension: str | Iterable[str]) -> list[str]:
    """Приводит расширение(я) к списку строк, каждое начинается с точки."""
    if isinstance(extension, str):
        extensions = [extension]
    else:
        extensions = list(extension)

    normalized: list[str] = []
    for ext in extensions:
        if not ext:
            continue
        normalized.append(ext if ext.startswith(".") else "." + ext)

    return normalized


def _iter_directories(directory: Path | Iterable[Path]) -> Iterable[Path]:
    """Возвращает итерируемое по директориям (одна или несколько)."""
    if isinstance(directory, (str, Path)):
        yield Path(directory)
    else:
        for d in directory:
            yield Path(d)


def has_files(
    directory: Path | list[Path],
    extension: str | list[str],
) -> bool:
    """
    Проверяет, есть ли хотя бы один файл с указанным расширением
    (или любым из указанных) в директории/директориях и во всех
    вложенных поддиректориях на любую глубину.

    :param directory: одна директория или список директорий
    :param extension: одно расширение или список расширений
                      (с точкой или без — нормализуется)
    :return: True, если найден хотя бы один подходящий файл
    """
    extensions = _normalize_extensions(extension)
    if not extensions:
        return False

    for root in _iter_directories(directory):
        if not root.is_dir():
            continue

        for ext in extensions:
            # rglob рекурсивно обходит все поддиректории на любую глубину
            for path in root.rglob(f"*{ext}"):
                if path.is_file():
                    return True

    return False


if __name__ == "__main__":
    obs_dir = video_dir / "OBS"
    has_videos = has_files(obs_dir, ["mkv", "mp4"])

    print(has_videos)
