import json
from datetime import date
from urllib.error import URLError
from urllib.request import Request, urlopen

from flask import Flask, jsonify

NHL_API_BASE_URL = "https://api-web.nhle.com/v1"
DEFAULT_HEADERS = {
    "Accept": "application/json",
    "User-Agent": "Mozilla/5.0 (compatible; scoreboard-proto/1.0)",
}

app = Flask(__name__)


@app.get("/")
def index():
    return {"message": "NHL API is running"}


@app.get("/schedule")
def schedule():
    return _schedule_for_date(date.today().isoformat())


@app.get("/schedule/<schedule_date>")
def schedule_for_date(schedule_date):
    try:
        parsed_date = date.fromisoformat(schedule_date)
    except ValueError:
        return jsonify({"error": "Schedule date must use YYYY-MM-DD format"}), 400
    if parsed_date.isoformat() != schedule_date:
        return jsonify({"error": "Schedule date must use YYYY-MM-DD format"}), 400

    return _schedule_for_date(schedule_date)


def _schedule_for_date(schedule_date):
    schedule_url = f"{NHL_API_BASE_URL}/schedule/{schedule_date}"
    request = Request(schedule_url, headers=DEFAULT_HEADERS)

    try:
        with urlopen(request, timeout=10) as response:
            schedule_data = json.load(response)
    except (URLError, TimeoutError, json.JSONDecodeError, UnicodeDecodeError) as error:
        return jsonify({"error": f"Unable to fetch NHL schedule: {error}"}), 502

    return jsonify(schedule_data)

@app.get("/score/<score_date>")
def scoreboard(score_date):
    if score_date != "now":
        try:
            parsed_date = date.fromisoformat(score_date)
        except ValueError:
            return jsonify({"error": "Score date must be now or use YYYY-MM-DD format"}), 400
        if parsed_date.isoformat() != score_date:
            return jsonify({"error": "Score date must be now or use YYYY-MM-DD format"}), 400

    scoreboard_url = f"{NHL_API_BASE_URL}/score/{score_date}"
    request = Request(scoreboard_url, headers=DEFAULT_HEADERS)

    try:
        with urlopen(request, timeout=10) as response:
            scoreboard_data = json.load(response)
    except (URLError, TimeoutError, json.JSONDecodeError, UnicodeDecodeError) as error:
        return jsonify({"error": f"Unable to fetch NHL scores: {error}"}), 502

    return jsonify(scoreboard_data)


@app.get("/game/<int:game_id>/play-by-play")
def play_by_play(game_id):
    play_by_play_url = f"{NHL_API_BASE_URL}/gamecenter/{game_id}/play-by-play"
    request = Request(play_by_play_url, headers=DEFAULT_HEADERS)

    try:
        with urlopen(request, timeout=10) as response:
            play_by_play_data = json.load(response)
    except (URLError, TimeoutError, json.JSONDecodeError, UnicodeDecodeError) as error:
        return jsonify({"error": f"Unable to fetch play-by-play for game {game_id}: {error}"}), 502

    return jsonify(play_by_play_data)
