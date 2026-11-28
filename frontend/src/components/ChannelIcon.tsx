import React from "react";
import { Mail, MessageSquare, Phone, Bell, Send } from "lucide-react";
import { NotificationChannel } from "@/types";

interface ChannelIconProps {
  channel: NotificationChannel | string;
  className?: string;
}

export function ChannelIcon({ channel, className = "w-4 h-4" }: ChannelIconProps) {
  const norm = channel.toLowerCase();
  switch (norm) {
    case "email":
      return <Mail className={className} strokeWidth={1.75} />;
    case "sms":
      return <MessageSquare className={className} strokeWidth={1.75} />;
    case "whatsapp":
      return <Phone className={className} strokeWidth={1.75} />;
    case "push":
      return <Bell className={className} strokeWidth={1.75} />;
    default:
      return <Send className={className} strokeWidth={1.75} />;
  }
}

export function formatChannelName(channel: NotificationChannel | string): string {
  const norm = channel.toLowerCase();
  switch (norm) {
    case "email":
      return "Email";
    case "sms":
      return "SMS";
    case "whatsapp":
      return "WhatsApp";
    case "push":
      return "Push Notification";
    default:
      return channel;
  }
}
