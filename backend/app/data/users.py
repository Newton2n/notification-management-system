#Sample in-memory recipient database.
#Contains 14 realistic demo users with diverse communication channel #availability.


from typing import List, Dict, Any, Optional

SAMPLE_USERS: List[Dict[str, Any]] = [
    {
        "id": 1,
        "name": "Rahim Ahmed",
        "email": "rahim.ahmed@example.com",
        "phone": "+8801712345678",
        "whatsapp": "+8801712345678",
        "push_token": "device-token-001-rahim",
    },
    {
        "id": 2,
        "name": "Karim Chowdhury",
        "email": "karim.chowdhury@example.com",
        "phone": "+8801812345678",
        "whatsapp": None,
        "push_token": "device-token-002-karim",
    },
    {
        "id": 3,
        "name": "Sara Khan",
        "email": "sara.khan@example.com",
        "phone": None,
        "whatsapp": "+8801912345678",
        "push_token": None,
    },
    {
        "id": 4,
        "name": "Tanvir Hasan",
        "email": "tanvir.hasan@example.com",
        "phone": "+8801612345678",
        "whatsapp": "+8801612345678",
        "push_token": None,
    },
    {
        "id": 5,
        "name": "Ayesha Siddiqua",
        "email": "ayesha.siddiqua@example.com",
        "phone": None,
        "whatsapp": None,
        "push_token": None,
    },
    {
        "id": 6,
        "name": "Kamal Hossain",
        "email": None,
        "phone": "+8801723456789",
        "whatsapp": "+8801723456789",
        "push_token": None,
    },
    {
        "id": 7,
        "name": "Nadia Islam",
        "email": None,
        "phone": None,
        "whatsapp": None,
        "push_token": "device-token-007-nadia",
    },
    {
        "id": 8,
        "name": "Tariq Mahmud",
        "email": "tariq.mahmud@example.com",
        "phone": "+8801734567890",
        "whatsapp": None,
        "push_token": "device-token-008-tariq",
    },
    {
        "id": 9,
        "name": "Fatima Noor",
        "email": "fatima.noor@example.com",
        "phone": None,
        "whatsapp": "+8801834567890",
        "push_token": "device-token-009-fatima",
    },
    {
        "id": 10,
        "name": "Zayd Al-Mansoor",
        "email": "zayd.mansoor@example.com",
        "phone": "+8801934567890",
        "whatsapp": "+8801934567890",
        "push_token": "device-token-010-zayd",
    },
    {
        "id": 11,
        "name": "Nusrat Jahan",
        "email": "nusrat.jahan@example.com",
        "phone": "+8801634567890",
        "whatsapp": None,
        "push_token": None,
    },
    {
        "id": 12,
        "name": "Bilal Haider",
        "email": "bilal.haider@example.com",
        "phone": None,
        "whatsapp": "+8801745678901",
        "push_token": None,
    },
    {
        "id": 13,
        "name": "Mehreen Qureshi",
        "email": "mehreen.q@example.com",
        "phone": "+8801845678901",
        "whatsapp": "+8801845678901",
        "push_token": "device-token-013-mehreen",
    },
    {
        "id": 14,
        "name": "Dr. Farhan Alam",
        "email": "farhan.alam@example.com",
        "phone": "+8801945678901",
        "whatsapp": "+8801945678901",
        "push_token": "device-token-014-farhan",
    },
]


def calculate_available_channels(user: Dict[str, Any]) -> List[str]:
    """Inspects user contact details and returns active channels."""
    channels = []
    if user.get("email"):
        channels.append("email")
    if user.get("phone"):
        channels.append("sms")
    if user.get("whatsapp"):
        channels.append("whatsapp")
    if user.get("push_token"):
        channels.append("push")
    return channels


def get_all_users() -> List[Dict[str, Any]]:
    """Return all sample users enriched with computed available_channels."""
    enriched = []
    for user in SAMPLE_USERS:
        u = dict(user)
        u["available_channels"] = calculate_available_channels(user)
        enriched.append(u)
    return enriched


def get_user_by_id(user_id: int) -> Optional[Dict[str, Any]]:
    """Retrieve an individual user by numeric ID."""
    for user in SAMPLE_USERS:
        if user["id"] == user_id:
            u = dict(user)
            u["available_channels"] = calculate_available_channels(user)
            return u
    return None
