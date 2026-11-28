import React from "react";
import { NotificationChannel } from "@/types";
import { formatChannelName } from "./ChannelIcon";
import { Mail, MessageSquare, Phone, Bell } from "lucide-react";

interface NotificationPreviewProps {
  channel: NotificationChannel;
  title: string;
  message: string;
}

export function NotificationPreview({
  channel,
  title,
  message,
}: NotificationPreviewProps) {
  const displayTitle = title.trim() || "Untitled Notification";
  const displayMessage =
    message.trim() || "Notification message content will appear here...";

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
          Simulated Preview
        </span>
        <span className="text-xs text-slate-500 font-mono">
          {formatChannelName(channel)}
        </span>
      </div>

      {/* Channel-Specific Preview Rendering */}
      {channel === "email" && (
        <div className="border border-slate-200 rounded-md overflow-hidden text-xs">
          <div className="bg-slate-50 px-3 py-2 border-b border-slate-200 flex items-center gap-2 text-slate-500">
            <Mail className="w-3.5 h-3.5" />
            <span className="font-mono text-[11px]">inbox@recipient.example.com</span>
          </div>
          <div className="p-3 space-y-2 bg-white">
            <div>
              <span className="text-[11px] text-slate-400 block uppercase font-medium">Subject</span>
              <p className="font-semibold text-slate-900 text-sm mt-0.5">
                {displayTitle}
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100">
              <p className="text-xs text-slate-700 whitespace-pre-wrap leading-relaxed">
                {displayMessage}
              </p>
            </div>
          </div>
        </div>
      )}

      {channel === "sms" && (
        <div className="border border-slate-200 rounded-md p-3 bg-slate-50 text-xs space-y-2">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1">
              <MessageSquare className="w-3 h-3" />
              <span>SMS Alert</span>
            </span>
            <span>Just now</span>
          </div>
          <div className="bg-white border border-slate-200 rounded-md p-3 text-slate-800 space-y-1">
            <p className="font-medium text-slate-900 text-xs">
              {displayTitle}
            </p>
            <p className="text-xs text-slate-600 whitespace-pre-wrap leading-relaxed">
              {displayMessage}
            </p>
          </div>
        </div>
      )}

      {channel === "whatsapp" && (
        <div className="border border-slate-200 rounded-md p-3 bg-slate-50 text-xs space-y-2">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1 text-slate-600">
              <Phone className="w-3 h-3" />
              <span className="font-medium">WhatsApp Business</span>
            </span>
            <span>12:00 PM</span>
          </div>
          <div className="bg-white border border-slate-200 rounded-md p-3 text-slate-800 space-y-1">
            <p className="font-medium text-slate-900 text-xs">
              {displayTitle}
            </p>
            <p className="text-xs text-slate-600 whitespace-pre-wrap leading-relaxed">
              {displayMessage}
            </p>
          </div>
        </div>
      )}

      {channel === "push" && (
        <div className="border border-slate-200 rounded-md p-3 bg-slate-50 text-xs space-y-2">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5 font-medium text-slate-700">
              <Bell className="w-3 h-3 text-slate-600" />
              <span>Notify</span>
            </span>
            <span>now</span>
          </div>
          <div className="bg-white border border-slate-200 rounded-md p-3 space-y-0.5">
            <p className="font-medium text-slate-900 text-xs">
              {displayTitle}
            </p>
            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
              {displayMessage}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
