import functools
import json
import threading
from pathlib import Path
from typing import (
    Callable,
    ParamSpec,
    Protocol,
    TypeAlias,
    TypeVar,
    TypedDict,
    cast,
)

import requests
import paths
from thread_utils import in_thread


FAILED_TASKS_FILE: Path = paths.root_dir / "failed_telegram_tasks.json"
MAX_ID_MAP_SIZE: int = 100

_file_lock = threading.Lock()

P = ParamSpec("P")
R = TypeVar("R")


class TelegramResult(TypedDict, total=False):
    ok: bool
    result: int | bool | "TelegramMessageResult"


class TelegramMessageResult(TypedDict, total=False):
    message_id: int


class FailedTask(TypedDict):
    func_name: str
    args: list[JsonValue]
    kwargs: dict[str, JsonValue]


class FailedTasksData(TypedDict):
    tasks: dict[str, FailedTask]
    id_map: dict[str, int]


JsonPrimitive: TypeAlias = str | int | float | bool | None
JsonValue: TypeAlias = JsonPrimitive | list["JsonValue"] | dict[str, "JsonValue"]


class TelegramCallable(Protocol):
    def __call__(
        self,
        *args: object,
        **kwargs: object,
    ) -> object: ...


class ModuleNamespace(Protocol):
    def get(self, key: str) -> object | None: ...


def _read_data() -> FailedTasksData:
    default_structure: FailedTasksData = {
        "tasks": {},
        "id_map": {},
    }

    if not FAILED_TASKS_FILE.exists():
        return default_structure

    try:
        with FAILED_TASKS_FILE.open("r", encoding="utf-8") as file:
            raw_data: object = json.load(file)

        if not isinstance(raw_data, dict):
            return default_structure

        tasks = raw_data.get("tasks")
        id_map = raw_data.get("id_map")

        if not isinstance(tasks, dict) or not isinstance(id_map, dict):
            return default_structure

        parsed_tasks: dict[str, FailedTask] = {}
        parsed_id_map: dict[str, int] = {}

        for key, value in tasks.items():
            if not isinstance(key, str) or not isinstance(value, dict):
                return default_structure

            func_name = value.get("func_name")
            args = value.get("args")
            kwargs = value.get("kwargs")

            if (
                not isinstance(func_name, str)
                or not isinstance(args, list)
                or not isinstance(kwargs, dict)
            ):
                return default_structure

            if not all(
                isinstance(arg, (str, int, float, bool, type(None), list, dict))
                for arg in args
            ):
                return default_structure

            parsed_tasks[key] = {
                "func_name": func_name,
                "args": cast(list[JsonValue], args),
                "kwargs": cast(dict[str, JsonValue], kwargs),
            }

        for key, value in id_map.items():
            if not isinstance(key, str) or not isinstance(value, int):
                return default_structure

            parsed_id_map[key] = value

        return {
            "tasks": parsed_tasks,
            "id_map": parsed_id_map,
        }

    except (OSError, json.JSONDecodeError, TypeError, ValueError):
        return default_structure


def _clean_id_map(id_map: dict[str, int]) -> dict[str, int]:
    if len(id_map) <= MAX_ID_MAP_SIZE:
        return id_map

    keys_to_keep = list(id_map.keys())[-MAX_ID_MAP_SIZE:]

    return {key: id_map[key] for key in keys_to_keep}


def _write_data(data: FailedTasksData) -> None:
    data["id_map"] = _clean_id_map(data["id_map"])

    with FAILED_TASKS_FILE.open("w", encoding="utf-8") as file:
        json.dump(
            data,
            file,
            ensure_ascii=False,
            indent=4,
        )


def _get_next_temp_id(tasks: dict[str, FailedTask]) -> int:
    existing_ids = [
        int(key) for key in tasks if key.startswith("-") and int(key) <= -1000
    ]

    if not existing_ids:
        return -1000

    return min(existing_ids) - 1


def serialize_args(
    args: tuple[object, ...],
    kwargs: dict[str, object],
) -> tuple[list[JsonValue], dict[str, JsonValue]]:
    serialized_args: list[JsonValue] = [
        str(arg) if isinstance(arg, Path) else cast(JsonValue, arg) for arg in args
    ]

    serialized_kwargs: dict[str, JsonValue] = {
        key: str(value) if isinstance(value, Path) else cast(JsonValue, value)
        for key, value in kwargs.items()
    }

    return serialized_args, serialized_kwargs


def save_failed_send(
    func_name: str,
    args: list[JsonValue],
    kwargs: dict[str, JsonValue],
) -> int:
    with _file_lock:
        data = _read_data()
        temp_id = _get_next_temp_id(data["tasks"])

        data["tasks"][str(temp_id)] = {
            "func_name": func_name,
            "args": args,
            "kwargs": kwargs,
        }

        _write_data(data)

        return temp_id


def resolve_message_id(msg_id: int) -> int:
    if msg_id >= 0:
        return msg_id

    with _file_lock:
        data = _read_data()
        real_id = data["id_map"].get(str(msg_id))

        if real_id is not None:
            return real_id

    return msg_id


def telegram_delay(
    func: Callable[P, R],
) -> Callable[P, R | int | None | TelegramResult]:
    @functools.wraps(func)
    def wrapper(
        *args: P.args,
        **kwargs: P.kwargs,
    ) -> R | int | None | TelegramResult:
        func_name = func.__name__

        mutable_kwargs: dict[str, object] = dict(kwargs)
        mutable_args: list[object] = list(args)

        use_delay = bool(mutable_kwargs.pop("delay", True))

        msg_id: int | None = None

        if func_name in ("edit_message", "edit_caption", "delete_message"):
            if "message_id" in mutable_kwargs:
                raw_msg_id = mutable_kwargs["message_id"]
                msg_id = int(cast(int | str, raw_msg_id))

            elif len(mutable_args) >= 2 and func_name in (
                "edit_message",
                "edit_caption",
            ):
                msg_id = int(cast(int | str, mutable_args[1]))

            elif len(mutable_args) >= 1 and func_name == "delete_message":
                msg_id = int(cast(int | str, mutable_args[0]))

        if msg_id is not None and msg_id < 0:
            temp_id = msg_id
            real_id = resolve_message_id(temp_id)

            if real_id > 0:
                if "message_id" in mutable_kwargs:
                    mutable_kwargs["message_id"] = real_id

                elif len(mutable_args) >= 2 and func_name in (
                    "edit_message",
                    "edit_caption",
                ):
                    mutable_args[1] = real_id

                elif len(mutable_args) >= 1 and func_name == "delete_message":
                    mutable_args[0] = real_id

            else:
                with _file_lock:
                    data = _read_data()
                    key = str(temp_id)

                    if func_name == "delete_message":
                        data["tasks"].pop(key, None)
                        _write_data(data)

                        return cast(
                            R | int | None | TelegramResult,
                            {"ok": True, "result": True},
                        )

                    if key in data["tasks"]:
                        task = data["tasks"][key]

                        new_content: object = (
                            mutable_args[0]
                            if mutable_args
                            else mutable_kwargs.get("new_text")
                            or mutable_kwargs.get("new_caption")
                        )

                        serialized_content = serialize_args(
                            (new_content,),
                            {},
                        )[0][0]

                        if task["func_name"] in (
                            "send_message",
                            "edit_message",
                        ):
                            if task["args"]:
                                task["args"][0] = serialized_content
                            else:
                                task["kwargs"]["text"] = serialized_content

                        elif task["func_name"] in (
                            "send_image",
                            "edit_caption",
                        ):
                            if len(task["args"]) > 1:
                                task["args"][1] = serialized_content
                            else:
                                task["kwargs"]["caption"] = serialized_content

                        _write_data(data)

                        return cast(
                            R | int | None | TelegramResult,
                            {
                                "ok": True,
                                "result": {
                                    "message_id": temp_id,
                                },
                            },
                        )

        s_args, s_kwargs = serialize_args(
            tuple(mutable_args),
            mutable_kwargs,
        )

        try:
            return func(
                *cast(tuple[object, ...], tuple(mutable_args)),
                **cast(dict[str, object], mutable_kwargs),
            )

        except requests.exceptions.RequestException:
            if not use_delay:
                raise  # или return None, если не нужно пробрасывать ошибку

            if func_name in ("send_message", "send_image"):
                temp_id = save_failed_send(
                    func_name,
                    s_args,
                    s_kwargs,
                )
                return temp_id

            if func_name in ("edit_message", "edit_caption"):
                save_failed_send(
                    func_name,
                    s_args,
                    s_kwargs,
                )

            return None

    return wrapper


@in_thread
def retry_failed_tasks(
    module_namespace: dict[str, object] | None = None,
) -> None:
    if module_namespace is None:
        import telegram_utils

        module_namespace = telegram_utils.__dict__

    with _file_lock:
        data = _read_data()

    tasks = data["tasks"]

    if not tasks:
        return

    for temp_id_str, task in list(tasks.items()):
        func_name = task["func_name"]
        args = task["args"]
        kwargs = task["kwargs"]

        func = module_namespace.get(func_name)

        if not callable(func):
            continue

        try:
            real_func = getattr(func, "__wrapped__", func)

            if not callable(real_func):
                continue

            res: object = real_func(*args, **kwargs)

            with _file_lock:
                current_data = _read_data()
                current_data["tasks"].pop(temp_id_str, None)

                real_id: int | None = None

                if isinstance(res, int) and res > 0:
                    real_id = res

                elif isinstance(res, dict):
                    result = res.get("result")

                    if isinstance(result, dict):
                        message_id = result.get("message_id")

                        if isinstance(message_id, int) and message_id > 0:
                            real_id = message_id

                if real_id is not None:
                    current_data["id_map"][temp_id_str] = real_id

                _write_data(current_data)

        except Exception:
            continue


retry_failed_tasks()
