from dataclasses import asdict, dataclass, field
from typing import Any


@dataclass
class NotificationRecord:
    #In-memory record of a processed notification batch.

    notification_id: str
    title: str
    message: str
    channel: str
    total_recipients: int
    successful: int
    failed: int
    status: str
    created_at: str
    results: list[dict[str, Any]] = field(default_factory=list)

    def to_dict(self) -> dict[str, Any]:
        #Serialize the record for API responses.
        return asdict(self)