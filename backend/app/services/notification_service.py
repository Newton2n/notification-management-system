"""
NotificationService - Service layer coordinating notification delivery and in-memory persistence.
Demonstrates POLYMORPHISM: The service dispatches notifications by invoking .send()
on the child notification object without knowing or branching on channel-specific delivery rules.
"""

from datetime import datetime
import uuid
from typing import List, Dict, Any, Optional, Type

from app.models.notification import NotificationRecord
from app.notifications.base_notification import BaseNotification
from app.notifications.email_notification import EmailNotification
from app.notifications.sms_notification import SMSNotification
from app.notifications.whatsapp_notification import WhatsAppNotification
from app.notifications.push_notification import PushNotification


class NotificationService:
    """
    Coordinates notification dispatch and in-memory audit logs.
    Similar to a service class in Node.js / Express.js applications.
    """

    # Mapping of channel string to the corresponding child class
    CHANNEL_REGISTRY: Dict[str, Type[BaseNotification]] = {
        "email": EmailNotification,
        "sms": SMSNotification,
        "whatsapp": WhatsAppNotification,
        "push": PushNotification,
    }

    def __init__(self):
        # In-memory storage for notification history
        self.history: List[NotificationRecord] = []

    def get_supported_channels(self) -> List[str]:
        """Returns list of supported channel keys."""
        return list(self.CHANNEL_REGISTRY.keys())

    def create_notification(
        self,
        channel: str,
        recipient: Dict[str, Any],
        message: str,
        title: str,
        batch_id: str,
    ) -> BaseNotification:
        """
        Instantiates the appropriate child class based on the channel name.
        Returns a BaseNotification subclass instance.
        """
        notification_class = self.CHANNEL_REGISTRY.get(channel.lower())
        if not notification_class:
            raise ValueError(
                f"Unsupported notification channel '{channel}'. "
                f"Supported channels: {self.get_supported_channels()}"
            )

        # Constructor inheritance: Each child class accepts (recipient, message, title, notification_id)
        return notification_class(
            recipient=recipient,
            message=message,
            title=title,
            notification_id=batch_id,
        )

    def process_notifications(
        self,
        title: str,
        message: str,
        channel: str,
        recipients: List[Dict[str, Any]],
    ) -> Dict[str, Any]:
        """
        Coordinates the notification batch.
        Demonstrates POLYMORPHISM:
        The service loops over recipients and calls `notification.send()`.
        Whether it is Email, SMS, WhatsApp, or Push, the interface is identical,
        and channel-specific delivery behavior is executed inside the subclass.
        """
        batch_id = f"ntf-{uuid.uuid4().hex[:6]}"
        delivery_results: List[Dict[str, Any]] = []
        successful_count = 0
        failed_count = 0

        for user in recipients:
            # 1. Instantiate the appropriate child class
            notification: BaseNotification = self.create_notification(
                channel=channel,
                recipient=user,
                message=message,
                title=title,
                batch_id=batch_id,
            )

            # 2. Polymorphic execution: Calls the overridden send() method
            result = notification.send()
            delivery_results.append(result)

            if result["status"] == "delivered":
                successful_count += 1
            else:
                failed_count += 1

        # Calculate overall batch status
        if failed_count == 0:
            batch_status = "delivered"
        elif successful_count == 0:
            batch_status = "failed"
        else:
            batch_status = "partial"

        # Create in-memory notification record
        record = NotificationRecord(
            notification_id=batch_id,
            title=title,
            message=message,
            channel=channel,
            total_recipients=len(recipients),
            successful=successful_count,
            failed=failed_count,
            status=batch_status,
            created_at=datetime.now().isoformat(),
            results=delivery_results,
        )

        # Store in memory (most recent first)
        self.history.insert(0, record)

        return record.to_dict()

    def get_all_notifications(self) -> List[Dict[str, Any]]:
        """Return all notifications in history."""
        return [record.to_dict() for record in self.history]

    def get_notification_by_id(self, notification_id: str) -> Optional[Dict[str, Any]]:
        """Retrieve a specific notification record by ID."""
        for record in self.history:
            if record.notification_id == notification_id:
                return record.to_dict()
        return None

    def get_dashboard_stats(self, total_users_count: int) -> Dict[str, Any]:
        """
        Calculate aggregated dashboard statistics across all dispatches.
        """
        total_notifications = len(self.history)
        total_successful = sum(r.successful for r in self.history)
        total_failed = sum(r.failed for r in self.history)

        # Channel specific breakdown
        channel_breakdown: Dict[str, Dict[str, int]] = {
            "email": {"total": 0, "successful": 0, "failed": 0},
            "sms": {"total": 0, "successful": 0, "failed": 0},
            "whatsapp": {"total": 0, "successful": 0, "failed": 0},
            "push": {"total": 0, "successful": 0, "failed": 0},
        }

        for r in self.history:
            ch = r.channel.lower()
            if ch in channel_breakdown:
                channel_breakdown[ch]["total"] += r.total_recipients
                channel_breakdown[ch]["successful"] += r.successful
                channel_breakdown[ch]["failed"] += r.failed

        # Recent 5 activity items
        recent_activity = [
            {
                "notification_id": r.notification_id,
                "title": r.title,
                "message": r.message,
                "channel": r.channel,
                "total_recipients": r.total_recipients,
                "successful": r.successful,
                "failed": r.failed,
                "status": r.status,
                "created_at": r.created_at,
            }
            for r in self.history[:5]
        ]

        return {
            "total_users": total_users_count,
            "total_notifications": total_notifications,
            "successful_deliveries": total_successful,
            "failed_deliveries": total_failed,
            "channel_stats": channel_breakdown,
            "recent_activity": recent_activity,
        }


# Singleton service instance (similar to module.exports = new NotificationService() in Node.js)
notification_service = NotificationService()
