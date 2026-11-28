"use client";

import React, { useEffect } from "react";
import { X, AlertCircle } from "lucide-react";
import { formatChannelName } from "./ChannelIcon";
import { NotificationChannel } from "@/types";

interface ConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  channel: NotificationChannel;
  recipientCount: number;
  isSubmitting?: boolean;
}

export function ConfirmationDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  channel,
  recipientCount,
  isSubmitting = false,
}: ConfirmationDialogProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isSubmitting) onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, isSubmitting]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-4">
      <div className="bg-white rounded-lg border border-slate-200 shadow-md w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-100">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-900">
            Confirm Notification Dispatch
          </h3>
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="text-slate-400 hover:text-slate-600 p-1 rounded hover:bg-slate-100 transition-colors disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          <div className="p-3 rounded border border-amber-200 bg-amber-50/50 flex items-start gap-2.5 text-xs text-amber-800">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-amber-900">Channel Verification</p>
              <p className="mt-0.5 leading-relaxed text-amber-800">
                Any recipient lacking registered credentials for{" "}
                <span className="font-semibold">{formatChannelName(channel)}</span> will
                return a clean failed result with the underlying reason.
              </p>
            </div>
          </div>

          <div className="space-y-2 border border-slate-200 rounded-md p-3 text-xs">
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">Channel</span>
              <span className="font-medium text-slate-800 capitalize">
                {formatChannelName(channel)}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">Recipients</span>
              <span className="font-medium text-slate-800">
                {recipientCount} {recipientCount === 1 ? "user" : "users"}
              </span>
            </div>
            <div className="py-1">
              <span className="text-slate-500 block mb-1">Title</span>
              <span className="font-medium text-slate-800 block truncate">
                {title || "(No title provided)"}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-slate-100 bg-slate-50/50 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="px-3.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-md transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isSubmitting}
            className="px-4 py-1.5 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-md transition-colors shadow-xs disabled:opacity-50 flex items-center gap-1.5"
          >
            {isSubmitting ? (
              <>
                <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Dispatching...</span>
              </>
            ) : (
              <span>Confirm & Send</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
