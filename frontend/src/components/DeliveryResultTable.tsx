import React from "react";
import { NotificationDetail } from "@/types";
import { StatusBadge } from "./StatusBadge";
import { formatChannelName } from "./ChannelIcon";

interface DeliveryResultTableProps {
  result: NotificationDetail;
}

export function DeliveryResultTable({ result }: DeliveryResultTableProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg overflow-hidden space-y-4 p-5">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-2">
        <div>
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
            Dispatch Receipt
          </span>
          <h3 className="text-base font-semibold text-slate-900">
            Batch #{result.notification_id} — {result.title}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-500">
            {formatChannelName(result.channel)}
          </span>
          <StatusBadge status={result.status} />
        </div>
      </div>

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="p-3 border border-slate-200 rounded-md bg-slate-50/50">
          <span className="text-xs text-slate-500 font-medium block">
            Total Recipients
          </span>
          <span className="text-lg font-semibold text-slate-900 mt-0.5 block">
            {result.total_recipients}
          </span>
        </div>
        <div className="p-3 border border-slate-200 rounded-md bg-slate-50/50">
          <span className="text-xs text-slate-500 font-medium block">
            Delivered
          </span>
          <span className="text-lg font-semibold text-emerald-700 mt-0.5 block">
            {result.successful}
          </span>
        </div>
        <div className="p-3 border border-slate-200 rounded-md bg-slate-50/50">
          <span className="text-xs text-slate-500 font-medium block">
            Failed
          </span>
          <span className="text-lg font-semibold text-rose-700 mt-0.5 block">
            {result.failed}
          </span>
        </div>
      </div>

      {/* Individual Recipient Outcome Table */}
      <div className="space-y-2 pt-2">
        <span className="text-xs font-medium text-slate-700 uppercase tracking-wider block">
          Individual Recipient Breakdown
        </span>

        <div className="border border-slate-200 rounded-md overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-medium">
              <tr>
                <th className="px-4 py-2.5">User</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5">Execution Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {result.results.map((item) => (
                <tr key={item.user_id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-2.5 font-medium text-slate-900 whitespace-nowrap">
                    {item.user_name}
                    <span className="text-slate-400 text-[11px] font-mono ml-1.5">
                      (#{item.user_id})
                    </span>
                  </td>
                  <td className="px-4 py-2.5 whitespace-nowrap">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-4 py-2.5 text-slate-600 font-normal">
                    {item.message}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
