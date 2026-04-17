import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, CheckSquare, Clock, TrendingDown } from "lucide-react";

const stats = [
  { label: "Open Incidents", value: "12", icon: AlertTriangle, color: "text-red-500" },
  { label: "Resolved This Week", value: "8", icon: TrendingDown, color: "text-emerald-500" },
  { label: "Pending Tasks", value: "5", icon: Clock, color: "text-amber-500" },
  { label: "Completed Tasks", value: "23", icon: CheckSquare, color: "text-blue-500" },
];

const recentIncidents = [
  { id: "INC-001", title: "Chemical spill in Zone B", severity: "high", status: "open", time: "2h ago" },
  { id: "INC-002", title: "Faulty harness reported", severity: "medium", status: "investigating", time: "4h ago" },
  { id: "INC-003", title: "Near-miss at loading bay", severity: "critical", status: "open", time: "Yesterday" },
  { id: "INC-004", title: "Blocked emergency exit", severity: "high", status: "resolved", time: "Yesterday" },
];

const severityColors: Record<string, string> = {
  low: "bg-gray-100 text-gray-600",
  medium: "bg-amber-100 text-amber-700",
  high: "bg-red-100 text-red-600",
  critical: "bg-red-200 text-red-700 font-semibold",
};

const statusColors: Record<string, string> = {
  open: "bg-red-100 text-red-600",
  investigating: "bg-amber-100 text-amber-700",
  resolved: "bg-emerald-100 text-emerald-700",
};

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Safety overview — today</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <Card key={label} className="bg-white border-gray-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">{label}</CardTitle>
              <Icon className={`h-4 w-4 ${color}`} />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div>
        <h2 className="text-xs font-medium text-gray-400 mb-3 uppercase tracking-widest">Recent Incidents</h2>
        <div className="rounded-lg border border-gray-200 overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-400 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3 text-left">Title</th>
                <th className="px-4 py-3 text-left">Severity</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentIncidents.map((inc) => (
                <tr key={inc.id} className="bg-white hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-gray-900">{inc.title}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded text-xs ${severityColors[inc.severity]}`}>
                      {inc.severity}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded text-xs ${statusColors[inc.status]}`}>
                      {inc.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-400 text-xs">{inc.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
