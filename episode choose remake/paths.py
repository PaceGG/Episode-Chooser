import json
from pathlib import Path
from typing import TypedDict

project_dir = Path(__file__).resolve().parent.parent
root_dir = Path(__file__).resolve().parent
site_db_path = Path.joinpath(project_dir, "react-remake\\db.json")

import local_data

games_dir = local_data.games_dir
video_dir = local_data.video_dir


class ShowcaseDict(TypedDict):
    name: str
    extraName: str
    color: str
    disabled: bool


with open(site_db_path, encoding="utf-8") as file:
    showcase: list[ShowcaseDict] = json.load(file)["showcase"]

game_names: list[str] = [game["name"] for game in showcase]
extra_names: list[str] = [game["extraName"] for game in showcase]
game_colors: list[str] = [game["color"] for game in showcase]
game_disables: list[bool] = [game["disabled"] for game in showcase]

is_sr_disabled = game_disables[2]
is_sr_enabled = not is_sr_disabled


# game_paths = [
#     Path.joinpath(games_dir, game_names[0].replace(':', ''), "game.lnk"),
#     Path.joinpath(games_dir, game_names[1].replace(':', ''), "game.lnk"),
#     Path('C:\\ProgramData\\TileIconify\\SnowRunner\\SnowRunner.vbs').resolve()
# ]


if __name__ == "__main__":
    print(f"root_dir: {root_dir}")
    print(f"site_db_path: {site_db_path}")
    print(f"games_dir: {games_dir}")
    print(f"video_dir: {video_dir}")
    print(f"game_names: {game_names}")
    print(f"game_colors: {game_colors}")
    # print(f"game_paths: {game_paths}")
    print(f"extra_names: {extra_names}")
    print(f"game_disables: {game_disables}")
    print(f"is_sr_disabled: {is_sr_disabled}")
