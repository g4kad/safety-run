"use client";

import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ImageIcon } from "lucide-react";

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
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const setOpen = isControlled ? (onOpenChange ?? (() => {})) : setInternalOpen;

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
            <Button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-full font-semibold">
              + Assign
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
