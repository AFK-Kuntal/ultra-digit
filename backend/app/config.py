import os
from pathlib import Path

BACKEND_DIR = Path(__file__).parent.parent
PROJECT_DIR = BACKEND_DIR.parent

MODEL_PATH = Path(os.getenv("MODEL_PATH",BACKEND_DIR/"models"/"digit_classifier.keras"))