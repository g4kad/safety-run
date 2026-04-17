"use client";

import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ImageIcon, ArrowLeft } from "lucide-react";
import { Toast } from "@/components/ui/toast";

export interface IncidentDetail {
  id: string;
  title: string;
  severity: string;
  status: string;
  location: string;
  description?: string;
  reportedBy: string;
  createdAt: string;
  images?: string[];
}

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

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

interface Props {
  incident: IncidentDetail;
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function IncidentDetailDialog({ incident, children, open: controlledOpen, onOpenChange }: Props) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [view, setView] = useState<"detail" | "assign">("detail");
  const [showToast, setShowToast] = useState(false);

  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const setOpen = isControlled ? (onOpenChange ?? (() => {})) : setInternalOpen;

  function handleOpenChange(o: boolean) {
    setOpen(o);
    if (!o) setView("detail");
  }

  function handleAssignSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setOpen(false);
    setShowToast(true);
  }

  return (
    <>
      <Toast message="Task successfully added" show={showToast} onHide={() => setShowToast(false)} />
      {!isControlled && (
        <div onClick={() => { setView("detail"); setOpen(true); }} className="cursor-pointer">
          {children}
        </div>
      )}
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent showCloseButton={false} className="bg-white border-gray-200 text-gray-900 sm:max-w-md max-h-[90vh] overflow-y-auto p-0">

          {view === "detail" ? (
            <div className="p-5 space-y-4">
              <p className="text-sm text-gray-900">
                <span className="font-bold">Title:</span> {incident.title}
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold">Severity:</span>
                  <Badge className={`rounded-full px-3 py-1 text-xs font-semibold ${severityColors[incident.severity]}`}>
                    {capitalize(incident.severity)}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold">Status:</span>
                  <Badge className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColors[incident.status]}`}>
                    {capitalize(incident.status)}
                  </Badge>
                </div>
              </div>
              <p className="text-sm text-gray-900">
                <span className="font-bold">Location:</span> {incident.location}
              </p>
              <div className="space-y-1.5">
                <p className="text-sm font-bold text-gray-900">Description:</p>
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm text-gray-600 leading-relaxed min-h-[80px]">
                  {incident.description ?? "No description provided."}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="aspect-square rounded-lg border border-gray-200 bg-gray-100 flex items-center justify-center overflow-hidden">
                    {incident.images?.[i] ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={incident.images[i]} alt={`Photo ${i + 1}`} className="object-cover w-full h-full" />
                    ) : (
                      <ImageIcon className="h-8 w-8 text-gray-300" />
                    )}
                  </div>
                ))}
              </div>
              <div className="pt-1 border-t border-gray-100 space-y-0.5">
                <p className="text-sm text-gray-700">
                  <span className="font-bold">Reported by:</span> {incident.reportedBy}
                </p>
                <p className="text-xs text-gray-400">{incident.createdAt}</p>
              </div>
              <Button
                onClick={() => setView("assign")}
                className="w-full bg-[#218ecf] hover:bg-[#1a7ab5] text-white rounded-full font-semibold"
              >
                + Assign
              </Button>
            </div>
          ) : (
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-2 mb-1">
                <button
                  onClick={() => setView("detail")}
                  className="text-gray-400 hover:text-gray-700 transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <h2 className="text-sm font-semibold text-gray-900">Assign Task</h2>
              </div>

              <div className="rounded-lg bg-[#218ecf]/5 border border-[#218ecf]/20 px-3 py-2 text-xs text-[#218ecf] font-medium">
                Linked to: {incident.title}
              </div>

              <form onSubmit={handleAssignSubmit} className="space-y-4">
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
                      <SelectTrigger className="border-gray-200">
                        <SelectValue placeholder="Select member" />
                      </SelectTrigger>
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
                <div className="flex gap-3 pt-2">
                  <Button
                    type="button"
                    variant="ghost"
                    className="flex-1 text-gray-500 hover:text-gray-900"
                    onClick={() => setView("detail")}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-[#218ecf] hover:bg-[#1a7ab5] text-white rounded-full font-semibold"
                  >
                    Assign Task
                  </Button>
                </div>
              </form>
            </div>
          )}

        </DialogContent>
      </Dialog>
    </>
  );
}
