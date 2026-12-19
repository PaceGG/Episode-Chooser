from util import get_stopwatch_time


def get_time() -> int | str:
    try:
        print(f"В буфере обмена есть время контента: {bufer_user_content_time}")
    except:
        bufer_user_content_time = 0
    user_content_time = controls.get(
        ["-"], with_numbers=True, prompt="Введите продолжительность контента: "
    )
