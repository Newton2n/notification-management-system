"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Plus } from "lucide-react";

interface HeaderProps {
  title: string;
  description?: string;
  onOpenMobile?: () => void;
  isMobileOpen?: boolean;
}

export function Header({
  title,
  description,
  onOpenMobile,
  isMobileOpen = false,
}: HeaderProps) {
  const pathname = usePathname();

  return (
    <header className="h-14 bg-white border-b border-[#303841]/10 px-3.5 sm:px-6 flex items-center justify-between sticky top-0 z-20">
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        {onOpenMobile && (
          <button
            onClick={onOpenMobile}
            aria-label="Open navigation menu"
            aria-expanded={isMobileOpen}
            className="md:hidden text-[#303841]/70 hover:text-[#303841] hover:bg-[#EFE8DD]/50 min-w-[40px] min-h-[40px] flex items-center justify-center -ml-1.5 rounded-md transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        <div className="min-w-0">
          <h1 className="text-xs sm:text-sm font-semibold text-[#303841] leading-tight truncate">
            {title}
          </h1>
          {description && (
            <p className="text-[10px] sm:text-[11px] text-[#303841]/60 mt-0.5 truncate hidden xs:block">
              {description}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0 ml-2">
        {/* Quick Compose Action button if on Dashboard */}
        {pathname !== "/compose" && (
          <Link
            href="/compose"
            className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 min-h-[36px] text-xs font-medium text-white bg-[#FF5722] hover:bg-[#E64A19] active:bg-[#D84315] rounded-md transition-colors shadow-xs"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span className="hidden xxs:inline">Compose</span>
          </Link>
        )}
      </div>
    </header>
  );
}

export default Header;
