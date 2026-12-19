def get_time() -> int | str:
    try:
        bufer_user_content_time = (
            sumtime(paste().split("\n")[-2].split()[1]) - 40 * get_count_videos()
        )
        print(f"В буфере обмена есть время контента: {bufer_user_content_time}")
    except:
        bufer_user_content_time = 0
    user_content_time = controls.get(
        ["-"], with_numbers=True, prompt="Введите продолжительность контента: "
    )
