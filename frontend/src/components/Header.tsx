"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Plus } from "lucide-react";

interface HeaderProps {
  title: string;
  description?: string;
  onOpenMobile?: () => void;
}

export function Header({ title, description, onOpenMobile }: HeaderProps) {
  const pathname = usePathname();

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
