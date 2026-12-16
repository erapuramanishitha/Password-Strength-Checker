
import os


class Config:
    SECRET_KEY = os.environ.get(
        "SECRET_KEY",
        "password-checker-dev-key"
    )

    SQLALCHEMY_DATABASE_URI = "sqlite:///password_checker.db"
    SQLALCHEMY_TRACK_MODIFICATIONS = False
