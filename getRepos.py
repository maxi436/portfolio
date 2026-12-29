import json
import requests

username = "maxi436"
def get_repos():
    url = f"https://github.com{username}/repos"
    response = requests.get(url)
    response.raise_for_status()
    return response.json()

repos = get_repos()

with open("repos.json", "w", encoding="utf-8") as f:
    json.dump(repos, f, indent=2, ensure_ascii=False)
