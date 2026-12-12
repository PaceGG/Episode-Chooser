"""
Функции форматирования:
- time_format: Возвращает строку в формате 02:34 (134)
- short_date_format: Возвращает строку в формате dd.mm.yy HH:MM
- pc_date_format: Возвращает строку в формате времени компьютера

Функции извлечения дат:
- calendar_position: Возвращает позицию даты в календаре [номер недели][номер дня]
- date_position: Возвращает позицию даты относительно начала месяца

- today: Возвращает текущую дату в unix формате

- get_day: Возвращает день месяца
- get_month: Возвращает месяц
- get_year: Возвращает год
- get_time: Возвращает время формата HH:MM

- end_of_month: Возвращает дату конца месяца
"""

from math import ceil
from time import localtime, mktime, strftime, strptime, time


def time_format(minutes: int | float) -> str:
    """134 -> 02:34 (134)"""
    total_minutes = ceil(minutes)
    return f"{total_minutes // 60:02}:{total_minutes % 60:02} ({total_minutes})"


def seconds_to_hhmmss(seconds: int | float) -> str:
    total_seconds = int(seconds)

    hours = total_seconds // 3600
    minutes = (total_seconds % 3600) // 60
    secs = total_seconds % 60

    return f"{hours:02d}-{minutes:02d}-{secs:02d}"


def yy_mm_to_unix(date_str: str) -> int:
    """
    Преобразует строку формата YY-MM в Unix время
    (первое число указанного месяца)
    """
    year_str, month_str = date_str.split("-")

    year = 2000 + int(year_str)
    month = int(month_str)

    time_tuple = (
        year,  # tm_year
        month,  # tm_mon (1-12)
        1,  # tm_mday (1-е число)
        0,  # tm_hour
        0,  # tm_min
        0,  # tm_sec
        0,  # tm_wday (игнорируется)
        0,  # tm_yday (игнорируется)
        -1,  # tm_isdst (летнее время неопределено)
    )

    return int(mktime(time_tuple))


def short_date_format(unix_timestamp: float) -> str:
    """dd.mm.yy HH:MM"""
    return strftime("%d.%m.%y %H:%M", localtime(unix_timestamp))


months: list[str] = [
    "января",
    "февраля",
    "марта",
    "апреля",
    "мая",
    "июня",
    "июля",
    "августа",
    "сентября",
    "октября",
    "ноября",
    "декабря",
]
days_of_week: list[str] = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"]


def pc_date_format(t: float) -> str:
    day = strftime("%d", localtime(t))
    month = months[int(strftime("%m", localtime(t))) - 1]
    weekday = days_of_week[localtime().tm_wday]
    year = strftime("%y", localtime(t))
    hour_minute = strftime("%H:%M", localtime(t))

    return f"{hour_minute}, {day} {month} {weekday} {year}г."


def calendar_position(unix_timestamp: float) -> tuple[int, int]:
    date_struct = localtime(unix_timestamp)
    day_of_week = date_struct.tm_wday
    first_day_of_month = localtime(
        mktime(strptime(f"{date_struct.tm_year}-{date_struct.tm_mon}-01", "%Y-%m-%d"))
    )
    day_of_month = date_struct.tm_mday
    week_of_month = (day_of_month + first_day_of_month.tm_wday - 1) // 7

    return week_of_month, day_of_week


def date_position(unix_timestamp: float) -> tuple[int, int]:
    day = get_day(unix_timestamp)

    if day % 7 == 0:
        week = day // 7 - 1
        wday = 7 - 1
    else:
        week = day // 7
        wday = day % 7 - 1

    return week, wday


def get_day(unix_timestamp: float | None = None) -> int:
    if unix_timestamp is None:
        unix_timestamp = time()
    return int(strftime("%d", localtime(unix_timestamp)))


def get_month(unix_timestamp: float | None = None) -> int:
    if unix_timestamp is None:
        unix_timestamp = time()
    return int(strftime("%m", localtime(unix_timestamp)))


def get_year(unix_timestamp: float | None = None) -> int:
    if unix_timestamp is None:
        unix_timestamp = time()
    return int(strftime("%Y", localtime(unix_timestamp)))


def get_time(unix_timestamp: float | None = None) -> str:
    if unix_timestamp is None:
        unix_timestamp = time()
    return strftime("%H:%M", localtime(unix_timestamp))


def get_minute(unix_timestamp: float | None = None) -> int:
    if unix_timestamp is None:
        unix_timestamp = time()
    return int(strftime("%M", localtime(unix_timestamp)))


def last_day(unix_timestamp: float | None = None) -> int:
    if unix_timestamp is None:
        unix_timestamp = time()
    month = get_month(unix_timestamp)

    if month == 2:
        return 29 if get_year(unix_timestamp) % 4 == 0 else 28
    if month in (1, 3, 5, 7, 8, 10, 12):
        return 31
    if month in (4, 6, 9, 11):
        return 30
    raise ValueError(f"Некорректный номер месяца: {month}")


def end_of_month(unix_time: float) -> int:
    struct_time = localtime(unix_time)

    if struct_time.tm_mon == 12:
        next_month = 1
        next_year = struct_time.tm_year + 1
    else:
        next_month = struct_time.tm_mon + 1
        next_year = struct_time.tm_year

    first_of_next_month = (
        next_year,
        next_month,
        1,
        0,
        0,
        0,
        0,
        0,
        struct_time.tm_isdst,
    )
    first_of_next_month_unix = int(mktime(first_of_next_month))

    return first_of_next_month_unix - 1


def prev_month(unix_time: float | None = None) -> tuple[str, int]:
    if unix_time is None:
        unix_time = time()
    struct_time = localtime(unix_time)
    current_month = struct_time.tm_mon
    current_year = struct_time.tm_year

    if current_month == 1:
        previous_month = 12
        previous_year = current_year - 1
    else:
        previous_month = current_month - 1
        previous_year = current_year

    month = f"{previous_month:02d}"
    return month, previous_year


def today() -> float:
    return time()


if __name__ == "__main__":
    print(date_position(today()))
