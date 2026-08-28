from flask import Flask, render_template, jsonify
import os

app = Flask(__name__)

# Datos simulados de partidos
MATCHES = [
    {"id": 1, "home": "Real Madrid", "away": "Barcelona", "homeScore": 2, "awayScore": 1, "status": "live", "minute": "78'"},
    {"id": 2, "home": "Manchester City", "away": "Arsenal", "homeScore": 3, "awayScore": 3, "status": "finished", "minute": "FT"},
    {"id": 3, "home": "Bayern München", "away": "Dortmund", "homeScore": 1, "awayScore": 0, "status": "live", "minute": "34'"},
    {"id": 4, "home": "PSG", "away": "Marseille", "homeScore": 2, "awayScore": 0, "status": "finished", "minute": "FT"},
    {"id": 5, "home": "Atlético de Madrid", "away": "Sevilla", "homeScore": 0, "awayScore": 0, "status": "scheduled", "minute": "21:00"}
]

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/api/matches')
def get_matches():
    return jsonify(MATCHES)

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port)