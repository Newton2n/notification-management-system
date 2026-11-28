export type NotificationChannel = "email" | "sms" | "whatsapp" | "push";

export type RecipientType = "all" | "selected";

export interface User {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  whatsapp: string | null;
  push_token: string | null;
  available_channels: NotificationChannel[];
}

export interface DeliveryResultItem {
  user_id: number;
  user_name: string;
  status: "delivered" | "failed";
  message: string;
}

export interface NotificationDetail {
  notification_id: string;
  title: string;
  message: string;
  channel: NotificationChannel;
  total_recipients: number;
  successful: number;
  failed: number;
  status: "delivered" | "failed" | "partial";
  created_at: string;
  results: DeliveryResultItem[];
}

export interface NotificationListItem {
  notification_id: string;
  title: string;
  message: string;
  channel: NotificationChannel;
  total_recipients: number;
  successful: number;
  failed: number;
  status: "delivered" | "failed" | "partial";
  created_at: string;
}

export interface ChannelStats {
  total: number;
  successful: number;
  failed: number;
}

export interface DashboardStats {
  total_users: number;
  total_notifications: number;
  successful_deliveries: number;
  failed_deliveries: number;
  channel_stats: Record<string, ChannelStats>;
  recent_activity: NotificationListItem[];
}

export interface SendNotificationPayload {
  title: string;
  message: string;
  channel: NotificationChannel;
  recipient_type: RecipientType;
  user_ids?: number[];
}
