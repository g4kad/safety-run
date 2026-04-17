"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Upload, X } from "lucide-react";
import { Toast } from "@/components/ui/toast";

interface ImagePreview {
  file: File;
  url: string;
}

export function LogIncidentDialog() {
  const [open, setOpen] = useState(false);
  const [images, setImages] = useState<ImagePreview[]>([]);
  const [showToast, setShowToast] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFiles(files: FileList | null) {
    if (!files) return;
    const next = Array.from(files)
      .filter((f) => f.type.startsWith("image/"))
      .slice(0, 5 - images.length)
      .map((file) => ({ file, url: URL.createObjectURL(file) }));
    setImages((prev) => [...prev, ...next]);
  }

  function removeImage(index: number) {
    setImages((prev) => {
      URL.revokeObjectURL(prev[index].url);
      return prev.filter((_, i) => i !== index);
    });
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  }

  function handleClose(isOpen: boolean) {
    if (!isOpen) images.forEach((img) => URL.revokeObjectURL(img.url));
    setOpen(isOpen);
    if (!isOpen) setImages([]);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    handleClose(false);
    setShowToast(true);
  }

  return (
    <>
      <Toast message="Incident successfully added" show={showToast} onHide={() => setShowToast(false)} />
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogTrigger className="inline-flex items-center gap-2 rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-600 transition-colors">
          + Incident
        </DialogTrigger>
        <DialogContent showCloseButton={false} className="bg-white border-gray-200 text-gray-900 sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-gray-900">Log New Incident</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 mt-2">
            <div className="space-y-1.5">
              <Label className="text-gray-700">Title</Label>
              <Input placeholder="Brief description of the incident" className="border-gray-200 placeholder:text-gray-400" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-gray-700">Severity</Label>
                <Select>
                  <SelectTrigger className="border-gray-200">
                    <SelectValue placeholder="Select severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-gray-700">Location</Label>
                <Input placeholder="Zone / Area" className="border-gray-200 placeholder:text-gray-400" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-gray-700">Description</Label>
              <Textarea
                placeholder="Detailed account of what occurred..."
                rows={4}
                className="border-gray-200 placeholder:text-gray-400 resize-none"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-gray-700">Reported By</Label>
              <Input placeholder="Your name" className="border-gray-200 placeholder:text-gray-400" />
            </div>
            <div className="space-y-2">
              <Label className="text-gray-700">
                Photos <span className="text-gray-400 font-normal">(up to 5 images)</span>
              </Label>
              {images.length < 5 && (
                <div
                  onClick={() => inputRef.current?.click()}
                  onDrop={handleDrop}
                  onDragOver={(e) => e.preventDefault()}
                  className="flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 px-4 py-6 text-gray-400 cursor-pointer hover:border-[#218ecf]/40 hover:bg-blue-50/30 transition-colors"
                >
                  <Upload className="h-5 w-5" />
                  <p className="text-sm">Drag & drop or <span className="text-[#218ecf] font-medium">browse</span></p>
                  <p className="text-xs text-gray-300">PNG, JPG, WEBP</p>
                  <input ref={inputRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => handleFiles(e.target.files)} />
                </div>
              )}
              {images.length > 0 && (
                <div className="grid grid-cols-3 gap-2">
                  {images.map((img, i) => (
                    <div key={i} className="relative group rounded-md overflow-hidden aspect-square bg-gray-100">
                      <Image src={img.url} alt={`Upload ${i + 1}`} fill className="object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        className="absolute top-1 right-1 rounded-full bg-white/80 p-0.5 text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-100 hover:text-red-500"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="ghost" className="text-gray-500 hover:text-gray-900" onClick={() => handleClose(false)}>
                Cancel
              </Button>
              <Button type="submit" className="bg-[#218ecf] hover:bg-[#1a7ab5] text-white">
                Submit Incident
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
