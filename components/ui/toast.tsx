"use client";

import { useEffect, useState } from "react";
import { CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToastProps {
  message: string;
  show: boolean;
  onHide: () => void;
}

export function Toast({ message, show, onHide }: ToastProps) {
  useEffect(() => {
    if (show) {
      const t = setTimeout(onHide, 2500);
      return () => clearTimeout(t);
    }
  }, [show, onHide]);

  return (
    <div
      className={cn(
        "fixed top-5 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-2 rounded-full bg-gray-900 px-5 py-3 text-sm font-medium text-white shadow-lg transition-all duration-300",
        show ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-3 pointer-events-none"
      )}
    >
      <CheckCircle className="h-4 w-4 text-emerald-400 flex-shrink-0" />
      {message}
    </div>
  );
}
