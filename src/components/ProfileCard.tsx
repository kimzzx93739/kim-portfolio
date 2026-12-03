import { useAppStore } from "@/store/useAppStore";
import { profile } from "@/data";
import { cn } from "@/lib/utils";

export default function ProfileCard() {
  const openAboutMeModal = useAppStore((s) => s.openAboutMeModal);

  return (
    <button
      onClick={openAboutMeModal}
      className="w-full text-left px-3 py-3 rounded-xl transition-all duration-200 group border border-transparent hover:bg-bg-tertiary/60"
    >
      <div className="flex items-center gap-3 mb-2.5">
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
          <div className="w-10 h-10 rounded-full accent-gradient-avatar border border-border items-center justify-center accent-text font-mono font-semibold text-sm hidden">
            Z
          </div>
          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-bg-secondary" />
        </div>
        <div className="min-w-0">
          <span className="text-sm font-medium text-txt-primary block truncate group-hover:accent-text transition-colors">
            {profile.name}
          </span>
          <span className="text-xs text-txt-muted font-mono">{profile.handle}</span>
        </div>
      </div>

      <div className="space-y-1 pl-1">
        {profile.profileCard.statusItems.map((item, i) => (
          <div key={i} className="flex items-center gap-1.5 text-[11px] text-txt-secondary">
            <span className="text-[10px]">{item.icon}</span>
            <span>{item.text}</span>
          </div>
        ))}
      </div>
    </button>
  );
}
