import { useAppStore } from "@/store/useAppStore";
import { profile } from "@/data";

export default function UserCard() {
  const openContactModal = useAppStore((s) => s.openContactModal);

  return (
    <button
      onClick={openContactModal}
      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 hover:bg-bg-tertiary/60 group"
    >
      <div className="relative flex-shrink-0">
        <img
          src={profile.avatar.small}
          alt={profile.name}
          className="w-10 h-10 rounded-full object-cover border border-border"
          onError={(e) => {
            const target = e.currentTarget;
            target.style.display = "none";
            const fallback = target.nextElementSibling as HTMLElement;
            if (fallback) fallback.style.display = "flex";
          }}
        />
        <div
          className="w-10 h-10 rounded-full accent-gradient-avatar border border-border items-center justify-center accent-text font-mono font-semibold text-sm hidden"
        >
          Z
        </div>
        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-bg-secondary" />
      </div>
      <div className="flex flex-col items-start min-w-0">
        <span className="text-sm text-txt-primary font-medium truncate w-full text-left group-hover:accent-text transition-colors">
          {profile.handle}
        </span>
        <span className="text-xs text-txt-muted font-mono">{profile.status}</span>
      </div>
    </button>
  );
}
