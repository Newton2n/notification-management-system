import React from "react";
import { Check, AlertCircle, Clock, AlertTriangle } from "lucide-react";

export type StatusType = "delivered" | "failed" | "pending" | "partial" | string;

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
  showIcon?: boolean;
}

export function StatusBadge({
  status,
  className = "",
  showIcon = true,
}: StatusBadgeProps) {
  const normalized = status.toLowerCase();

  switch (normalized) {
    case "delivered":
      return (
        <span
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-emerald-50 text-emerald-800 border border-emerald-200/80 ${className}`}
        >
          {showIcon && <Check className="w-3 h-3 stroke-[2.5]" />}
          <span>Delivered</span>
        </span>
      );

    case "failed":
      return (
        <span
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-rose-50 text-rose-800 border border-rose-200/80 ${className}`}
        >
          {showIcon && <AlertCircle className="w-3 h-3 stroke-[2.5]" />}
          <span>Failed</span>
        </span>
      );

    case "partial":
      return (
        <span
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-amber-50 text-amber-800 border border-amber-200/80 ${className}`}
        >
          {showIcon && <AlertTriangle className="w-3 h-3 stroke-[2.5]" />}
          <span>Partial</span>
        </span>
      );

    case "pending":
    default:
      return (
        <span
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-[#EFE8DD]/70 text-[#303841] border border-[#303841]/15 ${className}`}
        >
          {showIcon && <Clock className="w-3 h-3 stroke-[2]" />}
          <span className="capitalize">{status}</span>
        </span>
      );
  }
}
