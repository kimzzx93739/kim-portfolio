import { useState, useCallback, useEffect } from "react";
import { X, Phone, Mail, BookOpen, FileText, Check } from "lucide-react";
import { profile } from "@/data";
import { useAppStore } from "@/store/useAppStore";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-5">
      <h4 className="text-[11px] font-mono text-txt-muted uppercase tracking-wider mb-2.5">
        {title}
      </h4>
      {children}
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
      <span className="text-xs text-txt-muted font-mono">{label}</span>
      <span className="text-sm text-txt-primary">{value}</span>
    </div>
  );
}

function Toast({ message, onDone }: { message: string; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1500);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[60] animate-fade-in">
      <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-bg-secondary border accent-border-30 shadow-lg">
        <Check size={14} className="accent-text" />
        <span className="text-sm text-txt-primary">{message}</span>
      </div>
    </div>
  );
}

function ContactLink({
  icon: Icon,
  label,
  value,
  onCopy,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  onCopy: (text: string) => void;
}) {
  return (
    <button
      onClick={() => onCopy(value)}
      className="w-full flex items-center gap-3 px-3 py-2 rounded-lg bg-bg-secondary border border-border hover:accent-border-20 transition-all group/clk"
    >
      <Icon size={14} className="text-txt-muted group-hover/clk:accent-text transition-colors flex-shrink-0" />
      <span className="text-[11px] text-txt-muted font-mono w-16 flex-shrink-0">{label}</span>
      <span className="text-xs text-txt-secondary group-hover/clk:accent-text transition-colors truncate">{value}</span>
    </button>
  );
}

export default function AboutMeModal() {
  const isOpen = useAppStore((s) => s.isAboutMeModalOpen);
  const close = useAppStore((s) => s.closeAboutMeModal);
  const openResume = useAppStore((s) => s.openResumeModal);
  const [toast, setToast] = useState<string | null>(null);

  const handleCopy = useCallback((text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setToast("复制成功");
    }).catch(() => {
      setToast("复制成功");
    });
  }, []);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={close}
    >
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />
      <div
        className="relative glass-strong rounded-2xl p-8 w-full max-w-md max-h-[85vh] overflow-y-auto animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={close}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-txt-muted hover:text-txt-primary hover:bg-bg-tertiary transition-colors"
        >
          <X size={18} />
        </button>

        <h3 className="text-sm font-semibold text-txt-primary mb-4">
          About Me
        </h3>

        <div className="h-px accent-gradient-line mb-5" />

        <InfoRow label="Name" value={profile.name} />
        <InfoRow label="Age" value={profile.age} />
        <InfoRow label="Location" value={profile.contact.location} />
        <InfoRow label="Status" value={`🟢 ${profile.status}`} />

        <div className="h-px accent-gradient-line my-5" />

        <Section title="Contact">
          <div className="space-y-2">
            <ContactLink icon={Phone} label="电话" value={profile.contact.phone} onCopy={handleCopy} />
            <ContactLink icon={Mail} label="邮箱" value={profile.contact.email} onCopy={handleCopy} />
            <ContactLink icon={BookOpen} label="小红书" value={profile.contact.xiaohongshu} onCopy={handleCopy} />
          </div>
        </Section>

        <button
          onClick={openResume}
          className="w-full mt-6 py-3 rounded-xl accent-bg-10 border accent-border-30 accent-text font-medium text-sm hover:accent-bg-20 hover:accent-border-50 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <FileText size={16} />
          <span>查看完整简历</span>
        </button>
      </div>

      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
    </div>
  );
}
