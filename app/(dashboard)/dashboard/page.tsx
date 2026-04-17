"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckSquare, Clock, Download, Flame } from "lucide-react";
import { IncidentDetailDialog, type IncidentDetail } from "@/components/incidents/incident-detail-dialog";
import { TaskDetailDialog, type TaskDetail } from "@/components/tasks/task-detail-dialog";

const openIncidents: IncidentDetail[] = [
  { id: "INC-001", title: "Chemical Spill in Zone B", location: "Zone B", severity: "high", status: "open", reportedBy: "James Okafor", createdAt: "Apr 17, 2026 08:14", description: "A chemical container was knocked over in Zone B during a routine equipment move, resulting in a moderate spill on the floor. Area has been cordoned off. Hazmat team notified." },
  { id: "INC-003", title: "Near-miss at loading bay", location: "Loading Bay 2", severity: "critical", status: "open", reportedBy: "Carlos Mendes", createdAt: "Apr 16, 2026 17:55", description: "A forklift came within 1 metre of a pedestrian worker in Loading Bay 2. No injury occurred. Pedestrian walkway markings were obscured. Immediate review of bay traffic flow required." },
  { id: "INC-002", title: "Faulty harness reported", location: "Scaffold Level 3", severity: "medium", status: "investigating", reportedBy: "Priya Nair", createdAt: "Apr 17, 2026 06:30", description: "Worker noticed a frayed strap on a safety harness prior to use. Harness removed from service. Inspection of remaining harnesses on Level 3 is underway." },
];

const ongoingTasks: TaskDetail[] = [
  { id: "TSK-001", title: "Inspect Zone B drainage after spill", assignedTo: "James Okafor", assignedBy: "Kristofer", status: "in_progress", dueDate: "Apr 18, 2026", relatedIncident: "INC-001" },
  { id: "TSK-002", title: "Replace faulty harness — Scaffold L3", assignedTo: "Priya Nair", assignedBy: "Kristofer", status: "pending", dueDate: "Apr 17, 2026", relatedIncident: "INC-002" },
  { id: "TSK-003", title: "Loading bay safety briefing", assignedTo: "Carlos Mendes", assignedBy: "Reggie", status: "pending", dueDate: "Apr 18, 2026", relatedIncident: "INC-003" },
];

const severityConfig: Record<string, { badge: string; dot: string; since: string }> = {
  low:      { badge: "bg-gray-100 text-gray-600 border-transparent",   dot: "bg-gray-400",   since: "3h ago" },
  medium:   { badge: "bg-amber-100 text-amber-700 border-transparent", dot: "bg-amber-400",  since: "4h ago" },
  high:     { badge: "bg-red-100 text-red-600 border-transparent",     dot: "bg-red-400",    since: "2h ago" },
  critical: { badge: "bg-red-200 text-red-700 border-transparent",     dot: "bg-red-600",    since: "Yesterday" },
};

const taskStatusConfig: Record<string, { badge: string; label: string }> = {
  pending:     { badge: "bg-gray-100 text-gray-600 border-transparent",   label: "Pending" },
  in_progress: { badge: "bg-amber-100 text-amber-700 border-transparent", label: "In Progress" },
};

const periodStats = {
  daily:   { incidents: 3,  resolved: 2,  open: 1, critical: 0 },
  weekly:  { incidents: 12, resolved: 8,  open: 4, critical: 1 },
  monthly: { incidents: 47, resolved: 39, open: 8, critical: 3 },
};

const summaries = {
  daily:   "3 incidents logged today. 2 resolved within working hours. 1 open investigation in Zone B related to a chemical spill. No critical incidents today.",
  weekly:  "12 incidents this week — down 18% from last week. 1 critical near-miss at the loading bay is under active investigation. Scaffold safety compliance improved following harness inspection.",
  monthly: "47 incidents in April. 3 critical events recorded. Primary hotspot: Loading Bay 2 (6 incidents). Recommend targeted safety briefing for loading bay staff and harness audit for scaffold teams.",
};

const recentReports = [
  { name: "Daily Report — Apr 17",  period: "daily",   generatedAt: "Apr 17, 2026 17:00" },
  { name: "Weekly Report — W16",    period: "weekly",  generatedAt: "Apr 14, 2026 17:00" },
  { name: "Monthly Report — March", period: "monthly", generatedAt: "Apr 1, 2026 08:00" },
];

function PeriodTab({ period }: { period: "daily" | "weekly" | "monthly" }) {
  const stats = periodStats[period];
  const summary = summaries[period];
  return (
    <div className="space-y-6 pt-4">
      {/* Mobile: 3 compact stacked rows */}
      <div className="flex flex-col gap-2 md:hidden">
        {[
          { label: "Total Incidents", value: stats.incidents, color: "text-gray-900",    bg: "bg-white" },
          { label: "Resolved",        value: stats.resolved,  color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Open",            value: stats.open,      color: "text-red-500",     bg: "bg-red-50" },
        ].map(({ label, value, color, bg }) => (
          <div key={label} className={`flex items-center justify-between rounded-xl border border-gray-200 ${bg} px-4 py-3`}>
            <span className="text-sm font-medium text-gray-600">{label}</span>
            <span className={`text-xl font-bold ${color}`}>{value}</span>
          </div>
        ))}
      </div>

      {/* Desktop: 4-column grid */}
      <div className="hidden md:grid md:grid-cols-4 gap-4">
        {[
          { label: "Total Incidents", value: stats.incidents, color: "text-gray-900" },
          { label: "Resolved",        value: stats.resolved,  color: "text-emerald-600" },
          { label: "Open",            value: stats.open,      color: "text-red-500" },
          { label: "Critical",        value: stats.critical,  color: "text-red-600" },
        ].map(({ label, value, color }) => (
          <Card key={label} className="bg-white border-gray-200 shadow-sm">
            <CardHeader className="pb-1">
              <CardTitle className="text-xs text-gray-500 font-medium">{label}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className={`text-3xl font-bold ${color}`}>{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Summary</h3>
        <p className="text-gray-500 text-sm leading-relaxed">{summary}</p>
      </div>
      <div className="flex justify-end">
        <Button className="bg-emerald-500 hover:bg-emerald-600 text-white gap-2">
          <Download className="h-4 w-4" />
          <span className="hidden sm:inline">Download {period.charAt(0).toUpperCase() + period.slice(1)} Report (.xlsx)</span>
        </Button>
      </div>
    </div>
  );
}

export default function ReportsPage() {
  const [selectedIncident, setSelectedIncident] = useState<IncidentDetail | null>(null);
  const [selectedTask, setSelectedTask]         = useState<TaskDetail | null>(null);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Live overview of ongoing incidents and tasks</p>
      </div>

      {/* Open Incidents */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-red-500" />
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-widest">Open Incidents</h2>
          <span className="ml-auto text-xs text-gray-400">{openIncidents.length} unresolved</span>
        </div>

        {/* Severity summary cards — 4 across */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: "Critical", color: "text-red-700",    bg: "bg-red-100",    border: "border-red-200",    count: openIncidents.filter(i => i.severity === "critical").length },
            { label: "High",     color: "text-red-500",    bg: "bg-red-50",     border: "border-red-100",    count: openIncidents.filter(i => i.severity === "high").length },
            { label: "Medium",   color: "text-amber-600",  bg: "bg-amber-50",   border: "border-amber-100",  count: openIncidents.filter(i => i.severity === "medium").length },
            { label: "Low",      color: "text-gray-600",   bg: "bg-gray-50",    border: "border-gray-200",   count: openIncidents.filter(i => i.severity === "low").length },
          ].map(({ label, color, bg, border, count }) => (
            <div key={label} className={`rounded-xl border ${border} ${bg} p-3 text-center`}>
              <p className={`text-2xl font-bold ${color}`}>{count}</p>
              <p className="text-xs text-gray-500 mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Individual incident cards — desktop only */}
        <div className="hidden md:grid md:grid-cols-3 gap-3">
          {openIncidents.map((inc) => {
            const cfg = severityConfig[inc.severity];
            return (
              <div
                key={inc.id}
                onClick={() => setSelectedIncident(inc)}
                className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 space-y-3 cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-gray-900 leading-snug">{inc.title}</p>
                  <span className={`mt-0.5 h-2.5 w-2.5 rounded-full flex-shrink-0 ${cfg.dot}`} />
                </div>
                <p className="text-xs text-gray-400">{inc.location}</p>
                <div className="flex items-center justify-between">
                  <Badge className={`text-xs rounded-full px-2.5 py-0.5 ${cfg.badge}`}>
                    {inc.severity.charAt(0).toUpperCase() + inc.severity.slice(1)}
                  </Badge>
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Clock className="h-3 w-3" />{cfg.since}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Ongoing Tasks */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <CheckSquare className="h-4 w-4 text-amber-500" />
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-widest">Ongoing Tasks</h2>
          <span className="ml-auto text-xs text-gray-400">{ongoingTasks.length} in progress</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {ongoingTasks.map((task) => {
            const cfg = taskStatusConfig[task.status];
            return (
              <div
                key={task.id}
                onClick={() => setSelectedTask(task)}
                className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 space-y-3 cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <p className="text-sm font-semibold text-gray-900 leading-snug">{task.title}</p>
                <p className="text-xs text-gray-400">
                  Assigned to: <span className="text-gray-600 font-medium">{task.assignedTo}</span>
                </p>
                <div className="flex items-center justify-between">
                  <Badge className={`text-xs rounded-full px-2.5 py-0.5 ${cfg.badge}`}>
                    {cfg.label}
                  </Badge>
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Flame className="h-3 w-3 text-orange-400" />Due {task.dueDate}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reports */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-t border-gray-100 pt-6">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-widest">Reports</h2>
        </div>
        <Tabs defaultValue="daily">
          <TabsList className="bg-gray-100 border border-gray-200">
            <TabsTrigger value="daily"   className="data-[state=active]:bg-white data-[state=active]:text-emerald-600 data-[state=active]:shadow-sm">Daily</TabsTrigger>
            <TabsTrigger value="weekly"  className="data-[state=active]:bg-white data-[state=active]:text-emerald-600 data-[state=active]:shadow-sm">Weekly</TabsTrigger>
            <TabsTrigger value="monthly" className="data-[state=active]:bg-white data-[state=active]:text-emerald-600 data-[state=active]:shadow-sm">Monthly</TabsTrigger>
          </TabsList>
          <TabsContent value="daily"><PeriodTab period="daily" /></TabsContent>
          <TabsContent value="weekly"><PeriodTab period="weekly" /></TabsContent>
          <TabsContent value="monthly"><PeriodTab period="monthly" /></TabsContent>
        </Tabs>

        <div>
          <h2 className="text-xs font-medium text-gray-400 mb-3 uppercase tracking-widest">Previously Generated</h2>
          <div className="rounded-lg border border-gray-200 overflow-hidden shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-400 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3 text-left">Report</th>
                  <th className="px-4 py-3 text-left">Period</th>
                  <th className="px-4 py-3 text-left">Generated</th>
                  <th className="px-4 py-3 text-left"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentReports.map((r) => (
                  <tr key={r.name} className="bg-white hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-gray-900">{r.name}</td>
                    <td className="px-4 py-3 capitalize text-gray-500">{r.period}</td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{r.generatedAt}</td>
                    <td className="px-4 py-3 text-right">
                      <Button variant="ghost" size="sm" className="text-emerald-600 hover:text-emerald-700 gap-1">
                        <Download className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Download</span>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Detail dialogs */}
      {selectedIncident && (
        <IncidentDetailDialog incident={selectedIncident} open={true} onOpenChange={(o: boolean) => { if (!o) setSelectedIncident(null); }}>
          <span />
        </IncidentDetailDialog>
      )}
      {selectedTask && (
        <TaskDetailDialog task={selectedTask} open={true} onOpenChange={(o: boolean) => { if (!o) setSelectedTask(null); }}>
          <span />
        </TaskDetailDialog>
      )}
    </div>
  );
}
