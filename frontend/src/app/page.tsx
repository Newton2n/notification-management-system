"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { DashboardLayout } from "@/components/DashboardLayout";
import { StatusBadge } from "@/components/StatusBadge";
import { ChannelIcon, formatChannelName } from "@/components/ChannelIcon";
import { api } from "@/lib/api";
import {
  User,
  DashboardStats,
  NotificationDetail,
  NotificationChannel,
} from "@/types";
import {
  Users,
  Send,
  CheckCircle,
  AlertCircle,
  Search,
  CheckSquare,
  Square,
  Minus,
  RefreshCw,
  Plus,
  ArrowRight,
  Eye,
  X,
} from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();

  // State: Stats & Users & Recent Notifications
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Search & Selection State
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedUserIds, setSelectedUserIds] = useState<number[]>([]);

  // Modal for inspecting details of a past notification
  const [activeNotification, setActiveNotification] =
    useState<NotificationDetail | null>(null);

  // Initial Load
  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [statsData, usersData] = await Promise.all([
        api.getDashboardStats(),
        api.getUsers(),
      ]);
      setStats(statsData);
      setUsers(usersData);
    } catch (err: any) {
      setError(
        err.message || "Failed to load data. Ensure FastAPI is running on port 8000."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Filtered users based on search query
  const filteredUsers = useMemo(() => {
    if (!searchQuery.trim()) return users;
    const q = searchQuery.toLowerCase().trim();
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        (u.email && u.email.toLowerCase().includes(q)) ||
        (u.phone && u.phone.includes(q))
    );
  }, [users, searchQuery]);

  // Selection toggle handlers
  const toggleSelectUser = (id: number) => {
    setSelectedUserIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const areAllFilteredSelected =
    filteredUsers.length > 0 &&
    filteredUsers.every((u) => selectedUserIds.includes(u.id));

  const isSomeFilteredSelected =
    filteredUsers.some((u) => selectedUserIds.includes(u.id)) &&
    !areAllFilteredSelected;

  const toggleSelectAll = () => {
    if (areAllFilteredSelected) {
      const filteredSet = new Set(filteredUsers.map((u) => u.id));
      setSelectedUserIds((prev) => prev.filter((id) => !filteredSet.has(id)));
    } else {
      const filteredIds = filteredUsers.map((u) => u.id);
      setSelectedUserIds((prev) =>
        Array.from(new Set([...prev, ...filteredIds]))
      );
    }
  };

  // Compose routing
  const handleCompose = () => {
    if (selectedUserIds.length > 0) {
      router.push(`/compose?selected=${selectedUserIds.join(",")}`);
    } else {
      router.push("/compose");
    }
  };

  // Inspection modal
  const openDetails = async (id: string) => {
    try {
      const details = await api.getNotificationDetails(id);
      setActiveNotification(details);
    } catch (err: any) {
      alert(`Could not load details: ${err.message}`);
    }
  };

  return (
    <DashboardLayout
      title="Dashboard"
      description="Recipient management and multi-channel simulated notification dispatch"
    >
      <div className="space-y-6">
        {/* Error notification */}
        {error && (
          <div className="p-3.5 rounded-md border border-rose-200 bg-rose-50/60 flex items-center justify-between text-xs text-rose-800">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              onClick={loadData}
              className="font-medium text-rose-700 hover:text-rose-900 underline"
            >
              Retry
            </button>
          </div>
        )}

        {/* 1. Four Compact Statistics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {/* Total Users */}
          <div className="bg-white p-4 rounded-md border border-[#303841]/10 shadow-xs">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-medium text-[#303841]/60 uppercase tracking-wider">
                Total Users
              </span>
              <Users className="w-3.5 h-3.5 text-[#303841]/40" />
            </div>
            <div className="text-xl font-semibold text-[#303841]">
              {loading ? "—" : stats?.total_users ?? users.length}
            </div>
            <span className="text-[10px] text-[#303841]/50 block mt-0.5">
              Demo recipients
            </span>
          </div>

          {/* Total Notifications */}
          <div className="bg-white p-4 rounded-md border border-[#303841]/10 shadow-xs">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-medium text-[#303841]/60 uppercase tracking-wider">
                Notifications
              </span>
              <Send className="w-3.5 h-3.5 text-[#303841]/40" />
            </div>
            <div className="text-xl font-semibold text-[#303841]">
              {loading ? "—" : stats?.total_notifications ?? 0}
            </div>
            <span className="text-[10px] text-[#303841]/50 block mt-0.5">
              Batches processed
            </span>
          </div>

          {/* Successful */}
          <div className="bg-white p-4 rounded-md border border-[#303841]/10 shadow-xs">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-medium text-[#303841]/60 uppercase tracking-wider">
                Successful
              </span>
              <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="text-xl font-semibold text-emerald-700">
              {loading ? "—" : stats?.successful_deliveries ?? 0}
            </div>
            <span className="text-[10px] text-[#303841]/50 block mt-0.5">
              Simulated deliveries
            </span>
          </div>

          {/* Failed */}
          <div className="bg-white p-4 rounded-md border border-[#303841]/10 shadow-xs">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-medium text-[#303841]/60 uppercase tracking-wider">
                Failed
              </span>
              <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
            </div>
            <div className="text-xl font-semibold text-rose-700">
              {loading ? "—" : stats?.failed_deliveries ?? 0}
            </div>
            <span className="text-[10px] text-[#303841]/50 block mt-0.5">
              Missing channel info
            </span>
          </div>
        </div>

        {/* 2. Searchable Users Table Section */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-[#303841]">
                Recipient Directory
              </h2>
              <p className="text-[11px] text-[#303841]/60 mt-0.5">
                Select target users to dispatch messages via Email, SMS, WhatsApp, or Push
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCompose}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#FF5722] hover:bg-[#E64A19] rounded transition-colors shadow-xs"
              >
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>
                  {selectedUserIds.length > 0
                    ? `Compose for Selected (${selectedUserIds.length})`
                    : "Compose Notification"}
                </span>
              </button>
            </div>
          </div>

          {/* Search toolbar & Selection Status */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-white p-2.5 rounded-md border border-[#303841]/10">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-3.5 h-3.5 text-[#303841]/40 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search users by name, email, or phone..."
                className="w-full pl-8 pr-3 py-1 text-xs text-[#303841] placeholder-[#303841]/40 bg-[#FAF7F2] border border-[#303841]/10 rounded focus:border-[#FF5722] focus:bg-white transition-colors"
              />
            </div>

            <div className="flex items-center gap-2 text-xs text-[#303841]/60 px-1">
              <span>
                {filteredUsers.length} user{filteredUsers.length === 1 ? "" : "s"}
              </span>
              {selectedUserIds.length > 0 && (
                <>
                  <span>•</span>
                  <span className="font-semibold text-[#FF5722]">
                    {selectedUserIds.length} selected
                  </span>
                  <button
                    onClick={() => setSelectedUserIds([])}
                    className="text-[#303841]/50 hover:text-[#303841] underline ml-0.5"
                  >
                    Clear
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Users Table */}
          <div className="bg-white border border-[#303841]/10 rounded-md overflow-hidden">
            {loading ? (
              <div className="py-12 text-center text-xs text-[#303841]/50">
                Loading recipient records...
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="py-12 text-center text-xs text-[#303841]/50">
                No users match your search.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#EFE8DD]/30 border-b border-[#303841]/10 text-[#303841]/70 font-medium">
                    <tr>
                      <th className="px-3.5 py-2.5 w-10 text-center">
                        <button
                          onClick={toggleSelectAll}
                          className="text-[#303841]/70 hover:text-[#303841] flex items-center justify-center p-0.5"
                          title={
                            areAllFilteredSelected
                              ? "Deselect all"
                              : "Select all users"
                          }
                        >
                          {areAllFilteredSelected ? (
                            <CheckSquare className="w-3.5 h-3.5 text-[#FF5722]" />
                          ) : isSomeFilteredSelected ? (
                            <Minus className="w-3.5 h-3.5 text-[#FF5722]" />
                          ) : (
                            <Square className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </th>
                      <th className="px-3.5 py-2.5">User Name</th>
                      <th className="px-3.5 py-2.5">Email</th>
                      <th className="px-3.5 py-2.5">Phone</th>
                      <th className="px-3.5 py-2.5">Available Channels</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#303841]/5">
                    {filteredUsers.map((user) => {
                      const isSelected = selectedUserIds.includes(user.id);
                      return (
                        <tr
                          key={user.id}
                          onClick={() => toggleSelectUser(user.id)}
                          className={`cursor-pointer transition-colors ${
                            isSelected
                              ? "bg-[#FF5722]/5 hover:bg-[#FF5722]/10"
                              : "hover:bg-[#EFE8DD]/20"
                          }`}
                        >
                          {/* Checkbox */}
                          <td
                            className="px-3.5 py-2.5 text-center"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleSelectUser(user.id);
                            }}
                          >
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleSelectUser(user.id)}
                              className="w-3.5 h-3.5 rounded border-[#303841]/20 text-[#FF5722] focus:ring-[#FF5722] cursor-pointer"
                            />
                          </td>

                          {/* Name */}
                          <td className="px-3.5 py-2.5 font-medium text-[#303841] whitespace-nowrap">
                            <span>{user.name}</span>
                            <span className="text-[10px] font-mono text-[#303841]/40 ml-1.5">
                              #{user.id}
                            </span>
                          </td>

                          {/* Email */}
                          <td className="px-3.5 py-2.5 font-mono text-[11px] whitespace-nowrap text-[#303841]/80">
                            {user.email || <span className="text-[#303841]/30">—</span>}
                          </td>

                          {/* Phone */}
                          <td className="px-3.5 py-2.5 font-mono text-[11px] whitespace-nowrap text-[#303841]/80">
                            {user.phone || <span className="text-[#303841]/30">—</span>}
                          </td>

                          {/* Available Channels */}
                          <td className="px-3.5 py-2.5 whitespace-nowrap">
                            <div className="flex items-center gap-1.5">
                              {[
                                { id: "email", has: !!user.email, label: "Email" },
                                { id: "sms", has: !!user.phone, label: "SMS" },
                                { id: "whatsapp", has: !!user.whatsapp, label: "WhatsApp" },
                                { id: "push", has: !!user.push_token, label: "Push" },
                              ].map((ch) => (
                                <span
                                  key={ch.id}
                                  title={`${ch.label}: ${ch.has ? "Configured" : "Unavailable"}`}
                                  className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium border ${
                                    ch.has
                                      ? "bg-[#EFE8DD]/70 text-[#303841] border-[#303841]/10"
                                      : "text-[#303841]/30 border-transparent opacity-40 line-through"
                                  }`}
                                >
                                  <ChannelIcon channel={ch.id} className="w-2.5 h-2.5" />
                                  <span>{ch.label}</span>
                                </span>
                              ))}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* 3. Small Recent Notifications Section */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-[#303841]">
                Recent Notifications
              </h2>
              <p className="text-[11px] text-[#303841]/60 mt-0.5">
                Previously processed batches in memory
              </p>
            </div>

            <button
              onClick={loadData}
              disabled={loading}
              className="text-xs text-[#303841]/60 hover:text-[#303841] flex items-center gap-1 transition-colors"
            >
              <RefreshCw className={`w-3 h-3 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>
          </div>

          <div className="bg-white border border-[#303841]/10 rounded-md overflow-hidden">
            {!stats?.recent_activity || stats.recent_activity.length === 0 ? (
              <div className="py-8 text-center text-xs text-[#303841]/50 space-y-2">
                <p>No notifications sent yet in this backend session.</p>
                <Link
                  href="/compose"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#FF5722] hover:underline"
                >
                  <span>Compose first notification</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#EFE8DD]/30 border-b border-[#303841]/10 text-[#303841]/70 font-medium">
                    <tr>
                      <th className="px-3.5 py-2">ID</th>
                      <th className="px-3.5 py-2">Title</th>
                      <th className="px-3.5 py-2">Channel</th>
                      <th className="px-3.5 py-2 text-center">Recipients</th>
                      <th className="px-3.5 py-2 text-center">Success / Fail</th>
                      <th className="px-3.5 py-2">Status</th>
                      <th className="px-3.5 py-2">Date</th>
                      <th className="px-3.5 py-2 text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#303841]/5">
                    {stats.recent_activity.map((item) => (
                      <tr key={item.notification_id} className="hover:bg-[#EFE8DD]/20 transition-colors">
                        <td className="px-3.5 py-2 font-mono text-[11px] text-[#303841]/70">
                          #{item.notification_id}
                        </td>
                        <td className="px-3.5 py-2 font-medium text-[#303841] max-w-xs truncate">
                          {item.title}
                        </td>
                        <td className="px-3.5 py-2 whitespace-nowrap">
                          <span className="inline-flex items-center gap-1 text-[#303841]">
                            <ChannelIcon channel={item.channel} className="w-3 h-3 text-[#303841]/60" />
                            <span>{formatChannelName(item.channel)}</span>
                          </span>
                        </td>
                        <td className="px-3.5 py-2 text-center font-medium text-[#303841]">
                          {item.total_recipients}
                        </td>
                        <td className="px-3.5 py-2 text-center whitespace-nowrap font-mono text-[11px]">
                          <span className="text-emerald-700 font-medium">{item.successful}</span>
                          <span className="text-[#303841]/30 mx-1">/</span>
                          <span className="text-rose-700 font-medium">{item.failed}</span>
                        </td>
                        <td className="px-3.5 py-2 whitespace-nowrap">
                          <StatusBadge status={item.status} />
                        </td>
                        <td className="px-3.5 py-2 text-[11px] text-[#303841]/50 whitespace-nowrap">
                          {new Date(item.created_at).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </td>
                        <td className="px-3.5 py-2 text-right whitespace-nowrap">
                          <button
                            onClick={() => openDetails(item.notification_id)}
                            className="px-2 py-0.5 text-[11px] text-[#303841]/70 hover:text-[#303841] border border-[#303841]/10 rounded hover:bg-white"
                          >
                            <Eye className="w-3 h-3 inline mr-1" />
                            <span>View</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recipient Outcomes Inspection Modal */}
      {activeNotification && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#303841]/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-md border border-[#303841]/15 shadow-md w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-100">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#303841]/10">
              <h3 className="text-xs font-semibold text-[#303841]">
                Notification Details (#{activeNotification.notification_id})
              </h3>
              <button
                onClick={() => setActiveNotification(null)}
                className="text-[#303841]/50 hover:text-[#303841] p-1 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-3 max-h-[70vh] overflow-y-auto text-xs">
              <div className="p-3 bg-[#EFE8DD]/30 border border-[#303841]/10 rounded space-y-1">
                <div className="flex justify-between">
                  <span className="text-[#303841]/60">Channel</span>
                  <span className="font-medium text-[#303841] capitalize">
                    {formatChannelName(activeNotification.channel)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#303841]/60">Status</span>
                  <StatusBadge status={activeNotification.status} />
                </div>
                <div className="pt-1 border-t border-[#303841]/10">
                  <span className="text-[#303841]/60 block mb-0.5">Title</span>
                  <p className="font-medium text-[#303841]">{activeNotification.title}</p>
                </div>
                <div className="pt-1 border-t border-[#303841]/10">
                  <span className="text-[#303841]/60 block mb-0.5">Message</span>
                  <p className="text-[#303841]/80 leading-relaxed whitespace-pre-wrap">
                    {activeNotification.message}
                  </p>
                </div>
              </div>

              {/* Individual Recipient Breakdown */}
              <div className="space-y-1.5">
                <span className="font-medium text-[#303841] block">
                  Simulated Outcomes ({activeNotification.results.length} recipients)
                </span>
                <div className="border border-[#303841]/10 rounded overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#FAF7F2] border-b border-[#303841]/10 text-[#303841]/60 font-medium">
                      <tr>
                        <th className="px-2.5 py-1.5">Recipient</th>
                        <th className="px-2.5 py-1.5">Status</th>
                        <th className="px-2.5 py-1.5">Detail</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#303841]/5">
                      {activeNotification.results.map((r) => (
                        <tr key={r.user_id}>
                          <td className="px-2.5 py-1.5 font-medium text-[#303841] whitespace-nowrap">
                            {r.user_name}
                          </td>
                          <td className="px-2.5 py-1.5 whitespace-nowrap">
                            <StatusBadge status={r.status} />
                          </td>
                          <td className="px-2.5 py-1.5 text-[#303841]/70">
                            {r.message}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="px-4 py-2.5 border-t border-[#303841]/10 bg-[#FAF7F2] flex justify-end">
              <button
                onClick={() => setActiveNotification(null)}
                className="px-3 py-1 text-xs font-medium text-[#303841] bg-white border border-[#303841]/15 hover:bg-[#EFE8DD] rounded transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
