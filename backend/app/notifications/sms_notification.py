from dataclasses import dataclass
from typing import Any

from app.notifications.base_notification import BaseNotification


@dataclass
class SMSNotification(BaseNotification):
    # SMS notification channel built on BaseNotification.

    def __post_init__(self) -> None:
        # Run parent setup first, then mark this channel as SMS.
        super().__post_init__()
        self.channel = "sms"

    def validate_recipient(self) -> tuple[bool, str]:
        # Run shared recipient checks before validating the phone number.
        is_valid, err = super().validate_recipient()
        if not is_valid:
            return False, err

        # Check that a phone number exists and has at least 8 digits/chars after stripping spaces and dashes.
        phone = self.recipient.get("phone")
        if not phone:
            return False, "Recipient does not have a phone number for SMS."

        cleaned_phone = phone.replace(" ", "").replace("-", "")
        if len(cleaned_phone) < 8:
            return False, f"Invalid phone number format: '{phone}'."

        return True, ""

    def send(self) -> dict[str, Any]:
        # Validate and update delivery state, then return the standard result.
        is_valid, reason = self.validate_recipient()
        if not is_valid:
            self.status = "failed"
            self.delivery_message = reason
        else:
            phone = self.recipient.get("phone")
            self.status = "delivered"
            self.delivery_message = f"Simulated SMS delivery successful to {phone}."

        return self.get_result()