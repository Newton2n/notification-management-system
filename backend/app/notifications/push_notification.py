from dataclasses import dataclass
from typing import Any

from app.notifications.base_notification import BaseNotification


@dataclass
class PushNotification(BaseNotification):
    # Push notification channel built on BaseNotification.

    def __post_init__(self) -> None:
        # Run parent setup first, then mark this channel as push.
        super().__post_init__()
        self.channel = "push"

    def validate_recipient(self) -> tuple[bool, str]:
        # Run shared recipient checks before verifying the push token.
        is_valid, err = super().validate_recipient()
        if not is_valid:
            return False, err

        # Make sure the recipient has a non-empty device token.
        push_token = self.recipient.get("push_token")
        if not push_token:
            return False, "Recipient does not have a registered push device token."

        return True, ""

    def send(self) -> dict[str, Any]:
        # Validate and update delivery status, then return the standard result.
        is_valid, reason = self.validate_recipient()
        if not is_valid:
            self.status = "failed"
            self.delivery_message = reason
        else:
            token = self.recipient.get("push_token")
            # Shorten long tokens so logs and status messages stay readable.
            preview = f"{token[:12]}..." if len(token) > 12 else token
            self.status = "delivered"
            self.delivery_message = f"Simulated push notification dispatched to token '{preview}'."

        return self.get_result()