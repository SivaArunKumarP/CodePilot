from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager

from .config import Config
from .routes.auth_routes import auth_bp
from .routes.workspace_routes import workspace_bp
from .routes.profile_routes import profile_bp


def create_app():
    app = Flask(__name__)

    app.config.from_object(Config)

    CORS(app)
    JWTManager(app)

    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(workspace_bp, url_prefix="/api/workspace")
    app.register_blueprint(profile_bp,url_prefix="/api/profile")

    @app.route("/")
    def home():
        return {
            "message": "Welcome to CodePilot API 🚀",
            "status": "Running Successfully"
        }

    return app