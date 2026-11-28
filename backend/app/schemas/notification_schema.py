from typing import Any, Literal

from pydantic import BaseModel, Field, field_validator


class NotificationSendRequest(BaseModel):
    # Request body for dispatching a notification batch.
    title: str = Field(min_length=1, max_length=200)
    message: str = Field(min_length=1, max_length=2000)
    channel: Literal["email", "sms", "whatsapp", "push"]
    recipient_type: Literal["all", "selected"]
    user_ids: list[int] = Field(default_factory=list)

    @field_validator("title", "message")
    @classmethod
    def strip_and_reject_blank(cls, value: str) -> str:
        # Reject whitespace-only strings and normalize surrounding spaces.
        trimmed = value.strip()
        if not trimmed:
            raise ValueError("Field cannot be blank.")
        return trimmed


class DeliveryResultItem(BaseModel):
    # Delivery outcome for a single recipient.
    user_id: int
    user_name: str
    status: Literal["delivered", "failed"]
    message: str


class NotificationListItem(BaseModel):
    # Summary fields shown in the notification history list.
    notification_id: str
    title: str
    message: str
    channel: str
    total_recipients: int
    successful: int
    failed: int
    status: str
    created_at: str


class NotificationDetailResponse(NotificationListItem):
    # Full batch details, extending the list summary with per-recipient results.
    results: list[DeliveryResultItem]


class UserItem(BaseModel):
    # User directory entry with optional channel contact details.
    id: int
    name: str
    email: str | None = None
    phone: str | None = None
    whatsapp: str | None = None
    push_token: str | None = None
    available_channels: list[str]


class DashboardStatsResponse(BaseModel):
    # Aggregated metrics for the dashboard overview.
    total_users: int
    total_notifications: int
    successful_deliveries: int
    failed_deliveries: int
    channel_stats: dict[str, dict[str, int]]
    recent_activity: list[dict[str, Any]]