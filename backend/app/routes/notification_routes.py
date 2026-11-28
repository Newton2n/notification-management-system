from fastapi import APIRouter, HTTPException, status

from app.data.users import get_all_users
from app.schemas.notification_schema import (
    DashboardStatsResponse,
    NotificationDetailResponse,
    NotificationListItem,
    NotificationSendRequest,
)
from app.services.notification_service import notification_service

router = APIRouter()


def _resolve_recipients(payload: NotificationSendRequest, all_users: list[dict]) -> list[dict]:
    # Resolve target users for "all" or an explicit list of IDs.
    if payload.recipient_type == "all":
        recipients = all_users
    elif payload.recipient_type == "selected":
        if not payload.user_ids:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="At least one user ID must be provided when recipient_type is 'selected'.",
            )

        selected_ids = set(payload.user_ids)
        recipients = [user for user in all_users if user["id"] in selected_ids]

        # Surface any unknown user IDs before dispatching.
        found_ids = {user["id"] for user in recipients}
        missing_ids = selected_ids - found_ids
        if missing_ids:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"User IDs not found: {list(missing_ids)}",
            )
    else:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid recipient_type '{payload.recipient_type}'. Must be 'all' or 'selected'.",
        )

    if not recipients:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No valid recipients found.",
        )

    return recipients


@router.get("/dashboard/stats", response_model=DashboardStatsResponse, summary="Get dashboard metrics")
def get_dashboard_stats():
    # Pass total user count so the service can compute overall metrics.
    total_users = len(get_all_users())
    return notification_service.get_dashboard_stats(total_users)


@router.post(
    "/notifications/send",
    response_model=NotificationDetailResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Dispatch a notification batch",
)
def send_notification(payload: NotificationSendRequest):
    # Resolve recipients first, then let the service handle channel dispatch.
    target_recipients = _resolve_recipients(payload, get_all_users())

    try:
        return notification_service.process_notifications(
            title=payload.title,
            message=payload.message,
            channel=payload.channel,
            recipients=target_recipients,
        )
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(exc),
        )


@router.get(
    "/notifications",
    response_model=list[NotificationListItem],
    summary="List notification history",
)
def list_notifications():
    # Return stored notification batches from memory.
    return notification_service.get_all_notifications()


@router.get(
    "/notifications/{notification_id}",
    response_model=NotificationDetailResponse,
    summary="Get notification details with recipient results",
)
def get_notification_details(notification_id: str):
    # Return a single batch record or raise 404 if missing.
    record = notification_service.get_notification_by_id(notification_id)
    if not record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Notification with ID '{notification_id}' not found.",
        )
    return record