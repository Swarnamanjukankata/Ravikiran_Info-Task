import os
from dotenv import load_dotenv

load_dotenv()
basedir=os.path.abspath(os.path.dirname(__file__))
UPLOAD_FOLDER = os.path.join(basedir, "uploads")

class Config:
    SQLALCHEMY_DATABASE_URI = 'sqlite;///' + os.path.join(basedir,'task.db')
    SECRET_KEY=os.getenv('SECRET_KEY')
    UPLOAD_FOLDER = UPLOAD_FOLDER


"""example config classes for different environments, I wrote them to inform i exposed to it """
class LocalConfig(Config):
    SQLALCHEMY_DATABASE_URI = 'sqlite:///' + os.path.join(basedir,'task.db')
    SECRET_KEY=os.getenv('SECRET_KEY')

class DevConfig(Config):
    SQLALCHEMY_DATABASE_URI = 'sqlite:///' + os.path.join(basedir,'task_dev.db')
    SECRET_KEY=os.getenv('SECRET_KEY')

class StagingConfig(Config):
    SQLALCHEMY_DATABASE_URI = 'sqlite:///' + os.path.join(basedir,'task_staging.db')
    SECRET_KEY=os.getenv('SECRET_KEY')



"""__file__ gives the OS-specific file location at runtime, os.path normalizes paths for the current OS, and SQLAlchemy converts the final path into a valid SQLite URI, making the configuration portable across Windows and Linux."""