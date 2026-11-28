from fastapi import APIRouter, HTTPException, status

from app.data.users import get_all_users, get_user_by_id
from app.schemas.notification_schema import UserItem

router = APIRouter()


@router.get("", response_model=list[UserItem], summary="Get all users")
def list_users():
    # Return all users from the directory data source.
    return get_all_users()


@router.get("/{user_id}", response_model=UserItem, summary="Get user by ID")
def get_user(user_id: int):
    # Fetch a single user or return 404 when no matching ID exists.
    user = get_user_by_id(user_id)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"User with ID {user_id} not found.",
        )
    return user