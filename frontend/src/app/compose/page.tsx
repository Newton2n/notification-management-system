"use client";

import React, { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { DashboardLayout } from "@/components/DashboardLayout";
import { ChannelIcon, formatChannelName } from "@/components/ChannelIcon";
import { StatusBadge } from "@/components/StatusBadge";
import { api } from "@/lib/api";
import {
  User,
  NotificationChannel,
  RecipientType,
  NotificationDetail,
} from "@/types";
import {
  Send,
  Users,
  CheckCircle,
  AlertCircle,
  RotateCcw,
  Info,
  ArrowLeft,
  Check,
} from "lucide-react";

function ComposeContent() {
  const searchParams = useSearchParams();

  // Form Fields
  const [title, setTitle] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [channel, setChannel] = useState<NotificationChannel>("email");
  const [recipientType, setRecipientType] = useState<RecipientType>("all");
  const [selectedUserIds, setSelectedUserIds] = useState<number[]>([]);

  // Users Directory Data
  const [users, setUsers] = useState<User[]>([]);
  const [loadingUsers, setLoadingUsers] = useState<boolean>(true);

  // Submission & Results State
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [deliveryResult, setDeliveryResult] =
    useState<NotificationDetail | null>(null);

  // Load users and check for pre-selected IDs from Dashboard
  useEffect(() => {
    async function init() {
      setLoadingUsers(true);
      try {
        const data = await api.getUsers();
        setUsers(data);

        const preSelected = searchParams.get("selected");
        if (preSelected) {
          const ids = preSelected
            .split(",")
            .map((id) => parseInt(id.trim(), 10))
            .filter((id) => !isNaN(id));
          if (ids.length > 0) {
            setSelectedUserIds(ids);
            setRecipientType("selected");
          }
        }
      } catch (err: any) {
        setFormError("Could not connect to FastAPI server. Verify port 8000.");
      } finally {
        setLoadingUsers(false);
      }
    }
    init();
  }, [searchParams]);

  // Recipient Count
  const recipientCount =
    recipientType === "all" ? users.length : selectedUserIds.length;

  // Channel Options
  const channels: Array<{
    id: NotificationChannel;
    label: string;
    info: string;
  }> = [
    { id: "email", label: "Email", info: "Requires email" },
    { id: "sms", label: "SMS", info: "Requires phone" },
    { id: "whatsapp", label: "WhatsApp", info: "Requires WhatsApp" },
    { id: "push", label: "Push", info: "Requires token" },
  ];

  // Send Handler
  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!title.trim()) {
      setFormError("Please enter a notification title.");
      return;
    }
    if (!message.trim()) {
      setFormError("Please enter a message body.");
      return;
    }
    if (recipientType === "selected" && selectedUserIds.length === 0) {
      setFormError("Please select at least one recipient.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await api.sendNotification({
        title: title.trim(),
        message: message.trim(),
        channel,
        recipient_type: recipientType,
        user_ids: recipientType === "selected" ? selectedUserIds : [],
      });

      setDeliveryResult(response);

      // Scroll smoothly to results
      setTimeout(() => {
        const el = document.getElementById("results-section");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 50);
    } catch (err: any) {
      setFormError(err.message || "Failed to dispatch notification.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setTitle("");
    setMessage("");
    setDeliveryResult(null);
    setFormError(null);
  };

  return (
    <DashboardLayout
      title="Compose Notification"
      description="Select channel, define payload, and trigger simulated delivery via FastAPI backend"
    >
      <div className="space-y-5 sm:space-y-6 max-w-4xl">
        {/* Navigation Breadcrumb back to Dashboard */}
        <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#303841]/60 hover:text-[#303841] transition-colors min-h-[36px]"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
            <span>Back to Dashboard</span>
          </Link>

          <span className="text-[10px] sm:text-[11px] font-mono text-[#303841]/50 bg-[#EFE8DD]/50 border border-[#303841]/10 px-2 py-0.5 rounded self-start xs:self-auto">
            SIMULATION MODE
          </span>
        </div>

        {/* Error Notice */}
        {formError && (
          <div className="p-3 sm:p-3.5 rounded-md border border-rose-200 bg-rose-50/60 flex items-start gap-2 text-xs text-rose-800">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="font-semibold text-rose-900">Validation Notice</p>
              <p className="mt-0.5 text-rose-700 break-words">{formError}</p>
            </div>
          </div>
        )}

        {/* 1. Main Composer Form */}
        <form
          onSubmit={handleSend}
          className="bg-white border border-[#303841]/10 rounded-md p-4 sm:p-5 space-y-4 sm:space-y-5 shadow-xs"
        >
          {/* Channel Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#303841] block">
              1. Notification Channel
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
              {channels.map((ch) => {
                const isSelected = channel === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setChannel(ch.id)}
                    className={`p-2.5 sm:p-3 rounded border text-left transition-colors flex flex-col justify-between min-h-[72px] sm:min-h-[80px] ${
                      isSelected
                        ? "border-[#FF5722] bg-[#FF5722]/5 text-[#303841] font-medium"
                        : "border-[#303841]/15 hover:border-[#303841]/30 active:bg-[#EFE8DD]/30 text-[#303841]/80 bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <ChannelIcon
                        channel={ch.id}
                        className={`w-4 h-4 shrink-0 ${
                          isSelected ? "text-[#FF5722]" : "text-[#303841]/50"
                        }`}
                      />
                      {isSelected && (
                        <span className="w-4 h-4 rounded-full bg-[#FF5722] text-white flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 mt-1">
                      <span className="text-xs font-medium block truncate">
                        {ch.label}
                      </span>
                      <span className="text-[10px] text-[#303841]/50 block truncate">
                        {ch.info}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Title and Message */}
          <div className="space-y-3 pt-3 border-t border-[#303841]/10">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-[#303841]">
                  2. Notification Title
                </label>
                <span className="text-[10px] font-mono text-[#303841]/40">
                  {title.length}/100
                </span>
              </div>
              <input
                type="text"
                required
                maxLength={100}
                placeholder="e.g. Critical System Maintenance Notice"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 text-xs text-[#303841] placeholder-[#303841]/40 bg-[#FAF7F2] border border-[#303841]/15 rounded focus:border-[#FF5722] focus:bg-white transition-colors"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-[#303841]">
                  Message Body
                </label>
                <span className="text-[10px] font-mono text-[#303841]/40">
                  {message.length}/500
                </span>
              </div>
              <textarea
                required
                rows={3}
                maxLength={500}
                placeholder="Type the message you want to dispatch..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3 py-2 text-xs text-[#303841] placeholder-[#303841]/40 bg-[#FAF7F2] border border-[#303841]/15 rounded focus:border-[#FF5722] focus:bg-white transition-colors resize-none leading-relaxed"
              />
            </div>
          </div>

          {/* Recipient Selector */}
          <div className="space-y-2.5 pt-3 border-t border-[#303841]/10">
            <label className="text-xs font-semibold text-[#303841] block">
              3. Recipient Audience
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <label
                className={`p-3 min-h-[46px] rounded border cursor-pointer flex items-center justify-between transition-colors ${
                  recipientType === "all"
                    ? "border-[#FF5722] bg-[#FF5722]/5 text-[#303841] font-medium"
                    : "border-[#303841]/15 hover:border-[#303841]/30 active:bg-[#EFE8DD]/30 text-[#303841]/80 bg-white"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="recipientType"
                    checked={recipientType === "all"}
                    onChange={() => setRecipientType("all")}
                    className="w-4 h-4 text-[#FF5722] focus:ring-[#FF5722] cursor-pointer"
                  />
                  <span>All Users</span>
                </div>
                <span className="text-[11px] font-mono text-[#303841]/50">
                  {users.length} users
                </span>
              </label>

              <label
                className={`p-3 min-h-[46px] rounded border cursor-pointer flex items-center justify-between transition-colors ${
                  recipientType === "selected"
                    ? "border-[#FF5722] bg-[#FF5722]/5 text-[#303841] font-medium"
                    : "border-[#303841]/15 hover:border-[#303841]/30 active:bg-[#EFE8DD]/30 text-[#303841]/80 bg-white"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="recipientType"
                    checked={recipientType === "selected"}
                    onChange={() => setRecipientType("selected")}
                    className="w-4 h-4 text-[#FF5722] focus:ring-[#FF5722] cursor-pointer"
                  />
                  <span>Selected Users</span>
                </div>
                <span className="text-[11px] font-mono font-medium text-[#FF5722]">
                  {selectedUserIds.length} chosen
                </span>
              </label>
            </div>

            {/* If Selected Users is chosen, show recipient list summary */}
            {recipientType === "selected" && (
              <div className="p-3 bg-[#FAF7F2] border border-[#303841]/10 rounded text-xs space-y-2">
                <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-1">
                  <span className="text-[#303841]/70 font-medium">
                    Target Cohort ({selectedUserIds.length} recipients):
                  </span>
                  <Link
                    href="/"
                    className="text-[11px] text-[#FF5722] hover:underline"
                  >
                    Adjust selection on Dashboard
                  </Link>
                </div>

                {selectedUserIds.length === 0 ? (
                  <p className="text-[11px] text-amber-700">
                    No users selected. Choose "All Users" or select recipients from the Dashboard.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                    {users
                      .filter((u) => selectedUserIds.includes(u.id))
                      .map((u) => (
                        <span
                          key={u.id}
                          className="px-2 py-0.5 rounded text-[11px] bg-white border border-[#303841]/15 text-[#303841]"
                        >
                          {u.name}
                        </span>
                      ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Action Row & Recipient Count */}
          <div className="pt-4 border-t border-[#303841]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs text-[#303841]/70 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-[#303841]/50 shrink-0" />
              <span>
                Dispatching to{" "}
                <strong className="text-[#303841]">
                  {recipientCount} recipient{recipientCount === 1 ? "" : "s"}
                </strong>{" "}
                via <strong className="text-[#303841] capitalize">{channel}</strong>.
              </span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || loadingUsers}
              className="w-full sm:w-auto px-4 py-2.5 sm:py-2 min-h-[42px] sm:min-h-[38px] text-xs font-semibold text-white bg-[#FF5722] hover:bg-[#E64A19] active:bg-[#D84315] rounded transition-colors shadow-xs flex items-center justify-center gap-1.5 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Notification</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* 2. Delivery Results Section (Displayed on the same page after backend responds) */}
        {deliveryResult && (
          <div
            id="results-section"
            className="bg-white border border-[#303841]/10 rounded-md p-4 sm:p-5 space-y-4 animate-in fade-in duration-150"
          >
            {/* Header with simulation disclaimer */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#303841]/10 gap-2.5">
              <div className="min-w-0">
                <span className="text-[10px] font-mono text-[#303841]/50 uppercase tracking-wider block">
                  Simulated Execution Receipt
                </span>
                <h3 className="text-sm font-semibold text-[#303841] truncate mt-0.5">
                  Batch #{deliveryResult.notification_id} — {deliveryResult.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-3 py-1.5 min-h-[36px] text-xs text-[#303841] hover:bg-[#EFE8DD] active:bg-[#EFE8DD]/80 border border-[#303841]/15 rounded flex items-center justify-center gap-1 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Compose Another</span>
                </button>
              </div>
            </div>

            {/* Prominent Simulated Disclaimer Callout */}
            <div className="p-3 bg-[#EFE8DD]/40 border border-[#303841]/10 rounded flex items-start gap-2 text-xs text-[#303841]/80">
              <Info className="w-4 h-4 text-[#FF5722] shrink-0 mt-0.5" />
              <span className="break-words">
                <strong>Simulated Delivery:</strong> These results were generated by Python backend OOP inheritance (<code className="font-mono text-[#303841]">{formatChannelName(deliveryResult.channel)}Notification.send()</code>). No actual external emails, SMS, WhatsApp, or push payloads were sent.
              </span>
            </div>

            {/* Three Summary Cards */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center text-xs">
              <div className="p-2.5 sm:p-3 bg-[#FAF7F2] border border-[#303841]/10 rounded flex flex-col justify-between">
                <span className="text-[#303841]/60 text-[10px] sm:text-[11px] block truncate">Total Recipients</span>
                <span className="text-base sm:text-lg font-semibold text-[#303841] mt-0.5 block">
                  {deliveryResult.total_recipients}
                </span>
              </div>
              <div className="p-2.5 sm:p-3 bg-[#FAF7F2] border border-[#303841]/10 rounded flex flex-col justify-between">
                <span className="text-emerald-700 text-[10px] sm:text-[11px] block font-medium truncate">Successful</span>
                <span className="text-base sm:text-lg font-semibold text-emerald-700 mt-0.5 block">
                  {deliveryResult.successful}
                </span>
              </div>
              <div className="p-2.5 sm:p-3 bg-[#FAF7F2] border border-[#303841]/10 rounded flex flex-col justify-between">
                <span className="text-rose-700 text-[10px] sm:text-[11px] block font-medium truncate">Failed</span>
                <span className="text-base sm:text-lg font-semibold text-rose-700 mt-0.5 block">
                  {deliveryResult.failed}
                </span>
              </div>
            </div>

            {/* Per-Recipient Outcome Table with Isolated Horizontal Scroll */}
            <div className="space-y-1.5 pt-1">
              <span className="text-xs font-medium text-[#303841] block">
                Per-Recipient Results
              </span>

              <div className="border border-[#303841]/10 rounded overflow-hidden">
                <div className="overflow-x-auto w-full">
                  <table className="w-full text-left text-xs min-w-[500px]">
                    <thead className="bg-[#EFE8DD]/30 border-b border-[#303841]/10 text-[#303841]/70 font-medium">
                      <tr>
                        <th className="px-3.5 py-2">Recipient Name</th>
                        <th className="px-3.5 py-2">Channel</th>
                        <th className="px-3.5 py-2">Delivery Status</th>
                        <th className="px-3.5 py-2">Failure Reason / Execution Message</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#303841]/5">
                      {deliveryResult.results.map((r) => (
                        <tr key={r.user_id} className="hover:bg-[#EFE8DD]/15 transition-colors">
                          <td className="px-3.5 py-2 font-medium text-[#303841] whitespace-nowrap">
                            {r.user_name}
                            <span className="text-[10px] font-mono text-[#303841]/40 ml-1">
                              (#{r.user_id})
                            </span>
                          </td>
                          <td className="px-3.5 py-2 whitespace-nowrap capitalize text-[#303841]/80">
                            <span className="inline-flex items-center gap-1">
                              <ChannelIcon channel={deliveryResult.channel} className="w-3 h-3 text-[#303841]/60" />
                              <span>{formatChannelName(deliveryResult.channel)}</span>
                            </span>
                          </td>
                          <td className="px-3.5 py-2 whitespace-nowrap">
                            <StatusBadge status={r.status} />
                          </td>
                          <td className="px-3.5 py-2 text-[#303841]/80 break-words">
                            {r.message}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default function ComposePage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-xs text-[#303841]/50">
          Loading notification composer...
        </div>
      }
    >
      <ComposeContent />
    </Suspense>
  );
}
