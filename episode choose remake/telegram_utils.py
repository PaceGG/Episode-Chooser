print("Загрузка модуля telegram_utils")

import requests
from dotenv import load_dotenv
from pathlib import Path
import os
import paths
from thread_utils import in_thread
from telegram_delay import telegram_delay
from typing import TypedDict

os.chdir(paths.project_dir)
load_dotenv("gitignore/.env")

bot_token = os.getenv("TELEGRAM_BOT_TOKEN")
chat_id = os.getenv("TELEGRAM_CHAT_ID")

TIMEOUT = 2  # секунд


class EditMessageParams(TypedDict):
    chat_id: str
    message_id: int
    text: str


class EditCaptionParams(TypedDict):
    chat_id: str
    message_id: int
    caption: str


class DeleteMessageParams(TypedDict):
    chat_id: str
    message_id: int


@in_thread(default=False)
@telegram_delay
def send_message(text: str, *, delay: bool = True, in_thread: bool = False) -> int:
    url = f"https://api.telegram.org/bot{bot_token}/sendMessage"
    params = {"chat_id": chat_id, "text": text}
    response = requests.post(url, params=params, timeout=TIMEOUT)
    response_data: dict = response.json()
    message_id = response_data.get("result", {}).get("message_id")
    return message_id


@in_thread(default=False)
@telegram_delay
def send_image(
    image_path: Path,
    caption: str | None = None,
    *,
    delay: bool = True,
    in_thread: bool = False,
):
    url = f"https://api.telegram.org/bot{bot_token}/sendPhoto"
    with open(image_path, "rb") as f:
        files = {"photo": f}
        params = {"chat_id": chat_id, "caption": caption}
        response = requests.post(url, files=files, params=params, timeout=TIMEOUT)
    response_data: dict = response.json()
    message_id = response_data.get("result", {}).get("message_id")
    return message_id


@in_thread
@telegram_delay
# pinned info message id = 1208
def edit_message(
    new_text: str,
    message_id: int = 1208,
    *,
    delay: bool = True,
    in_thread: bool = True,
):
    url = f"https://api.telegram.org/bot{bot_token}/editMessageText"
    params = {
        "chat_id": chat_id,
        "message_id": message_id,
        "text": new_text,
    }
    response = requests.post(url, params=params, timeout=TIMEOUT)
    return response.json()


@in_thread
@telegram_delay
def edit_caption(
    new_caption: str,
    message_id: int,
    *,
    delay: bool = True,
    in_thread: bool = True,
):
    url = f"https://api.telegram.org/bot{bot_token}/editMessageCaption"
    params = {"chat_id": chat_id, "message_id": message_id, "caption": new_caption}
    response = requests.post(url, params=params, timeout=TIMEOUT)
    return response.json()


@in_thread(default=False)
@telegram_delay
def delete_message(
    message_id: int,
    *,
    delay: bool = True,
    in_thread: bool = False,
):
    url = f"https://api.telegram.org/bot{bot_token}/deleteMessage"
    params = {"chat_id": chat_id, "message_id": message_id}
    response = requests.post(url, params=params, timeout=TIMEOUT)
    return response.json()
