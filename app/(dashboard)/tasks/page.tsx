"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TaskDetailDialog, type TaskDetail } from "@/components/tasks/task-detail-dialog";
import { Toast } from "@/components/ui/toast";

const tasks: TaskDetail[] = [
  { id: "TSK-001", title: "Inspect Zone B drainage after spill", assignedTo: "James Okafor", assignedBy: "Kristofer", status: "in_progress", dueDate: "Apr 18, 2026", relatedIncident: "INC-001" },
  { id: "TSK-002", title: "Replace faulty harness — Scaffold L3", assignedTo: "Priya Nair", assignedBy: "Kristofer", status: "pending", dueDate: "Apr 17, 2026", relatedIncident: "INC-002" },
  { id: "TSK-003", title: "Loading bay safety briefing", assignedTo: "Carlos Mendes", assignedBy: "Reggie", status: "pending", dueDate: "Apr 18, 2026", relatedIncident: "INC-003" },
  { id: "TSK-004", title: "Monthly fire extinguisher check", assignedTo: "Sarah Lin", assignedBy: "Reggie", status: "completed", dueDate: "Apr 15, 2026", relatedIncident: null },
  { id: "TSK-005", title: "Update emergency exit signage — Block C", assignedTo: "Tom Walsh", assignedBy: "Kristofer", status: "completed", dueDate: "Apr 16, 2026", relatedIncident: "INC-004" },
];

const statusColors: Record<string, string> = {
  pending:     "bg-gray-100 text-gray-600 border-transparent",
  in_progress: "bg-amber-100 text-amber-700 border-transparent",
  completed:   "bg-emerald-100 text-emerald-700 border-transparent",
};

function AssignTaskDialog() {
  const [open, setOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setOpen(false);
    setShowToast(true);
  }

  return (
    <>
      <Toast message="Task successfully added" show={showToast} onHide={() => setShowToast(false)} />
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger className="inline-flex items-center gap-2 rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-600 transition-colors">
          + Task
        </DialogTrigger>
        <DialogContent showCloseButton={false} className="bg-white border-gray-200 text-gray-900 sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-gray-900">Assign New Task</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-1.5">
            <Label className="text-gray-700">Task Title</Label>
            <Input placeholder="What needs to be done?" className="border-gray-200 placeholder:text-gray-400" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-gray-700">Description</Label>
            <Textarea placeholder="Additional details..." rows={3} className="border-gray-200 placeholder:text-gray-400 resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-gray-700">Assign To</Label>
              <Select>
                <SelectTrigger className="border-gray-200"><SelectValue placeholder="Select team member" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="james">James Okafor</SelectItem>
                  <SelectItem value="priya">Priya Nair</SelectItem>
                  <SelectItem value="carlos">Carlos Mendes</SelectItem>
                  <SelectItem value="sarah">Sarah Lin</SelectItem>
                  <SelectItem value="tom">Tom Walsh</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-gray-700">Due Date</Label>
              <Input type="date" className="border-gray-200" />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-gray-700">Related Incident (optional)</Label>
            <Select>
              <SelectTrigger className="border-gray-200"><SelectValue placeholder="Link to an incident" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="INC-001">INC-001 — Chemical spill in Zone B</SelectItem>
                <SelectItem value="INC-002">INC-002 — Faulty harness reported</SelectItem>
                <SelectItem value="INC-003">INC-003 — Near-miss at loading bay</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="ghost" className="text-gray-500 hover:text-gray-900" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" className="bg-emerald-500 hover:bg-emerald-600 text-white">Assign Task</Button>
          </div>
        </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default function TasksPage() {
  const [selected, setSelected] = useState<TaskDetail | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">Tasks</h1>
          <p className="text-gray-500 text-sm mt-1">Field assignments and follow-up actions</p>
        </div>
        <AssignTaskDialog />
      </div>

      {/* Mobile: cards */}
      <div className="flex flex-col gap-3 md:hidden">
        {tasks.map((task) => (
          <TaskDetailDialog key={task.id} task={task}>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 space-y-3">
              <p className="text-sm text-gray-900"><span className="font-bold">Task:</span> {task.title}</p>
              <p className="text-sm text-gray-900"><span className="font-bold">Assigned to:</span> {task.assignedTo}</p>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-gray-900">Status:</span>
                <Badge className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusColors[task.status]}`}>
                  {task.status.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                </Badge>
              </div>
              <div className="flex items-center justify-between pt-1 border-t border-gray-100">
                <span className="text-xs text-gray-400">Assigned by: {task.assignedBy}</span>
                <span className="text-xs text-gray-400">{task.dueDate}</span>
              </div>
            </div>
          </TaskDetailDialog>
        ))}
      </div>

      {/* Desktop: table */}
      <div className="hidden md:block rounded-lg border border-gray-200 overflow-hidden shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-400 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-4 py-3 text-left">Task</th>
              <th className="px-4 py-3 text-left">Assigned To</th>
              <th className="px-4 py-3 text-left">Assigned By</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Due</th>
              <th className="px-4 py-3 text-left">Incident</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {tasks.map((task) => (
              <tr key={task.id} onClick={() => setSelected(task)} className="bg-white hover:bg-gray-50 transition-colors cursor-pointer">
                <td className="px-4 py-3 font-medium text-gray-900">{task.title}</td>
                <td className="px-4 py-3 text-gray-500">{task.assignedTo}</td>
                <td className="px-4 py-3 text-gray-500">{task.assignedBy}</td>
                <td className="px-4 py-3">
                  <Badge className={`text-xs ${statusColors[task.status]}`}>{task.status.replace("_", " ")}</Badge>
                </td>
                <td className="px-4 py-3 text-gray-400 text-xs">{task.dueDate}</td>
                <td className="px-4 py-3">
                  {task.relatedIncident
                    ? <span className="font-mono text-xs text-gray-400">{task.relatedIncident}</span>
                    : <span className="text-gray-300 text-xs">—</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Desktop detail dialog — rendered outside the table */}
      {selected && (
        <TaskDetailDialog task={selected} open={true} onOpenChange={(o: boolean) => { if (!o) setSelected(null); }}>
          <span />
        </TaskDetailDialog>
      )}
    </div>
  );
}
