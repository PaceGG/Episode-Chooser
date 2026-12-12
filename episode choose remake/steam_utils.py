import requests
from show_images import select_image_from_urls


def get_appids_by_name(game_name: str) -> list[str]:
    url = f"https://store.steampowered.com/api/storesearch/?term={game_name}&l=en&cc=us"
    response = requests.get(url).json()
    items = [item for item in response.get("items", []) if item["type"] == "app"]
    if items:
        return [item["id"] for item in items]
    return []


def select_header_by_game_name(game_name: str) -> str:
    app_ids: list[str] = get_appids_by_name(game_name)
    headers = [
        f"https://cdn.akamai.steamstatic.com/steam/apps/{app_id}/header.jpg"
        for app_id in app_ids
    ]
    return select_image_from_urls(headers) or ""
