export type Severity = "low" | "medium" | "high" | "critical";
export type IncidentStatus = "open" | "investigating" | "resolved";
export type TaskStatus = "pending" | "in_progress" | "completed";
export type ReportPeriod = "daily" | "weekly" | "monthly";

export interface Incident {
  id: string;
  title: string;
  description: string;
  location: string;
  severity: Severity;
  status: IncidentStatus;
  reportedBy: string;
  createdAt: Date;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assignedTo: string;
  status: TaskStatus;
  dueDate: Date;
  relatedIncidentId?: string;
  createdAt: Date;
}

export interface Report {
  id: string;
  period: ReportPeriod;
  summary: string;
  incidentCount: number;
  resolvedCount: number;
  openCount: number;
  createdAt: Date;
}
