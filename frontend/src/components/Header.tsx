"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { api } from "@/lib/api";
import { Menu, RefreshCw, Send, Plus } from "lucide-react";

interface HeaderProps {
  title: string;
  description?: string;
  onOpenMobile?: () => void;
}

export function Header({ title, description, onOpenMobile }: HeaderProps) {
  const pathname = usePathname();
  const [isOnline, setIsOnline] = useState<boolean | null>(null);
  const [checking, setChecking] = useState<boolean>(false);

  const checkStatus = async () => {
    setChecking(true);
    try {
      await api.checkHealth();
      setIsOnline(true);
    } catch {
      setIsOnline(false);
    } finally {
      setChecking(false);
    }
  };

  useEffect(() => {
    checkStatus();
    const interval = setInterval(checkStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-14 bg-white border-b border-[#303841]/10 px-6 flex items-center justify-between sticky top-0 z-20">
      <div className="flex items-center gap-3">
        {onOpenMobile && (
          <button
            onClick={onOpenMobile}
            className="md:hidden text-[#303841]/70 hover:text-[#303841] p-1 -ml-1 rounded"
            title="Open navigation"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        <div>
          <h1 className="text-sm font-semibold text-[#303841] leading-none">
            {title}
          </h1>
          {description && (
            <p className="text-[11px] text-[#303841]/60 mt-0.5">{description}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Backend Connectivity Status Badge */}
        <div
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-medium border ${
            isOnline === true
              ? "bg-[#EFE8DD]/50 text-[#303841] border-[#303841]/15"
              : isOnline === false
              ? "bg-rose-50 text-rose-700 border-rose-200"
              : "bg-slate-50 text-slate-500 border-slate-200"
          }`}
          title="FastAPI server status at http://127.0.0.1:8000"
        >
          {isOnline === true ? (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>FastAPI Connected</span>
            </>
          ) : isOnline === false ? (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
              <span>API Offline</span>
              <button
                onClick={checkStatus}
                className="hover:text-rose-900 transition-colors ml-0.5"
                title="Retry connecting"
              >
                <RefreshCw
                  className={`w-2.5 h-2.5 ${checking ? "animate-spin" : ""}`}
                />
              </button>
            </>
          ) : (
            <span>Connecting...</span>
          )}
        </div>

        {/* Quick Compose Action button if on Dashboard */}
        {pathname !== "/compose" && (
          <Link
            href="/compose"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#FF5722] hover:bg-[#E64A19] rounded transition-colors shadow-xs"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Compose</span>
          </Link>
        )}
      </div>
    </header>
  );
}

export default Header;
