import util
from typing import NamedTuple
from typing import Literal, overload


CONTROLS_LABELS = {
    "-": "Финальная сессия",
    "--": "Откат",
    "Q": "Добавить игру в очередь",
    "R": "Рестарт приложения",
    "W": "Запуск игры",
    "D": "Дроп игры",
    "Y": "Сбросить эпизоды",
    "I": "Проиндексировать файлы",
}

Controls = list[str]
Labels = dict[str, str]


class ControlsSettings(NamedTuple):
    controls: list[str]
    labels: dict[str, str]


def get_controls_settings(
    controls_or_labels: Controls | Labels | None,
) -> ControlsSettings:
    match controls_or_labels:
        case list():
            controls = controls_or_labels
            labels = CONTROLS_LABELS
        case dict():
            labels = controls_or_labels
            controls = list(labels)
        case None:
            labels = CONTROLS_LABELS
            controls = list(CONTROLS_LABELS)

    return ControlsSettings(controls=controls, labels=labels)


def print_controls(
    controls: list[str] | None = None,
    labels: dict[str, str] | None = None,
):
    if labels is None:
        labels = CONTROLS_LABELS
    if controls is None:
        controls = list(labels.keys())

    for control in controls:
        label = labels.get(control)
        if label is None:
            continue
        print(f"[{control}] {label}")


@overload
def get(
    allowed: Controls | Labels | None = None,
    prompt: str = "",
    with_numbers: Literal[False] = False,
    with_empty: bool = True,
) -> str: ...


@overload
def get(
    allowed: Controls | Labels | None = None,
    prompt: str = "",
    with_numbers: Literal[True] = True,
    with_empty: bool = True,
) -> str | int: ...


def get(
    allowed: Controls | Labels | None = None,
    prompt: str = "",
    with_numbers: bool = False,
    with_empty: bool = True,
) -> str | int:
    """
    Возвращает строку из allowed\n
    при with_numbers может вернуть int\n
    при with_empty может вернуть пустую строку\n
    """
    controls, labels = get_controls_settings(allowed)

    print_controls(controls, labels)
    while True:
        control = input(prompt).upper()

        if control == "" and with_empty:
            return control

        if control in controls:
            return control

        if util.is_number(control) and with_numbers:
            return int(control)
