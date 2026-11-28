from dataclasses import dataclass
from typing import Any

from app.notifications.base_notification import BaseNotification


@dataclass
class WhatsAppNotification(BaseNotification):
    # WhatsApp notification channel built on BaseNotification.

    def __post_init__(self) -> None:
        # Run parent setup first, then mark this channel as WhatsApp.
        super().__post_init__()
        self.channel = "whatsapp"

    def validate_recipient(self) -> tuple[bool, str]:
        # Run shared recipient checks before validating the WhatsApp number.
        is_valid, err = super().validate_recipient()
        if not is_valid:
            return False, err

        # Check that a WhatsApp number exists and is at least 8 characters after stripping spaces/dashes.
        whatsapp = self.recipient.get("whatsapp")
        if not whatsapp:
            return False, "Recipient does not have a registered WhatsApp number."

        cleaned = whatsapp.replace(" ", "").replace("-", "")
        if len(cleaned) < 8:
            return False, f"Invalid WhatsApp number format: '{whatsapp}'."

        return True, ""

    def send(self) -> dict[str, Any]:
        # Validate and update delivery state, then return the standard result.
        is_valid, reason = self.validate_recipient()
        if not is_valid:
            self.status = "failed"
            self.delivery_message = reason
        else:
            whatsapp = self.recipient.get("whatsapp")
            self.status = "delivered"
            self.delivery_message = f"Simulated WhatsApp message successful to {whatsapp}."

        return self.get_result()