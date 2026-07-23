import logging
import sys
from app.core.config import settings

logger = logging.getLogger("arms")
logger.setLevel(getattr(logging, settings.log_level.upper(), logging.INFO))

handler = logging.StreamHandler(sys.stdout)
handler.setFormatter(
    logging.Formatter(
        "%(asctime)s | %(levelname)s | %(name)s | %(message)s"
    )
)
logger.addHandler(handler)
