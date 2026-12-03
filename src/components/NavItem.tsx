import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItemProps {
  icon: LucideIcon;
  label: string;
  active: boolean;
  onClick: () => void;
}

export default function NavItem({ icon: Icon, label, active, onClick }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "nav-indicator w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all duration-200",
        "hover:bg-bg-tertiary/60",
        active
          ? "active bg-bg-tertiary accent-text font-medium"
          : "text-txt-secondary"
      )}
    >
      <Icon
        size={18}
        className={cn(
          "transition-colors duration-200 flex-shrink-0",
          active ? "accent-text" : "text-txt-muted"
        )}
      />
      <span className="font-mono tracking-wide">{label}</span>
    </button>
  );
}
