from util import get_stopwatch_time
import controls
from typing import overload, Literal


@overload
def get_time(allow_final: Literal[False] = False, prompt: str = "") -> int: ...


@overload
def get_time(
    allow_final: Literal[True] = True, prompt: str = ""
) -> int | Literal["-"]: ...


def get_time(allow_final: bool = False, prompt: str = ""):
    stopwatch_time = get_stopwatch_time()
    allowed_controls: list[str] = []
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
