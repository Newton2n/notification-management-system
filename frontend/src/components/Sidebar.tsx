"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Send, Bell, X } from "lucide-react";

interface SidebarProps {
  onCloseMobile?: () => void;
}

export function Sidebar({ onCloseMobile }: SidebarProps) {
  const pathname = usePathname();

  const navigation = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Compose Notification", href: "/compose", icon: Send },
  ];

  return (
    <aside className="w-full md:w-56 bg-[#EFE8DD]/40 border-r border-[#303841]/10 flex flex-col h-full min-h-screen shrink-0 select-none">
      {/* Brand & Mobile Close Button */}
      <div className="h-14 px-4 sm:px-5 border-b border-[#303841]/10 flex items-center justify-between">
        <Link
          href="/"
          onClick={onCloseMobile}
          className="flex items-center gap-2 text-[#303841] hover:opacity-90 transition-opacity"
        >
          <div className="w-6 h-6 rounded bg-[#FF5722] flex items-center justify-center text-white shrink-0">
            <Bell className="w-3.5 h-3.5 stroke-[2.5]" />
          </div>
          <span className="font-semibold text-sm tracking-tight text-[#303841] whitespace-nowrap">
            Notify Admin
          </span>
        </Link>

        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="md:hidden text-[#303841]/60 hover:text-[#303841] hover:bg-[#EFE8DD] min-w-[40px] min-h-[40px] flex items-center justify-center -mr-1 rounded-md transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Navigation Links - Exactly 2 Pages */}
      <div className="flex-1 py-4 px-3 space-y-1">
        <div className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-wider text-[#303841]/50">
          Main
        </div>

        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={onCloseMobile}
              className={`flex items-center gap-2.5 px-3 py-2.5 min-h-[42px] rounded-md text-xs transition-colors ${
                isActive
                  ? "bg-[#303841] text-white font-medium"
                  : "text-[#303841]/80 hover:text-[#303841] hover:bg-[#EFE8DD] font-normal"
              }`}
            >
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  isActive ? "text-[#FF5722]" : "text-[#303841]/60"
                }`}
                strokeWidth={2}
              />
              <span className="truncate">{item.name}</span>
            </Link>
          );
        })}
      </div>

      {/* Sidebar Footer */}
      <div className="p-3 border-t border-[#303841]/10 text-xs">
        <div className="text-[11px] text-[#303841]/50 px-2 py-1">
          Simulated Notification System
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
