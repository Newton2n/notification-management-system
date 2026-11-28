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
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, isSubmitting]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Confirm Notification Dispatch"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#303841]/50 backdrop-blur-[1px] flex items-center justify-center p-3 sm:p-4"
    >
      <div className="bg-white rounded-lg border border-[#303841]/15 shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-100 my-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 border-b border-[#303841]/10">
          <h3 className="text-xs sm:text-sm font-semibold text-[#303841] truncate pr-2">
            Confirm Notification Dispatch
          </h3>
          <button
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close dialog"
            className="text-[#303841]/50 hover:text-[#303841] min-w-[36px] min-h-[36px] flex items-center justify-center -mr-1 rounded hover:bg-[#EFE8DD] transition-colors disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 space-y-4 text-xs">
          <div className="p-3 rounded border border-amber-200 bg-amber-50/60 flex items-start gap-2.5 text-xs text-amber-800">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="font-semibold text-amber-900">Channel Verification</p>
              <p className="mt-0.5 leading-relaxed text-amber-800 break-words">
                Any recipient lacking registered credentials for{" "}
                <span className="font-semibold">{formatChannelName(channel)}</span> will
                return a clean failed result with the underlying reason.
              </p>
            </div>
          </div>

          <div className="space-y-2 border border-[#303841]/10 rounded-md p-3 text-xs bg-[#FAF7F2]">
            <div className="flex justify-between py-1 border-b border-[#303841]/10">
              <span className="text-[#303841]/60">Channel</span>
              <span className="font-medium text-[#303841] capitalize">
                {formatChannelName(channel)}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-[#303841]/10">
              <span className="text-[#303841]/60">Recipients</span>
              <span className="font-medium text-[#303841]">
                {recipientCount} {recipientCount === 1 ? "user" : "users"}
              </span>
            </div>
            <div className="py-1">
              <span className="text-[#303841]/60 block mb-1">Title</span>
              <span className="font-medium text-[#303841] block truncate">
                {title || "(No title provided)"}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-5 py-3 border-t border-[#303841]/10 bg-[#FAF7F2] flex flex-col-reverse sm:flex-row items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="w-full sm:w-auto px-4 py-2 min-h-[38px] text-xs font-medium text-[#303841] bg-white border border-[#303841]/15 hover:bg-[#EFE8DD] rounded-md transition-colors disabled:opacity-50 flex items-center justify-center"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isSubmitting}
            className="w-full sm:w-auto px-4 py-2 min-h-[38px] text-xs font-medium text-white bg-[#FF5722] hover:bg-[#E64A19] active:bg-[#D84315] rounded-md transition-colors shadow-xs disabled:opacity-50 flex items-center justify-center gap-1.5"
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

export default ConfirmationDialog;
