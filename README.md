# Notify — Admin Notification Management System

> **A Practical Demonstration of Object-Oriented Programming (OOP) Inheritance in Python & FastAPI with a Next.js Admin Interface**

---

## 1. Project Overview

**Notify** is a full-stack admin application designed to demonstrate how **Inheritance in Object-Oriented Programming (OOP)** is applied to solve a real-world software engineering problem: managing and dispatching notifications across multiple distinct delivery channels.

The project is built as two completely separate applications communicating through a REST API:
- **Backend:** Python + FastAPI + Pydantic + Uvicorn, organized with an Express.js-familiar module structure (`config/`, `data/`, `models/`, `schemas/`, `notifications/`, `services/`, `routes/`, `main.py`).
- **Frontend:** Next.js 14 (App Router) + TypeScript + Tailwind CSS, organized into an efficient, fully responsive two-page admin dashboard using a clean color system (`#EFE8DD` Warm Cream, `#FF5722` Deep Orange, `#303841` Charcoal Slate, `#FAF7F2` Canvas).

> [!NOTE]  
> **Simulation Boundary:** This is an educational and architectural simulation. The HTTP API endpoints, data models, validation logic, inheritance hierarchy, and delivery receipts are fully functional, but no actual external emails, SMS gateways, WhatsApp APIs, or push notification servers are contacted.

---

## 2. Main Features

- **Sample User Management:** An in-memory directory of 14 realistic demo recipients, each configured with different available contact credentials (email addresses, mobile numbers, WhatsApp numbers, device push tokens).
- **Multiple Notification Channels:**
  - **Email:** Validates recipient email address format (`@` and `.`).
  - **SMS:** Validates international mobile phone digits.
  - **WhatsApp:** Validates registered WhatsApp contact numbers.
  - **Push Notification:** Validates mobile device push tokens.
- **Audience Selection:** Target all users or select individual recipients from the directory using checkboxes and "Select All" controls.
- **Notification Composition:** Compose messages with real-time character counters, channel selection, and audience confirmation.
- **Simulated Delivery Results:** Immediate on-page receipts detailing total recipients, successful deliveries, failures, and per-recipient failure explanations (e.g. missing credentials or invalid formats).
- **In-Memory Audit Log:** Tracks and displays historical notification batches processed during the backend session.

---

## 3. Core OOP Concept: Inheritance

The primary architectural focus of this project is **Inheritance**. Rather than creating isolated, repetitive functions for each notification channel, the system organizes channel behaviors into a structured class hierarchy.

### What is Inheritance?

In Object-Oriented Programming, **Inheritance** allows a child class (*subclass*) to inherit attributes and methods from a parent class (*superclass*). The child class can:
1. **Reuse** all parent attributes and methods without rewriting them.
2. **Extend** the parent class by adding channel-specific attributes.
3. **Override** specific parent methods to implement specialized channel behavior.

---

### Why a Parent Class (`BaseNotification`) is Useful

Without inheritance, each notification channel (`Email`, `SMS`, `WhatsApp`, `Push`) would duplicate:
- Initializing common data (`recipient`, `message`, `title`, `notification_id`, `created_at`, `status`).
- Checking basic recipient validity (ensuring recipient is a dictionary with a valid `id`).
- Message formatting logic.
- Building the delivery result payload.

By introducing [`BaseNotification`](file:///d:/webDev/python/admin-notification/backend/app/notifications/base_notification.py), common properties and behaviors are defined in **one central place**. Subclasses inherit this logic automatically, adhering to the **DRY (Don't Repeat Yourself)** principle.

---

### Class Hierarchy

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

### How Child Classes Inherit and Specialize

#### 1. Inheriting Common Attributes
The parent class defines shared notification state:
```python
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
```
Every subclass automatically receives all of these attributes upon instantiation without defining them again.

#### 2. Constructor & Post-Init Inheritance (`super()`)
Subclasses call `super().__post_init__()` to execute the parent's initialization logic (trimming whitespace, generating unique notification IDs, stamping timestamps) before setting channel-specific attributes:

```python
@dataclass
class EmailNotification(BaseNotification):
    def __post_init__(self) -> None:
        super().__post_init__()    # Executes parent BaseNotification setup
        self.channel = "email"     # Specializes channel identity
```

#### 3. Method Overriding: `validate_recipient()`
`BaseNotification` provides a baseline validation check verifying that recipient data exists and contains an `id`. Subclasses **override** `validate_recipient()` to:
1. Call `super().validate_recipient()` first to perform shared baseline checks.
2. Execute channel-specific credential validation.

```python
class EmailNotification(BaseNotification):
    def validate_recipient(self) -> tuple[bool, str]:
        # 1. Reuse parent validation
        is_valid, err = super().validate_recipient()
        if not is_valid:
            return False, err

        # 2. Add email-specific validation
        email = self.recipient.get("email")
        if not email:
            return False, "Recipient does not have an email address."
        if "@" not in email or "." not in email:
            return False, f"Invalid email address format: '{email}'."

        return True, ""
```

#### 4. Method Overriding: `send()`
In `BaseNotification`, `send()` defines the expected delivery interface and raises `NotImplementedError` to enforce that subclasses supply concrete behavior:

```python
class BaseNotification:
    def send(self) -> dict[str, Any]:
        raise NotImplementedError("Subclasses must implement their own send() method.")
```

Each subclass overrides `send()` with simulated channel delivery rules:

```python
class SMSNotification(BaseNotification):
    def send(self) -> dict[str, Any]:
        is_valid, reason = self.validate_recipient()
        if not is_valid:
            self.status = "failed"
            self.delivery_message = reason
        else:
            phone = self.recipient.get("phone")
            self.status = "delivered"
            self.delivery_message = f"Simulated SMS delivery successful to {phone}."

        # Reuses inherited get_result() method from BaseNotification
        return self.get_result()
```

#### 5. Code Reuse: `get_result()` and `format_message()`
The `get_result()` method is implemented once in `BaseNotification` and reused directly by all child classes:
```python
def get_result(self) -> dict[str, Any]:
    return {
        "user_id": self.recipient.get("id"),
        "user_name": self.recipient.get("name", "Unknown"),
        "status": self.status,
        "message": self.delivery_message,
    }
```
No subclass needs to re-implement result serialization.

---

## 4. Application Architecture

The application separates client presentation from backend processing:
- **Frontend Client (Next.js):** Consumes REST API endpoints, handles search/selection states, and displays delivery results and logs.
- **Backend Service (FastAPI):** Exposes typed REST endpoints, resolves recipient cohorts, instantiates child notification classes through an Express.js-familiar service layer, and maintains in-memory execution records.

```
┌─────────────────────────────────┐
│     Next.js Frontend (Port 3000)│
│  - Dashboard (/)                │
│  - Compose (/compose)           │
└───────────────┬─────────────────┘
                │ HTTP REST Requests (JSON)
                ▼
┌─────────────────────────────────┐
│     FastAPI Backend (Port 8000) │
│  - /api/v1/users                │
│  - /api/v1/dashboard/stats      │
│  - /api/v1/notifications/send   │
└───────────────┬─────────────────┘
                │
                ▼
┌────────────────────────────────────────────────────────┐
│     NotificationService (app/services/)                │
│  - Instantiates child notification classes             │
│  - Calls .send() uniformly on each inherited instance  │
└───────────────┬────────────────────────────────────────┘
                │
                ├──> EmailNotification    (inherits BaseNotification)
                ├──> SMSNotification      (inherits BaseNotification)
                ├──> WhatsAppNotification (inherits BaseNotification)
                └──> PushNotification     (inherits BaseNotification)
```

---

## 5. Present Project Structure

```
notification-management-system/
│
├── backend/                              # FastAPI Python Backend
│   ├── app/
│   │   ├── config/
│   │   │   └── settings.py               # Application settings, API prefix, CORS configuration
│   │   ├── data/
│   │   │   └── users.py                  # In-memory mock database of 14 demo recipients
│   │   ├── models/
│   │   │   └── notification.py           # NotificationRecord in-memory data model
│   │   ├── schemas/
│   │   │   └── notification_schema.py    # Pydantic request & response validation schemas
│   │   ├── notifications/                # OOP Inheritance Class Hierarchy
│   │   │   ├── base_notification.py      # BaseNotification parent class
│   │   │   ├── email_notification.py     # EmailNotification subclass
│   │   │   ├── sms_notification.py       # SMSNotification subclass
│   │   │   ├── whatsapp_notification.py  # WhatsAppNotification subclass
│   │   │   └── push_notification.py      # PushNotification subclass
│   │   ├── services/
│   │   │   └── notification_service.py   # Service layer coordinating notification dispatch
│   │   ├── routes/
│   │   │   ├── user_routes.py            # User endpoints (/api/v1/users)
│   │   │   └── notification_routes.py    # Notification & stats endpoints (/api/v1/notifications)
│   │   ├── main.py                       # FastAPI application assembly & router mounting
│   │   └── __init__.py
│   ├── .env.example                      # Backend environment variable template
│   ├── .gitignore                        # Backend Git ignore rules
│   ├── requirements.txt                  # Python dependencies (fastapi, pydantic, uvicorn)
│   ├── run.py                            # Local Uvicorn runner script
│   └── README.md                         # Dedicated backend documentation
│
├── frontend/                             # Next.js Application (App Router, TypeScript)
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx                  # Page 1: Dashboard (KPI cards, searchable directory, logs)
│   │   │   ├── compose/
│   │   │   │   └── page.tsx              # Page 2: Notification composer & delivery receipts
│   │   │   ├── layout.tsx                # Application shell with metadata and favicon linking
│   │   │   ├── globals.css               # Design tokens & Tailwind utilities
│   │   │   ├── favicon.ico               # Multi-resolution project favicon
│   │   │   └── icon.png                  # Project icon asset
│   │   ├── components/                   # Reusable UI components
│   │   │   ├── DashboardLayout.tsx       # Responsive layout shell with mobile drawer
│   │   │   ├── Sidebar.tsx               # Primary 2-page navigation sidebar
│   │   │   ├── Header.tsx                # Page header with mobile menu trigger and actions
│   │   │   ├── StatusBadge.tsx           # Delivery status badge (Delivered, Failed, Partial)
│   │   │   ├── ChannelIcon.tsx           # Lucide channel icons (Email, SMS, WhatsApp, Push)
│   │   │   ├── StatCard.tsx              # Metric KPI display card
│   │   │   ├── ConfirmationDialog.tsx    # Modal confirmation dialog
│   │   │   └── DeliveryResultTable.tsx   # Per-recipient delivery receipts breakdown
│   │   ├── lib/
│   │   │   └── api.ts                    # Centralized typed fetch client for FastAPI
│   │   └── types/
│   │       └── index.ts                  # Shared TypeScript interfaces
│   ├── public/                           # Static assets (favicon.ico, icon.png)
│   ├── .env.example                      # Frontend environment variable template
│   ├── .gitignore                        # Frontend Git ignore rules
│   ├── package.json                      # Next.js dependencies and scripts
│   ├── tsconfig.json                     # TypeScript compiler configuration
│   ├── tailwind.config.ts                # Tailwind CSS theme and breakpoints
│   └── next.config.mjs                   # Next.js build configuration
│
├── .gitignore                            # Root monorepo Git exclusion rules
└── README.md                             # Main project documentation
```

---

## 6. REST API Reference

All endpoints are prefixed with `/api/v1`.

### Users Endpoints

#### `GET /api/v1/users`
Returns all 14 sample recipients and their available channels.

- **Response:** `200 OK`
```json
[
  {
    "id": 1,
    "name": "Rahim Ahmed",
    "email": "rahim@example.com",
    "phone": "+8801711111111",
    "whatsapp": "+8801711111111",
    "push_token": "device-token-001",
    "available_channels": ["email", "sms", "whatsapp", "push"]
  }
]
```

#### `GET /api/v1/users/{user_id}`
Returns details for a single recipient.

- **Response:** `200 OK` or `404 Not Found`

---

### Dashboard & Notifications Endpoints

#### `GET /api/v1/dashboard/stats`
Returns aggregated KPI counts and recent activity batches.

- **Response:** `200 OK`
```json
{
  "total_users": 14,
  "total_notifications": 3,
  "successful_deliveries": 38,
  "failed_deliveries": 4,
  "recent_activity": [
    {
      "notification_id": "ntf-a1b2c3",
      "title": "System Update",
      "channel": "email",
      "total_recipients": 14,
      "successful": 13,
      "failed": 1,
      "status": "partial",
      "created_at": "2026-11-28T16:00:00"
    }
  ]
}
```

#### `POST /api/v1/notifications/send`
Dispatches a simulated notification batch.

- **Request Body:**
```json
{
  "title": "Server Maintenance Alert",
  "message": "Routine maintenance begins at 02:00 UTC.",
  "channel": "email",
  "recipient_type": "all",
  "user_ids": []
}
```

- **Targeted Selection Request Body:**
```json
{
  "title": "Direct Notification",
  "message": "Please review your pending security settings.",
  "channel": "whatsapp",
  "recipient_type": "selected",
  "user_ids": [1, 2, 5]
}
```

- **Response:** `201 Created`
```json
{
  "notification_id": "ntf-e4f5g6",
  "title": "Direct Notification",
  "message": "Please review your pending security settings.",
  "channel": "whatsapp",
  "recipient_type": "selected",
  "total_recipients": 3,
  "successful": 2,
  "failed": 1,
  "status": "partial",
  "created_at": "2026-11-28T16:05:00",
  "results": [
    {
      "user_id": 1,
      "user_name": "Rahim Ahmed",
      "status": "delivered",
      "message": "Simulated WhatsApp message successful to +8801711111111."
    },
    {
      "user_id": 2,
      "user_name": "Karim Chowdhury",
      "status": "failed",
      "message": "Recipient does not have a registered WhatsApp number."
    }
  ]
}
```

#### `GET /api/v1/notifications`
Returns a list of all historical notification batches stored in memory during the current session.

#### `GET /api/v1/notifications/{notification_id}`
Returns details and per-recipient results for a specific batch.

---

## 7. Environment Configuration

The frontend and backend maintain separate environment files because they run in decoupled runtime environments and are deployed independently.

### Backend (`backend/.env.example`)
```env
APP_ENV=development
HOST=0.0.0.0
PORT=8000
FRONTEND_URL=http://localhost:3000
```
- `APP_ENV`: Application environment mode (`development` or `production`).
- `HOST`: Server interface binding. `0.0.0.0` allows access inside containers or cloud platforms.
- `PORT`: Port on which FastAPI / Uvicorn listens.
- `FRONTEND_URL`: Allowed origin for CORS headers. In production, replace `http://localhost:3000` with your deployed frontend URL (e.g. `https://your-frontend-domain.com`).

### Frontend (`frontend/.env.example`)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```
- `NEXT_PUBLIC_API_URL`: The base URL consumed by the Next.js client for backend requests. In production, replace `http://localhost:8000/api/v1` with your remote backend URL (e.g. `https://your-backend-domain.com/api/v1`).

---

## 8. Installation & Local Development Setup

### Prerequisites
- **Python:** 3.10 or higher
- **Node.js:** 18.x or higher
- **npm:** 9.x or higher

---

### Step 1: Start the Backend (FastAPI)

1. Open a terminal and navigate to `backend/`:
   ```bash
   cd backend
   ```
2. Create and activate a Python virtual environment:
   ```bash
   # On macOS/Linux:
   python -m venv venv
   source venv/bin/activate

   # On Windows (PowerShell):
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   ```
3. Copy the environment configuration:
   ```bash
   cp .env.example .env
   ```
4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
5. Start the backend server:
   ```bash
   python run.py
   # Or using uvicorn directly:
   # uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
   ```
   - API is running at: **`http://localhost:8000`**
   - Interactive Swagger API docs: **`http://localhost:8000/docs`**

---

### Step 2: Start the Frontend (Next.js)

1. Open a second terminal and navigate to `frontend/`:
   ```bash
   cd frontend
   ```
2. Copy the environment configuration:
   ```bash
   cp .env.example .env.local
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   - Admin dashboard is running at: **`http://localhost:3000`**

---

## 9. Verification & Testing Workflow

To observe how inheritance and overridden validation work in practice:

1. **Open the Dashboard (`http://localhost:3000`):**
   - Review the recipient table. Notice that **Rahim Ahmed** has all channels configured, while **Karim Chowdhury** has no WhatsApp number and **Sara Khan** has no SMS number or Push token.
2. **Select Target Recipients:**
   - Select Karim Chowdhury (#2) and Sara Khan (#3) using the checkboxes.
   - Click **"Compose for Selected (2)"**.
3. **Dispatch a WhatsApp Notification:**
   - On the Compose page, select **WhatsApp**.
   - Enter a title: `Upgrade Notice`.
   - Enter a message: `System will restart in 5 minutes.`
   - Click **Send Notification**.
4. **Inspect the Inherited Execution Receipt:**
   - The results render immediately on page:
     - **Sara Khan:** Returns **Delivered** (WhatsApp credentials verified).
     - **Karim Chowdhury:** Returns **Failed** with the overridden message: `"Recipient does not have a registered WhatsApp number."`
   - Both results share the exact same format generated by the inherited `get_result()` method from `BaseNotification`.
