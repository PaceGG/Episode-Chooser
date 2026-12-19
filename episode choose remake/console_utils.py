from util import get_stopwatch_time
import controls
from typing import overload, Literal


@overload
def get_time(
    allow_final: Literal[False] = False,
    prompt: str = "",
    allowed_controls: Literal[None] = None,
    use_stopwatch: bool = False,
) -> int: ...


@overload
def get_time(
    allow_final: Literal[True] = True,
    prompt: str = "",
    allowed_controls: Literal[None] = None,
    use_stopwatch: bool = False,
) -> int | Literal["-"]: ...


@overload
def get_time(
    allow_final: bool = False,
    prompt: str = "",
    *,
    allowed_controls: list[str],
    use_stopwatch: bool = False,
) -> int | str: ...


def get_time(
    allow_final: bool = False,
    prompt: str = "",
    allowed_controls: list[str] | None = None,
    use_stopwatch: bool = False,
):
    """
    Возвращает int\n
    при allow_final может вернуть "-"\n
    при allowed_controls может вернуть одно из значений\n
    """
    if use_stopwatch:
        stopwatch_time = get_stopwatch_time()
    else:
        stopwatch_time = 0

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
        return stopwatch_time
    if user_content_time == "-":
        return "-"
    return user_content_time


def get_user_time():
    return get_time(allow_final=True, prompt="Время:", allowed_controls=["W"])


@overload
def get_content_time(allow_final: Literal[False]) -> int: ...


@overload
def get_content_time(allow_final: Literal[True]) -> int | Literal["-"]: ...


def get_content_time(allow_final: bool):
    return get_time(
        allow_final=allow_final,
        prompt="Введите продолжительность контента: ",
        use_stopwatch=True,
    )
