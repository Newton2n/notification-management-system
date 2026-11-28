import {
  User,
  DashboardStats,
  NotificationListItem,
  NotificationDetail,
  SendNotificationPayload,
} from "@/types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api/v1";

/**
 * Centralized API helper function with standard error handling.
 */
async function apiFetch<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  try {
    const res = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      ...options,
    });

    if (!res.ok) {
      let errorMsg = `API Error ${res.status}: ${res.statusText}`;
      try {
        const errorData = await res.json();
        if (errorData.detail) {
          if (Array.isArray(errorData.detail)) {
            errorMsg = errorData.detail.map((e: any) => e.msg || e).join(", ");
          } else {
            errorMsg = errorData.detail;
          }
        }
      } catch {
        // If not JSON, keep default message
      }
      throw new Error(errorMsg);
    }

    return (await res.json()) as T;
  } catch (err: any) {
    if (err.message && err.message.includes("Failed to fetch")) {
      throw new Error(
        "Cannot reach backend server. Please verify FastAPI is running on http://127.0.0.1:8000."
      );
    }
    throw err;
  }
}

export const api = {
  /** Check backend health */
  async checkHealth(): Promise<{ status: string; service: string }> {
    return apiFetch<{ status: string; service: string }>("/health");
  },

  /** Get all sample users */
  async getUsers(): Promise<User[]> {
    return apiFetch<User[]>("/users");
  },

  /** Get single user by ID */
  async getUser(id: number): Promise<User> {
    return apiFetch<User>(`/users/${id}`);
  },

  /** Get dashboard statistics */
  async getDashboardStats(): Promise<DashboardStats> {
    return apiFetch<DashboardStats>("/dashboard/stats");
  },

  /** Send a simulated notification */
  async sendNotification(
    payload: SendNotificationPayload
  ): Promise<NotificationDetail> {
    return apiFetch<NotificationDetail>("/notifications/send", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  /** List notification history */
  async getNotifications(): Promise<NotificationListItem[]> {
    return apiFetch<NotificationListItem[]>("/notifications");
  },

  /** Get notification details with individual recipient results */
  async getNotificationDetails(id: string): Promise<NotificationDetail> {
    return apiFetch<NotificationDetail>(`/notifications/${id}`);
  },
};
