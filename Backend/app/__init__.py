import os
from flask import Flask
from flask_cors import CORS
from config import LocalConfig, DevConfig, StagingConfig
from extensions import db

def create_app():
    app = Flask(__name__)

    env = os.getenv("FLASK_ENV", "local")

    config_map = {
        "local": LocalConfig,
        "development": DevConfig,
        "staging": StagingConfig
    }

    app.config.from_object(config_map.get(env, LocalConfig))

    CORS(
        app,
        resources={r"/api/*": {"origins": ["http://localhost:5173"]}},
        supports_credentials=True,
        allow_headers=["Content-Type", "Authorization"],
    )

    db.init_app(app)

    from app.products.route import prod_bp
    app.register_blueprint(prod_bp, url_prefix="/api")

    return app
