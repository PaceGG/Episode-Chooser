from data import Data
import subprocess

subprocess.run("cls", shell=True)
titles = Data("titles").titles
print(*titles, sep="\n") if len(titles) > 0 else print("Нет видео")
while True:
    pass
