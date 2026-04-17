"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { LogIncidentDialog } from "@/components/incidents/log-incident-dialog";
import { IncidentDetailDialog, type IncidentDetail } from "@/components/incidents/incident-detail-dialog";

const severityOrder: Record<string, number> = { critical: 0, high: 1, medium: 2, low: 3 };

const incidents: IncidentDetail[] = [
  { id: "INC-001", title: "Chemical Spill in Zone B", location: "Zone B", severity: "high", status: "open", reportedBy: "James Okafor", createdAt: "Apr 17, 2026 08:14", description: "A chemical container was knocked over in Zone B during a routine equipment move, resulting in a moderate spill on the floor. Area has been cordoned off. Hazmat team notified." },
  { id: "INC-002", title: "Faulty harness reported", location: "Scaffold Level 3", severity: "medium", status: "investigating", reportedBy: "Priya Nair", createdAt: "Apr 17, 2026 06:30", description: "Worker noticed a frayed strap on a safety harness prior to use. Harness removed from service. Inspection of remaining harnesses on Level 3 is underway." },
  { id: "INC-003", title: "Near-miss at loading bay", location: "Loading Bay 2", severity: "critical", status: "open", reportedBy: "Carlos Mendes", createdAt: "Apr 16, 2026 17:55", description: "A forklift came within 1 metre of a pedestrian worker in Loading Bay 2. No injury occurred. Pedestrian walkway markings were obscured. Immediate review of bay traffic flow required." },
  { id: "INC-004", title: "Blocked emergency exit", location: "Block C Stairwell", severity: "high", status: "resolved", reportedBy: "Sarah Lin", createdAt: "Apr 16, 2026 14:00", description: "Emergency exit on the Block C stairwell was blocked by stacked materials. Obstruction has been cleared and area signage updated." },
  { id: "INC-005", title: "Minor laceration — hand tool", location: "Workshop A", severity: "low", status: "resolved", reportedBy: "Tom Walsh", createdAt: "Apr 15, 2026 10:22", description: "Worker sustained a minor cut on their left hand while using a utility knife without gloves. First aid administered on site. PPE reminder issued to team." },
].sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);

const severityColors: Record<string, string> = {
  low:      "bg-gray-100 text-gray-600 border-transparent",
  medium:   "bg-amber-100 text-amber-700 border-transparent",
  high:     "bg-red-100 text-red-600 border-transparent",
  critical: "bg-red-200 text-red-700 border-transparent",
};

const statusColors: Record<string, string> = {
  open:          "bg-red-100 text-red-600 border-transparent",
  investigating: "bg-amber-100 text-amber-700 border-transparent",
  resolved:      "bg-emerald-100 text-emerald-700 border-transparent",
};

export default function IncidentsPage() {
  const [selected, setSelected] = useState<IncidentDetail | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">Incidents</h1>
          <p className="text-gray-500 text-sm mt-1">{incidents.length} total incidents logged</p>
        </div>
        <LogIncidentDialog />
      </div>

      {/* Mobile: cards */}
      <div className="flex flex-col gap-3 md:hidden">
        {incidents.map((inc) => (
          <IncidentDetailDialog key={inc.id} incident={inc}>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 space-y-3">
              <p className="font-semibold text-gray-900 text-sm leading-snug">
                <span className="font-bold">Title:</span> {inc.title}
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-gray-900">Severity:</span>
                  <Badge className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${severityColors[inc.severity]}`}>
                    {inc.severity.charAt(0).toUpperCase() + inc.severity.slice(1)}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-gray-900">Status:</span>
                  <Badge className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusColors[inc.status]}`}>
                    {inc.status.charAt(0).toUpperCase() + inc.status.slice(1)}
                  </Badge>
                </div>
              </div>
              <p className="text-sm text-gray-900">
                <span className="font-bold">Location:</span> {inc.location}
              </p>
              <div className="flex items-center justify-between pt-1 border-t border-gray-100">
                <span className="text-xs text-gray-400">Reported by: {inc.reportedBy}</span>
                <span className="text-xs text-gray-400">{inc.createdAt}</span>
              </div>
            </div>
          </IncidentDetailDialog>
        ))}
      </div>

      {/* Desktop: table */}
      <div className="hidden md:block rounded-lg border border-gray-200 overflow-hidden shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-400 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Location</th>
              <th className="px-4 py-3 text-left">Severity</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Reported By</th>
              <th className="px-4 py-3 text-left">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {incidents.map((inc) => (
              <tr key={inc.id} onClick={() => setSelected(inc)} className="bg-white hover:bg-gray-50 transition-colors cursor-pointer">
                <td className="px-4 py-3 font-medium text-gray-900">{inc.title}</td>
                <td className="px-4 py-3 text-gray-500">{inc.location}</td>
                <td className="px-4 py-3">
                  <Badge className={`text-xs ${severityColors[inc.severity]}`}>{inc.severity}</Badge>
                </td>
                <td className="px-4 py-3">
                  <Badge className={`text-xs ${statusColors[inc.status]}`}>{inc.status}</Badge>
                </td>
                <td className="px-4 py-3 text-gray-500">{inc.reportedBy}</td>
                <td className="px-4 py-3 text-gray-400 text-xs">{inc.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Desktop detail dialog — rendered outside the table */}
      {selected && (
        <IncidentDetailDialog incident={selected} open={true} onOpenChange={(o: boolean) => { if (!o) setSelected(null); }}>
          <span />
        </IncidentDetailDialog>
      )}
    </div>
  );
}
