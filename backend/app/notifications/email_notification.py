from dataclasses import dataclass
from typing import Any

from app.notifications.base_notification import BaseNotification


@dataclass
class EmailNotification(BaseNotification):
    # Email-specific notification channel built on BaseNotification.

    def __post_init__(self) -> None:
        # Run parent cleanup/defaults first, then mark this instance as an email notification.
        super().__post_init__()
        self.channel = "email"

    def validate_recipient(self) -> tuple[bool, str]:
        # Run shared recipient checks before checking the email address.
        is_valid, err = super().validate_recipient()
        if not is_valid:
            return False, err

        # Basic format check for a simulated sender.
        email = self.recipient.get("email")
        if not email:
            return False, "Recipient does not have an email address."
        if "@" not in email or "." not in email:
            return False, f"Invalid email address format: '{email}'."

        return True, ""

    def send(self) -> dict[str, Any]:
        # Validate and update delivery state, then return the standard result payload.
        is_valid, reason = self.validate_recipient()
        if not is_valid:
            self.status = "failed"
            self.delivery_message = reason
        else:
            email = self.recipient.get("email")
            self.status = "delivered"
            self.delivery_message = f"Simulated email delivery successful to {email}."

        return self.get_result()