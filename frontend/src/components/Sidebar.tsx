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
    <aside className="w-56 bg-[#EFE8DD]/40 border-r border-[#303841]/10 flex flex-col h-full min-h-screen shrink-0 select-none">
      {/* Brand */}
      <div className="h-14 px-5 border-b border-[#303841]/10 flex items-center justify-between">
        <Link
          href="/"
          onClick={onCloseMobile}
          className="flex items-center gap-2 text-[#303841] hover:opacity-90 transition-opacity"
        >
          <div className="w-6 h-6 rounded bg-[#FF5722] flex items-center justify-center text-white">
            <Bell className="w-3.5 h-3.5 stroke-[2.5]" />
          </div>
          <span className="font-semibold text-sm tracking-tight text-[#303841]">
            Notify Admin
          </span>
        </Link>

        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            className="md:hidden text-[#303841]/60 hover:text-[#303841] p-1"
            title="Close menu"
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
              className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-xs transition-colors ${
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
      <div className="p-3 border-t border-[#303841]/10 space-y-2 text-xs">
        <div className="p-2.5 rounded border border-[#303841]/10 bg-white/60">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-[#303841]">
              Backend Engine
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
          </div>
          <p className="text-[10px] text-[#303841]/60 mt-0.5">
            Python OOP Polymorphism
          </p>
        </div>

        <div className="text-[11px] text-[#303841]/50 px-2 py-1">
          Simulated Notification System
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
