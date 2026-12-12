from collections.abc import Sequence
from io import BytesIO
from typing import cast

import matplotlib.pyplot as plt
from matplotlib.axes import Axes
from matplotlib.backend_bases import Event, MouseEvent
from PIL import Image
import requests


def select_image_from_urls(
    url_list: Sequence[str],
    window_title: str = "Выбор изображения",
    window_position: tuple[int, int] = (942, 193),
    window_size: tuple[int, int] = (528, 631),
) -> str | None:
    """
    Загружает изображения по URL, показывает рабочие изображения в столбик.
    Пользователь выбирает изображение кликом на него.
    Возвращает выбранный URL или None, если изображения недоступны либо окно закрыто без выбора.
    """
    working_images: list[Image.Image] = []
    working_urls: list[str] = []
    broken_urls: list[str] = []

    for url in url_list:
        try:
            response = requests.get(url, timeout=5)
            response.raise_for_status()
            img = Image.open(BytesIO(response.content))
            working_images.append(img)
            working_urls.append(url)
        except Exception:
            broken_urls.append(url)

    if not working_images:
        print("Нет доступных изображений.")
        return None

    n = len(working_images)

    if n == 1:
        return working_urls[0]

    fig, raw_axes = plt.subplots(  # pyright: ignore[reportUnknownMemberType]
        n, 1, figsize=(6, 4 * n), squeeze=False
    )
    axes: list[Axes] = [cast(Axes, ax) for ax in raw_axes.flat]

    for ax, img in zip(axes, working_images):
        ax.imshow(img)  # pyright: ignore[reportUnknownMemberType]
        ax.axis("off")

    plt.tight_layout()

    manager = plt.get_current_fig_manager()
    if manager is not None:
        window = getattr(manager, "window", None)
        try:
            if window is not None and hasattr(window, "wm_title"):
                window.wm_title(window_title)
                window.wm_geometry(
                    f"{window_size[0]}x{window_size[1]}+{window_position[0]}+{window_position[1]}"
                )
            elif window is not None and hasattr(window, "setWindowTitle"):
                window.setWindowTitle(window_title)
                window.setGeometry(
                    window_position[0],
                    window_position[1],
                    window_size[0],
                    window_size[1],
                )
        except Exception:
            print("Не удалось установить позицию/размер/заголовок окна")

    selected_url: dict[str, str | None] = {"url": None}

    def on_click(event: Event) -> None:
        if not isinstance(event, MouseEvent):
            return
        for idx, ax in enumerate(axes):
            if ax == event.inaxes:
                selected_url["url"] = working_urls[idx]
                plt.close(fig)
                break

    fig.canvas.mpl_connect("button_press_event", on_click)
    plt.show()  # pyright: ignore[reportUnknownMemberType]

    return selected_url["url"]
