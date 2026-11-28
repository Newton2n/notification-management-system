# Notify — Enterprise Notification Management System

> **A Modular FastAPI (Python) & Next.js (TypeScript) Admin Application**  
> Demonstrating **Object-Oriented Programming (OOP) Inheritance**, **Constructor Chaining (`super()`)**, **Method Overriding**, and **Polymorphic Dispatch** across simulated multi-channel notification pipelines.

---

## 1. Project Overview

**Notify** is a simulated multi-channel notification platform where an administrator can manage registered recipients, filter targets by available communication channels, and manually dispatch simulated notifications across four channels:

1. **Email**
2. **SMS**
3. **WhatsApp**
4. **Push Notification**

The application is engineered as two decoupled projects communicating over REST APIs:
- **Backend:** Python + FastAPI + Pydantic + Uvicorn, structured using a modular architecture familiar to Express.js developers.
- **Frontend:** Next.js 14 (App Router) + TypeScript + Tailwind CSS, organized into an efficient, **two-page minimal admin dashboard** using a Swiss-inspired palette (`#EFE8DD`, `#FF5722`, `#303841`).

> [!NOTE]  
> **Simulation Boundary:** In accordance with the system specification, this is a simulated notification platform. The HTTP APIs, data pipelines, validation algorithms, and delivery receipts are 100% operational, but no external SMS gateways, SMTP servers, or Apple/Firebase push services are contacted.

---

## 2. Present Project Structure

```
notification-management-system/
│
├── backend/                              # Python FastAPI Application
│   ├── app/
│   │   ├── config/
│   │   │   └── settings.py               # App configuration & CORS settings
│   │   ├── data/
│   │   │   └── users.py                  # In-memory mock database of 14 demo recipients
│   │   ├── models/
│   │   │   └── notification.py           # NotificationRecord in-memory data model
│   │   ├── schemas/
│   │   │   └── notification_schema.py    # Pydantic request & response validation schemas
│   │   ├── notifications/                # OOP Notification Inheritance Hierarchy
│   │   │   ├── base_notification.py      # BaseNotification parent class
│   │   │   ├── email_notification.py     # EmailNotification subclass
│   │   │   ├── sms_notification.py       # SMSNotification subclass
│   │   │   ├── whatsapp_notification.py  # WhatsAppNotification subclass
│   │   │   └── push_notification.py      # PushNotification subclass
│   │   ├── services/
│   │   │   └── notification_service.py   # Business logic & polymorphic delivery coordinator
│   │   ├── routes/
│   │   │   ├── user_routes.py            # User endpoints (/api/v1/users)
│   │   │   └── notification_routes.py    # Notification & stats endpoints (/api/v1/notifications)
│   │   ├── main.py                       # FastAPI entrypoint (app assembly & route mounting)
│   │   └── __init__.py
│   ├── .env.example                      # Backend environment variable template
│   ├── .gitignore                        # Git ignore rules for backend
│   ├── requirements.txt                  # Python dependencies (fastapi, pydantic, uvicorn)
│   ├── run.py                            # Local Uvicorn runner script
│   └── README.md                         # Dedicated backend documentation
│
├── frontend/                             # Next.js Application (App Router, TypeScript)
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx                  # Page 1: Dashboard (KPIs, Searchable Table, Recent Logs)
│   │   │   ├── compose/
│   │   │   │   └── page.tsx              # Page 2: Compose Notification & On-Page Delivery Results
│   │   │   ├── layout.tsx                # Minimal application root shell
│   │   │   └── globals.css               # Design tokens (#EFE8DD, #FF5722, #303841)
│   │   ├── components/                   # Reusable UI components
│   │   │   ├── DashboardLayout.tsx       # Responsive shell with desktop sidebar & mobile drawer
│   │   │   ├── Sidebar.tsx               # Two-page navigation (Dashboard & Compose)
│   │   │   ├── Header.tsx                # Status indicator, breadcrumb, and quick action
│   │   │   ├── StatusBadge.tsx           # Subtle status badge (Delivered, Failed, Partial)
│   │   │   ├── ChannelIcon.tsx           # Outline Lucide icons for Email, SMS, WhatsApp, Push
│   │   │   ├── StatCard.tsx              # Compact metric KPI card
│   │   │   ├── SearchInput.tsx           # Real-time search field
│   │   │   ├── NotificationPreview.tsx   # Simulated device preview card
│   │   │   ├── ConfirmationDialog.tsx    # Modal confirmation dialog
│   │   │   ├── DeliveryResultTable.tsx   # Detailed delivery breakdown table
│   │   │   ├── EmptyState.tsx            # Minimalist empty state
│   │   │   └── Modal.tsx                 # Base accessible modal
│   │   ├── lib/
│   │   │   └── api.ts                    # Centralized typed fetch client for FastAPI
│   │   └── types/
│   │       └── index.ts                  # Shared TypeScript interfaces
│   ├── .env.example                      # Frontend environment variable template
│   ├── .gitignore                        # Git ignore rules for frontend
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   ├── postcss.config.mjs
│   └── next.config.mjs
│
├── .gitignore                            # Root monorepo Git exclusion rules
└── README.md                             # Main project documentation
```

---

## 3. Backend Architecture & OOP Implementation

The backend is organized with an Express.js-familiar module structure, keeping route handlers thin and separating data models, validation schemas, notification classes, and service orchestration.

### Express.js vs. FastAPI Architecture Comparison

| Express.js Equivalent | FastAPI Backend Module | Role in Notify |
| :--- | :--- | :--- |
| `config/default.js` | [`app/config/settings.py`](file:///d:/webDev/python/admin-notification/backend/app/config/settings.py) | Application settings, CORS origins, and API prefix |
| `mockDb/users.js` | [`app/data/users.py`](file:///d:/webDev/python/admin-notification/backend/app/data/users.py) | 14 demo recipients with contact details |
| `models/Notification.js` | [`app/models/notification.py`](file:///d:/webDev/python/admin-notification/backend/app/models/notification.py) | In-memory `NotificationRecord` data model |
| `validators/` (Joi / Zod) | [`app/schemas/notification_schema.py`](file:///d:/webDev/python/admin-notification/backend/app/schemas/notification_schema.py) | Pydantic request/response validation |
| Base ES6 Class | [`app/notifications/base_notification.py`](file:///d:/webDev/python/admin-notification/backend/app/notifications/base_notification.py) | Parent class with shared notification state |
| Subclasses (`extends`) | [`app/notifications/*_notification.py`](file:///d:/webDev/python/admin-notification/backend/app/notifications/) | Channel-specific subclasses with overridden methods |
| `services/notificationService.js` | [`app/services/notification_service.py`](file:///d:/webDev/python/admin-notification/backend/app/services/notification_service.py) | Business logic & polymorphic delivery coordinator |
| `routes/users.js` | [`app/routes/user_routes.py`](file:///d:/webDev/python/admin-notification/backend/app/routes/user_routes.py) | Route handlers for `/api/v1/users` |
| `routes/notifications.js` | [`app/routes/notification_routes.py`](file:///d:/webDev/python/admin-notification/backend/app/routes/notification_routes.py) | Route handlers for `/api/v1/notifications` |
| `app.js` / `server.js` | [`app/main.py`](file:///d:/webDev/python/admin-notification/backend/app/main.py) | Root app initialization, CORS, and router assembly |

---

### Class Hierarchy & OOP Design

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

#### 1. Inheritance & Code Reuse (`BaseNotification`)
Common attributes (`recipient`, `message`, `title`, `notification_id`, `status`, `created_at`, `delivery_message`, `channel`) and methods (`validate_recipient()`, `format_message()`, `get_result()`) are defined once in the parent class.
- `send()` in `BaseNotification` raises `NotImplementedError("Subclasses must implement their own send() method.")`, enforcing that every child class provides its own channel delivery behavior without requiring abstract base classes.
- `get_result()` provides a standardized dictionary output (`{"user_id": ..., "user_name": ..., "status": ..., "message": ...}`) reused by all channels.

#### 2. Constructor Inheritance (`super().__init__()`)
Each child class calls `super().__post_init__()` (or `super().__init__()`) to initialize parent attributes before defining channel-specific identities:
```python
class EmailNotification(BaseNotification):
    def __post_init__(self) -> None:
        super().__post_init__()
        self.channel = "email"
```

#### 3. Method Overriding
Each subclass overrides:
- `validate_recipient()`: Calls `super().validate_recipient()` first (Code Reuse), then verifies channel credentials:
  - **Email:** Verifies `@` and `.` presence.
  - **SMS:** Verifies phone number digits.
  - **WhatsApp:** Verifies WhatsApp account availability.
  - **Push:** Verifies non-empty device push token.
- `send()`: Executes channel delivery simulation, sets `self.status` to `"delivered"` or `"failed"`, writes the execution message, and calls the inherited `self.get_result()`.

#### 4. Polymorphic Dispatch (`NotificationService`)
In [`app/services/notification_service.py`](file:///d:/webDev/python/admin-notification/backend/app/services/notification_service.py), the service dispatches notifications uniformly:
```python
for user in recipients:
    # 1. Instantiate the appropriate child class dynamically
    notification: BaseNotification = self.create_notification(
        channel=channel, recipient=user, message=message, title=title, batch_id=batch_id
    )

    # 2. Polymorphic execution: Calls the overridden send() method directly
    # No conditional if/else branching for channel delivery rules!
    result = notification.send()
    delivery_results.append(result)
```

---

## 4. Frontend Architecture & Design System

The frontend provides an intuitive two-page admin experience built with Next.js App Router, TypeScript, and Tailwind CSS.

### Design System & Color Palette
- **Warm Cream (`#EFE8DD`):** Table header backgrounds, subtle container surfaces, and badge accents.
- **Deep Orange (`#FF5722`):** Primary action buttons (*"Compose Notification"*, *"Send Notification"*), active selections, and focal accents.
- **Charcoal Slate (`#303841`):** High-contrast typography, structural headers, active sidebar states, and 1px borders.
- **Warm Canvas (`#FAF7F2`):** Clean, non-glare background canvas.

---

### Page Walkthrough

#### Page 1: Dashboard (`/`)
[Source: `frontend/src/app/page.tsx`](file:///d:/webDev/python/admin-notification/frontend/src/app/page.tsx)
- **4 Compact KPI Cards:**
  - **Total Users:** Count of registered demo recipients (14 users).
  - **Notifications:** Count of notification batches processed in memory.
  - **Successful Deliveries:** Successful simulated dispatches.
  - **Failed Deliveries:** Failures due to missing channel credentials.
- **Searchable Users Table:**
  - Real-time search filter matching name, email, or phone.
  - Checkbox on each row with a **Select All** header checkbox.
  - Columns: Checkbox, User Name, Email, Phone, and Available Channels (Email, SMS, WhatsApp, Push).
  - Dynamic **"Compose Notification"** button: Automatically updates to `"Compose for Selected (X)"` when users are selected and passes selected IDs to Page 2 via query params (`/compose?selected=1,2,3`).
- **Recent Notifications Log:**
  - Positioned directly below the user table.
  - Summarizes recent dispatches with Batch ID, Title, Channel, Recipients, Success/Fail ratio, Status badge, Timestamp, and a **"View"** action to inspect individual recipient results.

#### Page 2: Compose Notification (`/compose`)
[Source: `frontend/src/app/compose/page.tsx`](file:///d:/webDev/python/admin-notification/frontend/src/app/compose/page.tsx)
- **Focused Composition Form:**
  - Notification Title input & Message Body textarea with character counters.
  - 4 Selectable channel cards: **Email**, **SMS**, **WhatsApp**, and **Push**.
  - Recipient audience toggle: **"All Users"** or **"Selected Users"** (pre-populated with users chosen from the Dashboard).
  - Dynamic recipient count summary before sending.
  - High-contrast **"Send Notification"** action button.
- **On-Page Simulated Delivery Results:**
  - Appears immediately upon receiving the FastAPI response on the same page.
  - **Simulated Notice:** Explicitly reminds the administrator that messages are simulated via Python OOP polymorphism and no real external telecom/SMTP APIs are contacted.
  - Summary metric strip: **Total Recipients**, **Successful**, and **Failed**.
  - **Per-Recipient Outcome Table:** Columns for Recipient Name, Channel, Delivery Status Badge (Delivered vs. Failed), and the exact execution message or failure reason returned by the backend.

---

## 5. REST API Reference

The backend exposes RESTful endpoints mounted under `/api/v1`:

| Method | Endpoint | Description | Status Code |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/health` | Healthcheck and service metadata | `200 OK` |
| `GET` | `/api/v1/users` | List all 14 sample recipients with available channel tags | `200 OK` |
| `GET` | `/api/v1/users/{user_id}` | Retrieve details for a specific user | `200 OK` / `404 Not Found` |
| `GET` | `/api/v1/dashboard/stats` | Aggregated dashboard statistics and recent activity | `200 OK` |
| `POST` | `/api/v1/notifications/send` | Dispatch a notification batch to all or selected users | `201 Created` / `400 Bad Request` |
| `GET` | `/api/v1/notifications` | List notification history batches | `200 OK` |
| `GET` | `/api/v1/notifications/{id}` | Full notification batch details with per-user results | `200 OK` / `404 Not Found` |

### Example Request (`POST /api/v1/notifications/send`)
```json
{
  "title": "Scheduled Maintenance Notice",
  "message": "System updates will begin tonight at 02:00 UTC.",
  "channel": "whatsapp",
  "recipient_type": "selected",
  "user_ids": [1, 2, 3]
}
```

### Example Response (`201 Created`)
```json
{
  "notification_id": "ntf-4a7228",
  "title": "Scheduled Maintenance Notice",
  "message": "System updates will begin tonight at 02:00 UTC.",
  "channel": "whatsapp",
  "total_recipients": 3,
  "successful": 2,
  "failed": 1,
  "status": "partial",
  "created_at": "2026-11-28T15:11:29.123456",
  "results": [
    {
      "user_id": 1,
      "user_name": "Rahim Ahmed",
      "status": "delivered",
      "message": "Simulated WhatsApp message successful to +8801712345678."
    },
    {
      "user_id": 2,
      "user_name": "Karim Chowdhury",
      "status": "failed",
      "message": "Recipient does not have a registered WhatsApp number."
    },
    {
      "user_id": 3,
      "user_name": "Sara Khan",
      "status": "delivered",
      "message": "Simulated WhatsApp message successful to +8801912345678."
    }
  ]
}
```

---

## 6. Environment Configuration & Hosting Readiness

Both applications can be run locally or deployed independently to cloud hosts (e.g., Next.js on Vercel/Netlify and FastAPI on Render/Railway/Fly.io/Docker).

### Environment Files

#### 1. Frontend Configuration: [`frontend/.env.example`](file:///d:/webDev/python/admin-notification/frontend/.env.example)
```env
# Backend API base URL (must include version path /api/v1)
# Local development default:
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1

# Remote production placeholder example:
# NEXT_PUBLIC_API_URL=https://your-backend-domain.com/api/v1
```

#### 2. Backend Configuration: [`backend/.env.example`](file:///d:/webDev/python/admin-notification/backend/.env.example)
```env
# Application Environment (development | production)
APP_ENV=development

# Server Network Binding (0.0.0.0 binds to all network interfaces for container/cloud hosting)
HOST=0.0.0.0
PORT=8000

# Allowed Frontend URL for CORS configuration
# Local development default:
FRONTEND_URL=http://localhost:3000

# Remote production placeholder example:
# FRONTEND_URL=https://your-frontend-domain.com
```

### Git Security & Ignore Rules
- All active environment files (`.env`, `.env.local`, `.env.production`) are excluded by `.gitignore`.
- Template files (`.env.example`) are explicitly preserved so team members have reference configurations.
- Dependencies (`node_modules/`), build caches (`.next/`), and Python artifacts (`__pycache__/`) are excluded.

---

## 7. Installation & Quickstart

### Prerequisites
- **Python 3.10+** (tested on Python 3.14)
- **Node.js 18+** & **npm**

---

### Step 1: Start the Backend (FastAPI)

1. Open a terminal and navigate to `backend/`:
   ```bash
   cd backend
   ```
2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Start the FastAPI development server:
   ```bash
   python run.py
   ```
   - Server running at: **`http://127.0.0.1:8000`**
   - Interactive Swagger API Documentation: **`http://127.0.0.1:8000/docs`**

---

### Step 2: Start the Frontend (Next.js)

1. Open a second terminal and navigate to `frontend/`:
   ```bash
   cd frontend
   ```
2. Create your local environment file:
   ```bash
   cp .env.example .env.local
   ```
3. Install frontend dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   - Application running at: **`http://localhost:3000`**

---

### Step 3: Production Build & Startup Commands

#### Backend (Cloud Container / Production VPS)
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}
```

#### Frontend (Node Production Server)
```bash
cd frontend
npm run build
npm start
```

---

## 8. Verification & Demonstration Workflow

To demonstrate the OOP inheritance and polymorphic delivery engine:

1. **Open the Dashboard (`http://localhost:3000`):**
   - Check the top header for the live **"FastAPI Connected"** badge.
   - Observe the 4 KPI cards and recipient table.
2. **Review Channel Credentials in Directory:**
   - Notice that **Karim Chowdhury** has Email, Phone, and Push, but *no WhatsApp*.
   - **Sara Khan** has Email and WhatsApp, but *no SMS* and *no Push Token*.
3. **Select Recipients & Compose:**
   - Select Karim Chowdhury and Sara Khan using the table checkboxes.
   - Click **"Compose for Selected (2)"**.
4. **Trigger Simulated Delivery (`/compose`):**
   - Choose **WhatsApp** as the delivery channel.
   - Enter title: `System Upgrade`.
   - Enter message: `All servers will be upgraded in 10 minutes.`
   - Click **Send Notification**.
5. **Inspect Polymorphic Results on Page:**
   - The results table renders immediately on the same page.
   - **Sara Khan** returns **Delivered** (WhatsApp credentials verified).
   - **Karim Chowdhury** returns **Failed** with the backend message: `"Recipient does not have a registered WhatsApp number."`
