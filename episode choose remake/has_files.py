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
    directory: Path | Iterable[Path],
    extension: str | Iterable[str],
) -> list[Path]:
    """
    Возвращает список всех файлов с указанным расширением
    (или любым из указанных) в директории/директориях
    и во всех вложенных поддиректориях.

    :param directory: одна директория или итерируемый список директорий
    :param extension: одно расширение или список расширений
    :return: список найденных файлов Path
    """
    extensions = _normalize_extensions(extension)
    if not extensions:
        return []

    found_files: list[Path] = []

    for root in _iter_directories(directory):
        if not root.is_dir():
            continue

        for ext in extensions:
            for path in root.rglob(f"*{ext}"):
                if path.is_file() and path not in found_files:
                    found_files.append(path)

    return found_files


if __name__ == "__main__":
    videos = has_files(video_dir, ["mkv", "mp4"])

    print(videos)
