# Backend — Admin Notification Management System

> **A Modular Python & FastAPI Backend Demonstrating Object-Oriented Programming (OOP) Inheritance**

This backend provides a RESTful API for managing recipients and dispatching simulated notifications across multiple communication channels (Email, SMS, WhatsApp, and Push).

The core educational and architectural focus of this backend is **Inheritance in Object-Oriented Programming (OOP)**. It demonstrates how a common parent class establishes shared data structures and validation contracts, while child subclasses extend and override specific behaviors without duplicating code.

---

## 1. Backend Module Structure

The backend is structured using an Express.js-familiar module architecture, cleanly separating configuration, data models, validation schemas, inheritance classes, business logic, and routing:

```
backend/
├── app/
│   ├── config/
│   │   └── settings.py               # API prefix, CORS origins, and app metadata
│   ├── data/
│   │   └── users.py                  # In-memory mock database of 14 demo recipients
│   ├── models/
│   │   └── notification.py           # In-memory NotificationRecord data model
│   ├── schemas/
│   │   └── notification_schema.py    # Pydantic request and response schemas
│   ├── notifications/                # OOP Inheritance Class Hierarchy
│   │   ├── base_notification.py      # BaseNotification parent class
│   │   ├── email_notification.py     # EmailNotification subclass
│   │   ├── sms_notification.py       # SMSNotification subclass
│   │   ├── whatsapp_notification.py  # WhatsAppNotification subclass
│   │   └── push_notification.py      # PushNotification subclass
│   ├── services/
│   │   └── notification_service.py   # Service coordinating dispatch and batch storage
│   ├── routes/
│   │   ├── user_routes.py            # Route handlers for /api/v1/users
│   │   └── notification_routes.py    # Route handlers for /api/v1/notifications
│   ├── main.py                       # Root FastAPI app assembly and router mounting
│   └── __init__.py
├── .env.example                      # Environment variables template
├── .gitignore                        # Git exclusion rules
├── requirements.txt                  # Python dependencies (fastapi, pydantic, uvicorn)
├── run.py                            # Local server runner
└── README.md                         # This documentation
```

### Module Responsibilities (Express.js Comparison)

| FastAPI Backend Module | Express.js Equivalent | Responsibility |
| :--- | :--- | :--- |
| [`app/config/settings.py`](file:///d:/webDev/python/admin-notification/backend/app/config/settings.py) | `config/default.js` | API versioning prefix (`/api/v1`), CORS origins, title |
| [`app/data/users.py`](file:///d:/webDev/python/admin-notification/backend/app/data/users.py) | In-memory mock DB | 14 sample recipients with contact fields |
| [`app/models/notification.py`](file:///d:/webDev/python/admin-notification/backend/app/models/notification.py) | `models/Notification.js` | In-memory batch record storage model |
| [`app/schemas/notification_schema.py`](file:///d:/webDev/python/admin-notification/backend/app/schemas/notification_schema.py) | `validators/` (Joi / Zod) | Request body validation & response serialization |
| [`app/notifications/base_notification.py`](file:///d:/webDev/python/admin-notification/backend/app/notifications/base_notification.py) | Base ES6 / TypeScript Class | Parent class with shared notification state and methods |
| [`app/notifications/*_notification.py`](file:///d:/webDev/python/admin-notification/backend/app/notifications/) | Subclasses (`extends`) | Subclasses with channel-specific validation and delivery |
| [`app/services/notification_service.py`](file:///d:/webDev/python/admin-notification/backend/app/services/notification_service.py) | `services/notificationService.js` | Service layer instantiating child classes and managing history |
| [`app/routes/user_routes.py`](file:///d:/webDev/python/admin-notification/backend/app/routes/user_routes.py) | `routes/users.js` | User list and user detail endpoints |
| [`app/routes/notification_routes.py`](file:///d:/webDev/python/admin-notification/backend/app/routes/notification_routes.py) | `routes/notifications.js` | Dispatch, stats, and audit log endpoints |
| [`app/main.py`](file:///d:/webDev/python/admin-notification/backend/app/main.py) | `app.js` / `server.js` | FastAPI app creation, CORS middleware, router registration |

---

## 2. The Core OOP Concept: Inheritance

In this application, **Inheritance** is used to build a robust multi-channel notification architecture. All notification channels share core data (recipient, message, unique ID, timestamp, delivery status), but each channel requires distinct validation rules and delivery simulation logic.

### Class Hierarchy Diagram

```mermaid
classDiagram
    class BaseNotification {
        +dict recipient
        +str message
        +str title
        +str notification_id
        +str status
        +str created_at
        +str delivery_message
        +str channel
        +__post_init__() void
        +validate_recipient() tuple[bool, str]
        +format_message() str
        +send() dict
        +get_result() dict
    }

    class EmailNotification {
        +__post_init__() void
        +validate_recipient() tuple[bool, str]
        +send() dict
    }

    class SMSNotification {
        +__post_init__() void
        +validate_recipient() tuple[bool, str]
        +send() dict
    }

    class WhatsAppNotification {
        +__post_init__() void
        +validate_recipient() tuple[bool, str]
        +send() dict
    }

    class PushNotification {
        +__post_init__() void
        +validate_recipient() tuple[bool, str]
        +send() dict
    }

    BaseNotification <|-- EmailNotification : Inherits from
    BaseNotification <|-- SMSNotification : Inherits from
    BaseNotification <|-- WhatsAppNotification : Inherits from
    BaseNotification <|-- PushNotification : Inherits from
```

---

## 3. The Parent Class: `BaseNotification`

Defined in [`app/notifications/base_notification.py`](file:///d:/webDev/python/admin-notification/backend/app/notifications/base_notification.py), `BaseNotification` is the single source of truth for all shared notification behavior.

```python
from dataclasses import dataclass, field
from datetime import datetime
from typing import Any
import uuid

@dataclass
class BaseNotification:
    recipient: dict[str, Any]
    message: str
    title: str = ""
    notification_id: str | None = None

    status: str = field(init=False, default="pending")
    created_at: str = field(init=False)
    delivery_message: str = field(init=False, default="")
    channel: str = field(init=False, default="base")

    def __post_init__(self) -> None:
        self.message = self.message.strip() if self.message else ""
        self.title = self.title.strip() if self.title else ""
        self.notification_id = self.notification_id or f"ntf-{uuid.uuid4().hex[:8]}"
        self.created_at = datetime.now().isoformat()

    def validate_recipient(self) -> tuple[bool, str]:
        if not self.recipient or not isinstance(self.recipient, dict):
            return False, "Recipient data is missing or invalid."
        if not self.recipient.get("id"):
            return False, "Recipient ID is missing."
        return True, ""

    def format_message(self) -> str:
        user_name = self.recipient.get("name", "User")
        return f"[{self.title}] Hello {user_name}, {self.message}"

    def send(self) -> dict[str, Any]:
        raise NotImplementedError("Subclasses must implement their own send() method.")

    def get_result(self) -> dict[str, Any]:
        return {
            "user_id": self.recipient.get("id"),
            "user_name": self.recipient.get("name", "Unknown"),
            "status": self.status,
            "message": self.delivery_message,
        }
```

### Shared Attributes and Methods

| Member | Type | Purpose | Defined In |
| :--- | :--- | :--- | :--- |
| `recipient` | Attribute (`dict`) | Recipient details (id, name, email, phone, push token) | `BaseNotification` |
| `message` | Attribute (`str`) | Notification text content | `BaseNotification` |
| `title` | Attribute (`str`) | Notification heading | `BaseNotification` |
| `notification_id` | Attribute (`str`) | Unique batch or message identifier | `BaseNotification` |
| `status` | Attribute (`str`) | Current delivery status (`pending`, `delivered`, `failed`) | `BaseNotification` |
| `created_at` | Attribute (`str`) | ISO 8601 timestamp generated at construction | `BaseNotification` |
| `delivery_message`| Attribute (`str`) | Human-readable outcome message or failure reason | `BaseNotification` |
| `channel` | Attribute (`str`) | Channel identifier (`email`, `sms`, `whatsapp`, `push`) | `BaseNotification` (specialized in child) |
| `__post_init__()` | Method | Trims strings, generates ID and timestamps | `BaseNotification` |
| `validate_recipient()` | Method | Baseline check for recipient dictionary and ID | `BaseNotification` (overridden in child) |
| `format_message()` | Method | Standardized greeting and message formatting | `BaseNotification` |
| `send()` | Method | Enforces delivery implementation; raises `NotImplementedError` | `BaseNotification` (overridden in child) |
| `get_result()` | Method | Standardized response dictionary serialization | `BaseNotification` |

---

## 4. Child Classes and Inheritance Mechanisms

Four specialized subclasses inherit from `BaseNotification`:

1. [`EmailNotification`](file:///d:/webDev/python/admin-notification/backend/app/notifications/email_notification.py)
2. [`SMSNotification`](file:///d:/webDev/python/admin-notification/backend/app/notifications/sms_notification.py)
3. [`WhatsAppNotification`](file:///d:/webDev/python/admin-notification/backend/app/notifications/whatsapp_notification.py)
4. [`PushNotification`](file:///d:/webDev/python/admin-notification/backend/app/notifications/push_notification.py)

---

### Constructor & Post-Init Inheritance (`super()`)

When a child class is instantiated via dataclass construction, Python calls `__post_init__()`. Each child class calls `super().__post_init__()` to execute the parent's logic first:

```python
@dataclass
class EmailNotification(BaseNotification):
    def __post_init__(self) -> None:
        super().__post_init__()   # Calls BaseNotification.__post_init__()
        self.channel = "email"    # Assigns child-specific channel identity
```

This guarantees that whitespace trimming, fallback ID generation, and timestamp creation run identically across all channels without any duplicated code.

---

### Method Overriding: `validate_recipient()`

Each subclass overrides `validate_recipient()` to enforce channel-specific rules, while calling `super().validate_recipient()` to retain baseline dictionary verification:

```python
class EmailNotification(BaseNotification):
    def validate_recipient(self) -> tuple[bool, str]:
        # 1. Reuse parent baseline checks (verifies recipient dict and ID)
        is_valid, err = super().validate_recipient()
        if not is_valid:
            return False, err

        # 2. Child-specific rule: Verify email presence and '@', '.' format
        email = self.recipient.get("email")
        if not email:
            return False, "Recipient does not have an email address."
        if "@" not in email or "." not in email:
            return False, f"Invalid email address format: '{email}'."

        return True, ""
```

Similarly:
- **`SMSNotification`:** Verifies recipient has a `phone` with at least 8 digits after stripping spaces/dashes.
- **`WhatsAppNotification`:** Verifies recipient has a registered `whatsapp` phone number.
- **`PushNotification`:** Verifies recipient has an active `push_token`.

---

### Method Overriding: `send()`

The parent `BaseNotification.send()` raises `NotImplementedError`. Each child class overrides `send()` to implement simulated delivery logic:

```python
class WhatsAppNotification(BaseNotification):
    def send(self) -> dict[str, Any]:
        is_valid, reason = self.validate_recipient()
        if not is_valid:
            self.status = "failed"
            self.delivery_message = reason
        else:
            whatsapp = self.recipient.get("whatsapp")
            self.status = "delivered"
            self.delivery_message = f"Simulated WhatsApp message successful to {whatsapp}."

        # Calls the inherited get_result() from BaseNotification
        return self.get_result()
```

Notice that `self.get_result()` is **not** defined in `WhatsAppNotification`. It is inherited directly from `BaseNotification`, ensuring identical output schemas across all channels.

---

## 5. How `NotificationService` Uses the Inherited Classes

In [`app/services/notification_service.py`](file:///d:/webDev/python/admin-notification/backend/app/services/notification_service.py), the service layer maps channel strings to the corresponding inherited child classes:

```python
class NotificationService:
    CHANNEL_REGISTRY: Dict[str, Type[BaseNotification]] = {
        "email": EmailNotification,
        "sms": SMSNotification,
        "whatsapp": WhatsAppNotification,
        "push": PushNotification,
    }

    def create_notification(
        self, channel: str, recipient: Dict[str, Any], message: str, title: str, batch_id: str
    ) -> BaseNotification:
        notification_class = self.CHANNEL_REGISTRY.get(channel.lower())
        if not notification_class:
            raise ValueError(f"Unsupported notification channel '{channel}'.")

        # Instantiates the appropriate child class
        # (EmailNotification, SMSNotification, etc.)
        return notification_class(
            recipient=recipient,
            message=message,
            title=title,
            notification_id=batch_id,
        )
```

During batch execution:
```python
for user in recipients:
    # 1. Create child class instance
    notification: BaseNotification = self.create_notification(
        channel=channel, recipient=user, message=message, title=title, batch_id=batch_id
    )

    # 2. Invoke overridden .send() method
    result = notification.send()
    delivery_results.append(result)
```

Because every child class inherits from `BaseNotification` and implements `send()`, the service does not need nested `if/elif` blocks for each channel's delivery rules.

---

## 6. REST API Reference

All endpoints are hosted under `/api/v1`.

### Users Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/v1/users` | List all 14 sample recipients with their available channels |
| `GET` | `/api/v1/users/{user_id}` | Fetch a single recipient by integer ID (or 404 if not found) |

### Notifications & Dashboard Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/v1/dashboard/stats` | Returns total users, total batches, success count, failure count, and recent activity |
| `POST` | `/api/v1/notifications/send` | Dispatches a simulated notification batch to all users or selected user IDs |
| `GET` | `/api/v1/notifications` | Returns a list of all notification batches stored in memory |
| `GET` | `/api/v1/notifications/{id}` | Returns detailed results and per-recipient outcomes for a specific batch |

#### Example: Dispatch Request (`POST /api/v1/notifications/send`)
```json
{
  "title": "System Alert",
  "message": "Routine server maintenance scheduled.",
  "channel": "email",
  "recipient_type": "selected",
  "user_ids": [1, 2]
}
```

#### Example: Dispatch Response (`201 Created`)
```json
{
  "notification_id": "ntf-42e88a",
  "title": "System Alert",
  "message": "Routine server maintenance scheduled.",
  "channel": "email",
  "recipient_type": "selected",
  "total_recipients": 2,
  "successful": 2,
  "failed": 0,
  "status": "delivered",
  "created_at": "2026-11-28T16:20:00",
  "results": [
    {
      "user_id": 1,
      "user_name": "Rahim Ahmed",
      "status": "delivered",
      "message": "Simulated email delivery successful to rahim@example.com."
    },
    {
      "user_id": 2,
      "user_name": "Karim Chowdhury",
      "status": "delivered",
      "message": "Simulated email delivery successful to karim@example.com."
    }
  ]
}
```

---

## 7. Environment Configuration

The backend environment template is located at `backend/.env.example`:

```env
APP_ENV=development
HOST=0.0.0.0
PORT=8000
FRONTEND_URL=http://localhost:3000
```

### Variable Breakdown

- `APP_ENV`: Defines execution environment (`development` or `production`).
- `HOST`: Network interface binding. `0.0.0.0` binds to all interfaces, allowing remote or containerized access.
- `PORT`: Network port for Uvicorn (default `8000`).
- `FRONTEND_URL`: Allowed CORS origin for browser requests from Next.js.
  - **Local Development:** `http://localhost:3000`
  - **Remote Production:** Replace with the actual deployed frontend domain (e.g. `https://your-frontend-domain.com`).

---

## 8. Installation & Startup Instructions

### Prerequisites
- Python 3.10 or higher
- pip (Python package manager)

### Local Setup Steps

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   # Windows (PowerShell):
   python -m venv venv
   .\venv\Scripts\Activate.ps1

   # macOS / Linux:
   python3 -m venv venv
   source venv/bin/activate
   ```
3. Copy the environment configuration:
   ```bash
   cp .env.example .env
   ```
4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
5. Start the development server:
   ```bash
   python run.py
   # Or directly using uvicorn:
   # uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
   ```

### Verifying the Running Server
- **API Root / Version:** `http://localhost:8000/api/v1`
- **Interactive Swagger Documentation:** `http://localhost:8000/docs`
- **OpenAPI JSON Schema:** `http://localhost:8000/openapi.json`
