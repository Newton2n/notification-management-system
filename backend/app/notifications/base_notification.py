from dataclasses import dataclass, field
from datetime import datetime
from typing import Any
import uuid


@dataclass
class BaseNotification:
    # Shared base class for all notification channels (email, SMS, push, etc.).
    recipient: dict[str, Any]
    message: str
    title: str = ""
    notification_id: str | None = None

    # Internal delivery state initialized after construction.
    status: str = field(init=False, default="pending")
    created_at: str = field(init=False)
    delivery_message: str = field(init=False, default="")
    channel: str = field(init=False, default="base")

    def __post_init__(self) -> None:
        # Clean up text inputs and generate defaults before subclasses run their setup.
        self.message = self.message.strip() if self.message else ""
        self.title = self.title.strip() if self.title else ""
        self.notification_id = self.notification_id or f"ntf-{uuid.uuid4().hex[:8]}"
        self.created_at = datetime.now().isoformat()

    def validate_recipient(self) -> tuple[bool, str]:
        # Check basic recipient fields; subclasses can call this before extra checks.
        if not self.recipient or not isinstance(self.recipient, dict):
            return False, "Recipient data is missing or invalid."
        if not self.recipient.get("id"):
            return False, "Recipient ID is missing."
        return True, ""

    def format_message(self) -> str:
        # Build a standard message string using the recipient's name if present.
        user_name = self.recipient.get("name", "User")
        return f"[{self.title}] Hello {user_name}, {self.message}"

    def send(self) -> dict[str, Any]:
        # Subclasses must override this with real delivery logic.
        raise NotImplementedError("Subclasses must implement their own send() method.")

    def get_result(self) -> dict[str, Any]:
        # Return a consistent summary dictionary across all channels.
        return {
            "user_id": self.recipient.get("id"),
            "user_name": self.recipient.get("name", "Unknown"),
            "status": self.status,
            "message": self.delivery_message,
        }