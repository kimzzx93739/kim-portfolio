import { X, Phone, Mail, MapPin, BookOpen } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { profile } from "@/data";

export default function ContactModal() {
  const isOpen = useAppStore((s) => s.isContactModalOpen);
  const close = useAppStore((s) => s.closeContactModal);
  const openResume = useAppStore((s) => s.openResumeModal);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={close}
    >
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />
      <div
        className="relative glass-strong rounded-2xl p-8 w-full max-w-md animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={close}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-txt-muted hover:text-txt-primary hover:bg-bg-tertiary transition-colors"
        >
          <X size={18} />
        </button>

        <div className="text-center mb-6">
          <div className="relative w-16 h-16 mx-auto mb-3">
            <img
              src={profile.avatar.large}
              alt={profile.name}
              className="w-16 h-16 rounded-full object-cover border border-border"
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = "none";
                const fallback = target.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = "flex";
              }}
            />
            <div className="absolute inset-0 w-16 h-16 mx-auto rounded-full accent-gradient-avatar border border-border items-center justify-center accent-text font-mono font-bold text-xl hidden">
              Z
            </div>
          </div>
          <h2 className="text-xl font-semibold text-txt-primary">{profile.name}</h2>
          <p className="text-sm text-txt-secondary mt-0.5">{profile.age}</p>
        </div>

        <div className="h-px accent-gradient-line mb-6" />

        <div className="space-y-3">
          <ContactRow icon={Phone} label="电话" value={profile.contact.phone} />
          <ContactRow icon={Mail} label="邮箱" value={profile.contact.email} />
          <ContactRow icon={BookOpen} label="小红书" value={profile.contact.xiaohongshu} />
          <ContactRow icon={MapPin} label="状态" value={profile.contact.location} />
        </div>

        <div className="h-px accent-gradient-line my-6" />

        <button
          onClick={() => {
            close();
            openResume();
          }}
          className="w-full py-3 rounded-xl accent-bg-10 border accent-border-30 accent-text font-medium text-sm hover:accent-bg-20 hover:accent-border-50 transition-all duration-300"
        >
          查看完整简历
        </button>
      </div>
    </div>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-bg-tertiary/40">
      <Icon size={16} className="accent-text flex-shrink-0" />
      <span className="text-xs text-txt-muted font-mono w-10 flex-shrink-0">{label}</span>
      <span className="text-sm text-txt-primary">{value}</span>
    </div>
  );
}
