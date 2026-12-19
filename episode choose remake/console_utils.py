from util import get_stopwatch_time
import controls
from typing import overload, Literal, cast


@overload
def get_time(
    allow_final: Literal[False] = False,
    prompt: str = "",
    allowed_controls: Literal[None] = None,
    default: int = 0,
) -> int: ...


@overload
def get_time(
    allow_final: Literal[True] = True,
    prompt: str = "",
    allowed_controls: Literal[None] = None,
    default: int = 0,
) -> int | Literal["-"]: ...


@overload
def get_time(
    allow_final: bool = False,
    prompt: str = "",
    *,
    allowed_controls: list[str],
    default: int = 0,
) -> int | str: ...


def get_time(
    allow_final: bool = False,
    prompt: str = "",
    allowed_controls: list[str] | None = None,
    default: int = 0,
):
    """
    Возвращает int\n
    при allow_final может вернуть "-"\n
    при allowed_controls может вернуть одно из значений\n
    при пустом вводе, возвращает default
    """
    if allowed_controls is None:
        allowed_controls = []
    else:
        allowed_controls = allowed_controls.copy()

    if allow_final:
        allowed_controls.append("-")

    user_content_time = controls.get(
        allowed_controls,
        with_numbers=True,
        prompt=prompt,
    )

    if user_content_time == "":
        return default
    if user_content_time == "-":
        return "-"
    return user_content_time


def get_user_time(default: int = 0) -> int | Literal["-", "W"]:
    return cast(
        int | Literal["-", "W"],
        get_time(
            allow_final=True, prompt="Время:", allowed_controls=["W"], default=default
        ),
    )


@overload
def get_content_time(allow_final: Literal[False]) -> int: ...


@overload
def get_content_time(allow_final: Literal[True]) -> int | Literal["-"]: ...


def get_content_time(allow_final: bool):
    stopwatch_time = get_stopwatch_time()
    return get_time(
        allow_final=allow_final,
        prompt="Введите продолжительность контента: ",
        default=stopwatch_time,
    )
