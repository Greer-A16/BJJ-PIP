from flask import Flask
from flask_cors import CORS
from functools import wraps
from blueprints.auth.auth import auth_bp
from blueprints.training_sessions.training_sessions import training_sessions_bp
from blueprints.positions.positions import positions_bp
from blueprints.techniques.techniques import techniques_bp
from blueprints.training_session_techniques.training_session_techniques import training_session_techniques_bp
from blueprints.technique_sequences.technique_sequences import technique_sequences_bp
from blueprints.sequence_steps.sequence_steps import sequence_steps_bp
from blueprints.gym.gym import gym_bp
from blueprints.members.members import members_bp
from blueprints.gym_requests.gym_requests import gym_requests_bp
from blueprints.scheduled_classes.scheduled_classes import scheduled_classes_bp
from blueprints.class_session.class_session import class_sessions_bp
from blueprints.matches.matches import matches_bp
from blueprints.match_analysis.match_analysis import match_analysis_bp
from blueprints.match_events.match_events import match_events_bp
from blueprints.match_videos.match_videos import match_videos_bp

app = Flask(__name__)
CORS(
    app,
    origins=["http://localhost:5174"],
    allow_headers=["Content-Type", "Authorization", "x-access-token"]
)
app.register_blueprint(auth_bp)
app.register_blueprint(training_sessions_bp)
app.register_blueprint(positions_bp)
app.register_blueprint(techniques_bp)
app.register_blueprint(training_session_techniques_bp)
app.register_blueprint(technique_sequences_bp)
app.register_blueprint(sequence_steps_bp)
app.register_blueprint(gym_bp)
app.register_blueprint(members_bp)
app.register_blueprint(gym_requests_bp)
app.register_blueprint(scheduled_classes_bp)
app.register_blueprint(class_sessions_bp)
app.register_blueprint(matches_bp)
app.register_blueprint(match_analysis_bp)
app.register_blueprint(match_events_bp)
app.register_blueprint(match_videos_bp)

if __name__ == "__main__":
    app.run(debug=True, port=5001)