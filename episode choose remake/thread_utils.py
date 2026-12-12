import functools
import threading
from typing import Callable, ParamSpec, TypeVar, overload, cast, Any

import console_setup

P = ParamSpec("P")
R = TypeVar("R")

_threads_lock = threading.Lock()
_active_threads = 0
_base_title = "Episode Chooser"


def _update_title():
    with _threads_lock:
        n = _active_threads
    console_setup.set_title(f"{_base_title} ⏳" if n > 0 else _base_title)


@overload
def in_thread(func: Callable[P, R]) -> Callable[P, R | None]: ...


@overload
def in_thread(
    *, default: bool = True
) -> Callable[[Callable[P, R]], Callable[P, R | None]]: ...


def in_thread(
    func: Callable[P, R] | None = None,
    *,
    default: bool = True,
) -> Callable[P, R | None] | Callable[[Callable[P, R]], Callable[P, R | None]]:
    def decorator(fn: Callable[P, R]) -> Callable[P, R | None]:
        @functools.wraps(fn)
        def wrapper(*args: P.args, **kwargs: P.kwargs) -> R | None:
            mutable_kwargs: dict[str, object] = dict(kwargs)
            run_in_thread = bool(mutable_kwargs.pop("in_thread", default))

            if not run_in_thread:
                return fn(
                    *args,
                    **cast(dict[str, Any], mutable_kwargs),
                )

            global _active_threads
            with _threads_lock:
                _active_threads += 1
            _update_title()

            def runner() -> None:
                global _active_threads
                try:
                    fn(
                        *args,
                        **cast(dict[str, Any], mutable_kwargs),
                    )
                finally:
                    with _threads_lock:
                        _active_threads -= 1
                    _update_title()

            threading.Thread(target=runner, daemon=False).start()
            return None

        return wrapper

    if func is not None:
        return decorator(func)
    return decorator
