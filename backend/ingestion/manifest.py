import hashlib
import json
import logging
import os
import shutil

logger = logging.getLogger(__name__)

SUPPORTED_EXTENSIONS = {".pdf", ".docx", ".txt"}


class Manifest:
    def __init__(self, manifest_path: str = "./data/manifest.json"):
        self.manifest_path = manifest_path

    def load(self) -> dict:
        if not os.path.exists(self.manifest_path):
            return {}
        try:
            with open(self.manifest_path, "r", encoding="utf-8") as f:
                data = json.load(f)
            if not isinstance(data, dict):
                return {}
            return data
        except json.JSONDecodeError:
            backup = self.manifest_path + ".bak"
            shutil.copy2(self.manifest_path, backup)
            logger.warning("Corrupted manifest backed up to %s", backup)
            return {}
        except Exception as exc:
            logger.error("Failed to load manifest: %s", exc)
            return {}

    def save(self, manifest: dict) -> None:
        os.makedirs(os.path.dirname(self.manifest_path), exist_ok=True)
        with open(self.manifest_path, "w", encoding="utf-8") as f:
            json.dump(manifest, f, indent=2)

    def compute_file_hash(self, file_path: str) -> str:
        hasher = hashlib.sha256()
        try:
            with open(file_path, "rb") as f:
                for chunk in iter(lambda: f.read(65536), b""):
                    hasher.update(chunk)
            return hasher.hexdigest()
        except Exception as exc:
            logger.error("Failed to hash file %s: %s", file_path, exc)
            return ""

    def get_current_state(self, source_dir: str) -> dict:
        state: dict = {}
        if not os.path.isdir(source_dir):
            return state
        for filename in os.listdir(source_dir):
            ext = os.path.splitext(filename)[1].lower()
            if ext in SUPPORTED_EXTENSIONS:
                file_path = os.path.join(source_dir, filename)
                if os.path.isfile(file_path):
                    state[filename] = self.compute_file_hash(file_path)
        return state

    def detect_changes(
        self, previous: dict, current: dict
    ) -> tuple[list[str], list[str], list[str]]:
        added = [f for f in current if f not in previous]
        removed = [f for f in previous if f not in current]
        modified = [
            f for f in current if f in previous and current[f] != previous[f]
        ]
        return added, modified, removed

    def update(self, new_state: dict) -> None:
        self.save(new_state)
