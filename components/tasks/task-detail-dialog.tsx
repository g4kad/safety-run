"use client";

import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface TaskDetail {
  id: string;
  title: string;
  assignedTo: string;
  assignedBy: string;
  status: string;
  dueDate: string;
  description?: string;
  relatedIncident?: string | null;
}

const statusConfig: Record<string, { badge: string; label: string }> = {
  pending:     { badge: "bg-gray-100 text-gray-600 border-transparent",   label: "Pending" },
  in_progress: { badge: "bg-amber-100 text-amber-700 border-transparent", label: "In Progress" },
  completed:   { badge: "bg-emerald-100 text-emerald-700 border-transparent", label: "Completed" },
};

interface Props {
  task: TaskDetail;
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function TaskDetailDialog({ task, children, open: controlledOpen, onOpenChange }: Props) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const setOpen = isControlled ? (onOpenChange ?? (() => {})) : setInternalOpen;

  const cfg = statusConfig[task.status] ?? statusConfig.pending;

  return (
    <>
      {!isControlled && (
        <div onClick={() => setOpen(true)} className="cursor-pointer">
          {children}
        </div>
      )}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent showCloseButton={false} className="bg-white border-gray-200 text-gray-900 sm:max-w-md max-h-[90vh] overflow-y-auto p-0">
          <div className="p-5 space-y-4">
            <p className="text-sm text-gray-900">
              <span className="font-bold">Task:</span> {task.title}
            </p>
            <p className="text-sm text-gray-900">
              <span className="font-bold">Assigned to:</span> {task.assignedTo}
            </p>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold">Status:</span>
              <Badge className={`rounded-full px-3 py-1 text-xs font-semibold ${cfg.badge}`}>
                {cfg.label}
              </Badge>
            </div>
            <p className="text-sm text-gray-900">
              <span className="font-bold">Due:</span> {task.dueDate}
            </p>
            <div className="space-y-1.5">
              <p className="text-sm font-bold text-gray-900">Description:</p>
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm text-gray-600 leading-relaxed min-h-[80px]">
                {task.description ?? "No description provided."}
              </div>
            </div>
            {task.relatedIncident && (
              <p className="text-sm text-gray-900">
                <span className="font-bold">Related Incident:</span>{" "}
                <span className="font-mono text-gray-500">{task.relatedIncident}</span>
              </p>
            )}
            <div className="pt-1 border-t border-gray-100">
              <p className="text-sm text-gray-700">
                <span className="font-bold">Assigned by:</span> {task.assignedBy}
              </p>
            </div>
            {task.status !== "completed" && (
              <Button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-full font-semibold">
                Mark as Complete
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
