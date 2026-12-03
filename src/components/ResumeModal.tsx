import { useState, useEffect } from "react";
import { X, Download } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { profile } from "@/data";

export default function ResumeModal() {
  const isOpen = useAppStore((s) => s.isResumeModalOpen);
  const close = useAppStore((s) => s.closeResumeModal);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setImgError(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, close]);

  if (!isOpen) return null;

  const hasImage = Boolean(profile.resume.image) && !imgError;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />
      <div
        className="relative glass-strong rounded-2xl w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden animate-scale-in"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border flex-shrink-0">
          <h3 className="text-sm font-mono text-txt-secondary">resume_preview</h3>
          <div className="flex items-center gap-2">
            <a
              href={profile.resume.pdfCn}
              download
              className="p-2 rounded-lg text-txt-muted hover:accent-text hover:bg-bg-tertiary transition-colors"
            >
              <Download size={16} />
            </a>
            <button
              onClick={close}
              className="p-2 rounded-lg text-txt-muted hover:text-txt-primary hover:bg-bg-tertiary transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {hasImage ? (
            <img
              src={profile.resume.image}
              alt="简历预览"
              className="w-full rounded-lg border border-border"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full aspect-[210/297] rounded-lg bg-white border border-border flex flex-col items-center justify-center text-center p-8">
              <div className="w-20 h-20 rounded-full accent-bg-10 border accent-border-20 flex items-center justify-center mb-4">
                <span className="text-2xl font-mono accent-text font-bold">Z</span>
              </div>
              <h2 className="text-xl font-semibold text-txt-primary mb-1">{profile.name}</h2>
              <p className="text-sm text-txt-secondary mb-6">完整简历 · 占位预览</p>
              <div className="space-y-2 w-full max-w-sm">
                <div className="h-2 bg-bg-secondary rounded-full w-full" />
                <div className="h-2 bg-bg-secondary rounded-full w-4/5" />
                <div className="h-2 bg-bg-secondary rounded-full w-3/5" />
                <div className="h-4" />
                <div className="h-2 bg-bg-secondary rounded-full w-full" />
                <div className="h-2 bg-bg-secondary rounded-full w-2/3" />
                <div className="h-2 bg-bg-secondary rounded-full w-4/5" />
              </div>
              <p className="text-xs text-txt-muted mt-8 font-mono">
                将 resume.png 放入 public/assets/resume/
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
