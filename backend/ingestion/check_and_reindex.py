import logging
import os

from app.config import Settings
from ingestion.ingest import run_ingest
from ingestion.manifest import Manifest

logger = logging.getLogger(__name__)


def check_and_reindex(settings: Settings) -> bool:
    manifest = Manifest(manifest_path="./data/manifest.json")
    source_dir = "./data/source_documents"

    if not os.path.isdir(source_dir):
        logger.debug("Source documents directory does not exist: %s", source_dir)
        return False

    previous = manifest.load()
    current = manifest.get_current_state(source_dir)
    added, modified, removed = manifest.detect_changes(previous, current)

    if not added and not modified and not removed:
        return False

    logger.info(
        "Detected changes: %d added, %d modified, %d removed. Re-indexing...",
        len(added),
        len(modified),
        len(removed),
    )

    run_ingest(source_dir=source_dir, force=False)
    return True
