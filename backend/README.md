# Backend — Admin Notification Management System

A Python FastAPI backend structured with Express.js-familiar module organization, demonstrating Object-Oriented Programming (OOP) concepts: **Inheritance**, **Method Overriding**, and **Polymorphism**.

---

## 1. Module Structure (Express.js Comparison)

| Directory / File | Express.js Equivalent | Responsibility in this FastAPI App |
| :--- | :--- | :--- |
| `app/config/settings.py` | `config/default.js` | Application settings (CORS, API prefix, project metadata) |
| `app/data/users.py` | In-memory mock DB | 14 realistic sample users with different available channels |
| `app/models/notification.py` | `models/Notification.js` | In-memory data model for notification batch records |
| `app/schemas/notification_schema.py` | `validators/` (Joi / Zod) | Pydantic request and response schemas |
| `app/notifications/base_notification.py` | Base ES6 / TS Class | Parent class with shared attributes and reusable methods |
| `app/notifications/*_notification.py` | Subclasses (`extends`) | Channel subclasses (`EmailNotification`, `SMSNotification`, etc.) |
| `app/services/notification_service.py` | `services/notificationService.js` | Business logic & polymorphic delivery coordinator |
| `app/routes/user_routes.py` | `routes/users.js` | Route handlers for `/api/v1/users` |
| `app/routes/notification_routes.py` | `routes/notifications.js` | Route handlers for `/api/v1/notifications` & `/api/v1/dashboard/stats` |
| `app/main.py` | `app.js` / `server.js` | Root FastAPI app assembly, CORS middleware, and route mounting |

---

## 2. OOP Inheritance & Polymorphism Breakdown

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
        +validate_recipient() tuple[bool, str]
        +format_message() str
        +send() dict
        +get_result() dict
    }

    class EmailNotification {
        +validate_recipient() tuple[bool, str]
        +send() dict
    }

    class SMSNotification {
        +validate_recipient() tuple[bool, str]
        +send() dict
    }

    class WhatsAppNotification {
        +validate_recipient() tuple[bool, str]
        +send() dict
    }

    class PushNotification {
        +validate_recipient() tuple[bool, str]
        +send() dict
    }

    BaseNotification <|-- EmailNotification : Inherits
    BaseNotification <|-- SMSNotification : Inherits
    BaseNotification <|-- WhatsAppNotification : Inherits
    BaseNotification <|-- PushNotification : Inherits
```

### Key OOP Principles:
1. **Inheritance (`BaseNotification`):**
   - Shared attributes: `recipient`, `message`, `title`, `notification_id`, `status`, `created_at`.
   - Shared methods: `validate_recipient()`, `format_message()`, `get_result()`.
   - `send()` in `BaseNotification` raises `NotImplementedError("Subclasses must implement their own send() method.")` to enforce that each channel subclass provides concrete delivery behavior.

2. **Constructor Inheritance (`super().__init__()`):**
   - Each child class calls `super().__init__(recipient=recipient, message=message, title=title, notification_id=notification_id)` to initialize parent state, then assigns its channel identity (e.g. `self.channel = "email"`).

3. **Method Overriding:**
   - Every subclass overrides `validate_recipient()`: calls `super().validate_recipient()` first (Code Reuse), then verifies channel credentials (email format, phone digits, WhatsApp availability, push token).
   - Every subclass overrides `send()`: executes delivery simulation, sets `self.status`, formats the simulated confirmation message, and calls the inherited `self.get_result()`.

4. **Polymorphic Dispatch (`NotificationService`):**
   - In `services/notification_service.py`, the coordinator creates the appropriate child class and calls `.send()`:
     ```python
     for user in recipients:
         notification = self.create_notification(channel, user, message, title, batch_id)
         # Polymorphic call: Same interface across all channels!
         result = notification.send()
     ```
   - The service does not have nested `if/else` delivery logic for each channel.

---

## 3. How to Run the Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies
pip install -r requirements.txt

# Start the server (runs on http://127.0.0.1:8000)
python run.py
```

- API Base URL: `http://127.0.0.1:8000/api/v1`
- Swagger Interactive Documentation: `http://127.0.0.1:8000/docs`
