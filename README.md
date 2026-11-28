# Notify — Admin Notification Management System
> **A Minimalist Two-Page Admin Experience & Python OOP Learning Assignment**  
> Focused on **Inheritance**, **Constructor Chaining (`super()`)**, **Method Overriding**, and **Polymorphic Dispatch** across simulated notification channels.

---

## 1. Minimalist Two-Page Experience

The frontend has been refactored into a focused, two-page admin experience:

```
notification-management-system/
│
├── frontend/ (Next.js 14 App Router, TypeScript, Tailwind CSS)
│   ├── src/app/
│   │   ├── page.tsx          # Page 1: Dashboard (Stats, Searchable Users Table, Recent Logs)
│   │   ├── compose/page.tsx  # Page 2: Compose Notification & On-Page Delivery Results
│   │   ├── layout.tsx        # Minimal Root Shell
│   │   └── globals.css       # Palette tokens: #EFE8DD, #FF5722, #303841
│   └── src/components/       # Focused minimal components (Sidebar, Header, Badges)
│
├── backend/ (Python FastAPI, Pydantic, Uvicorn)
│   ├── app/
│   │   ├── notifications.py  # OOP Hierarchy: BaseNotification + 4 Child Classes
│   │   ├── service.py        # NotificationService (Polymorphic coordinator)
│   │   ├── data.py           # 14 sample demo users with varied channel availability
│   │   ├── schemas.py        # Pydantic request/response schemas
│   │   └── main.py           # FastAPI REST endpoints
│   ├── test_backend.py       # Automated test suite (100% pass)
│   └── run.py                # Server runner (port 8000)
│
└── README.md
```

### Color Palette
- **Warm Cream (`#EFE8DD`):** Subtle container backgrounds, badges, and warm border accents.
- **Deep Orange (`#FF5722`):** Primary action buttons ("Compose Notification", "Send Notification"), selection highlights, and focal accents.
- **Charcoal Slate (`#303841`):** High-contrast typography, structural headers, active sidebar states, and clean borders.

---

## 2. Page Breakdown

### Page 1: Dashboard (`/`)
1. **Four Compact Statistics:**
   - **Total Users:** Count of registered demo recipients.
   - **Total Notifications:** Batches dispatched in memory.
   - **Successful Deliveries:** Total simulated deliveries.
   - **Failed Deliveries:** Deliveries failed due to missing channel credentials.
2. **Searchable Users Table:**
   - Instant search filter by name, email, or phone.
   - Checkbox on each user row with a **Select All** header checkbox.
   - Displays User Name, Email, Phone, and Available Notification Channels (Email, SMS, WhatsApp, Push).
   - Dynamic **"Compose Notification"** button (switches to `"Compose for Selected (X)"` when recipients are selected, passing IDs to Page 2).
3. **Recent Notifications Section:**
   - Positioned cleanly beneath the user table.
   - Summarizes previously sent notification batches (ID, Title, Channel, Recipients, Success/Fail ratio, Status badge, Timestamp, and View Details).

---

### Page 2: Compose Notification (`/compose`)
1. **Composition Form:**
   - **Notification Title:** Input field with character counter.
   - **Message Body:** Textarea for the notification content.
   - **Channel Selector:** Minimal selectable cards for **Email**, **SMS**, **WhatsApp**, and **Push**.
   - **Recipient Audience:** Toggle between **"All Users"** and **"Selected Users"** (pre-populated with recipients selected from the Dashboard).
   - **Recipient Count Display:** Dynamic summary showing total recipients before sending.
   - **Send Notification Button:** High-contrast `#FF5722` action button.
2. **On-Page Simulated Delivery Results:**
   - Appears immediately upon receiving the FastAPI response on the same page.
   - Clear simulation notice stating no external messages were sent.
   - Summary statistics: **Total Recipients**, **Successful**, and **Failed**.
   - Detailed delivery table showing **Recipient Name**, **Channel**, **Status Badge** (Delivered / Failed), and the exact **Execution Message / Failure Reason** returned by the Python backend.

---

## 3. Backend OOP Architecture (Inheritance & Polymorphism)

```mermaid
classDiagram
    class BaseNotification {
        +str notification_id
        +str title
        +str message
        +dict recipient
        +str status
        +str created_at
        +str channel
        +validate() tuple[bool, str]
        +update_status(new_status) void
        +get_details() dict
        +send() dict
    }

    class EmailNotification {
        +validate() tuple[bool, str]
        +send() dict
    }

    class SMSNotification {
        +validate() tuple[bool, str]
        +send() dict
    }

    class WhatsAppNotification {
        +validate() tuple[bool, str]
        +send() dict
    }

    class PushNotification {
        +validate() tuple[bool, str]
        +send() dict
    }

    BaseNotification <|-- EmailNotification : Inherits
    BaseNotification <|-- SMSNotification : Inherits
    BaseNotification <|-- WhatsAppNotification : Inherits
    BaseNotification <|-- PushNotification : Inherits
```

### Core OOP Principles Applied:
1. **Inheritance & Code Reuse:** `BaseNotification` defines common attributes (`notification_id`, `title`, `message`, `recipient`, `status`, `created_at`, `channel`) and methods (`update_status`, `get_details`, base `validate`).
2. **Constructor Chaining (`super()`):** Every child class (`EmailNotification`, `SMSNotification`, `WhatsAppNotification`, `PushNotification`) calls `super().__init__(title, message, recipient, notification_id)`.
3. **Method Overriding:** Each subclass overrides `validate()` (calling `super().validate()` first, then verifying channel credentials) and `send()` (simulating delivery or returning a clean failure message if contact details are missing).
4. **Polymorphic Dispatch:** In `NotificationService.process_notifications()`, the delivery loop executes `notification.send()` polymorphically for every recipient without conditional branching per channel.

---

## 4. API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/v1/health` | Healthcheck and server status |
| `GET` | `/api/v1/users` | List all sample users with available channel tags |
| `GET` | `/api/v1/users/{user_id}` | Retrieve individual user details |
| `GET` | `/api/v1/dashboard/stats` | Compact dashboard statistics and recent activity |
| `POST` | `/api/v1/notifications/send` | Dispatch a notification batch to `all` or `selected` users |
| `GET` | `/api/v1/notifications` | Retrieve historical notification dispatches |
| `GET` | `/api/v1/notifications/{id}` | Full notification details with recipient-level results |

---

## 5. How to Run the System

### 1. Start FastAPI Backend
```bash
cd backend
python run.py
```
- API Endpoint: `http://127.0.0.1:8000`
- Swagger UI Documentation: `http://127.0.0.1:8000/docs`
- Run OOP tests: `python test_backend.py`

### 2. Start Next.js Frontend
```bash
cd frontend
npm run dev
```
- Dashboard URL: `http://localhost:3000`
# notification-management-system
