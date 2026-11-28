import React from "react";
import { NotificationDetail } from "@/types";
import { StatusBadge } from "./StatusBadge";
import { formatChannelName } from "./ChannelIcon";

interface DeliveryResultTableProps {
  result: NotificationDetail;
}

export function DeliveryResultTable({ result }: DeliveryResultTableProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg overflow-hidden space-y-4 p-4 sm:p-5">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 sm:pb-4 border-b border-slate-100 gap-2">
        <div className="min-w-0">
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wider block">
            Dispatch Receipt
          </span>
          <h3 className="text-sm sm:text-base font-semibold text-slate-900 truncate mt-0.5">
            Batch #{result.notification_id} — {result.title}
          </h3>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-mono text-slate-500">
            {formatChannelName(result.channel)}
          </span>
          <StatusBadge status={result.status} />
        </div>
      </div>

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
        <div className="p-2.5 sm:p-3 border border-slate-200 rounded-md bg-slate-50/50">
          <span className="text-[10px] sm:text-xs text-slate-500 font-medium block truncate">
            Total Recipients
          </span>
          <span className="text-base sm:text-lg font-semibold text-slate-900 mt-0.5 block">
            {result.total_recipients}
          </span>
        </div>
        <div className="p-2.5 sm:p-3 border border-slate-200 rounded-md bg-slate-50/50">
          <span className="text-[10px] sm:text-xs text-slate-500 font-medium block truncate">
            Delivered
          </span>
          <span className="text-base sm:text-lg font-semibold text-emerald-700 mt-0.5 block">
            {result.successful}
          </span>
        </div>
        <div className="p-2.5 sm:p-3 border border-slate-200 rounded-md bg-slate-50/50">
          <span className="text-[10px] sm:text-xs text-slate-500 font-medium block truncate">
            Failed
          </span>
          <span className="text-base sm:text-lg font-semibold text-rose-700 mt-0.5 block">
            {result.failed}
          </span>
        </div>
      </div>

      {/* Individual Recipient Outcome Table with Horizontal Scroll */}
      <div className="space-y-2 pt-1">
        <span className="text-xs font-medium text-slate-700 uppercase tracking-wider block">
          Individual Recipient Breakdown
        </span>

        <div className="border border-slate-200 rounded-md overflow-hidden">
          <div className="overflow-x-auto w-full">
            <table className="w-full text-left text-xs min-w-[480px]">
              <thead className="bg-slate-50/80 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-medium">
                <tr>
                  <th className="px-3.5 py-2">User</th>
                  <th className="px-3.5 py-2">Status</th>
                  <th className="px-3.5 py-2">Execution Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {result.results.map((item) => (
                  <tr key={item.user_id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-3.5 py-2 font-medium text-slate-900 whitespace-nowrap">
                      {item.user_name}
                      <span className="text-slate-400 text-[11px] font-mono ml-1.5">
                        (#{item.user_id})
                      </span>
                    </td>
                    <td className="px-3.5 py-2 whitespace-nowrap">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-3.5 py-2 text-slate-600 font-normal break-words">
                      {item.message}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DeliveryResultTable;
