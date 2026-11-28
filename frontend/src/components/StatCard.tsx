import React from "react";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  subtext?: string;
  trend?: {
    value: string;
    positive?: boolean;
  };
}

export function StatCard({ label, value, icon: Icon, subtext, trend }: StatCardProps) {
  return (
    <div className="bg-white p-5 rounded-lg border border-slate-200 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
          {label}
        </span>
        <div className="w-8 h-8 rounded border border-slate-200 bg-slate-50/50 flex items-center justify-center text-slate-600">
          <Icon className="w-4 h-4" strokeWidth={1.75} />
        </div>
      </div>

      <div className="flex items-baseline justify-between">
        <div className="text-2xl font-semibold text-slate-900 tracking-tight">
          {value}
        </div>
        {trend && (
          <span
            className={`text-xs font-medium ${
              trend.positive ? "text-emerald-700" : "text-rose-700"
            }`}
          >
            {trend.value}
          </span>
        )}
      </div>

      {subtext && (
        <p className="text-xs text-slate-500 mt-1 leading-normal font-normal">
          {subtext}
        </p>
      )}
    </div>
  );
}
