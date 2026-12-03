import {
  Briefcase,
  GitBranch,
  FlaskConical,
  BookHeart,
  Lock,
} from "lucide-react";
import NavItem from "./NavItem";
import ThemeToggle from "./ThemeToggle";
import ProfileCard from "./ProfileCard";
import { useAppStore } from "@/store/useAppStore";
import { profile } from "@/data";

const iconMap: Record<string, typeof Briefcase> = {
  Briefcase,
  GitBranch,
  FlaskConical,
  BookHeart,
};

export default function Sidebar() {
  const activePage = useAppStore((s) => s.activePage);
  const setActivePage = useAppStore((s) => s.setActivePage);
  const operatingMode = useAppStore((s) => s.operatingMode);
  const isLibra = operatingMode === "libra";

  return (
    <aside className="flex flex-col w-sidebar h-full bg-bg-secondary border-r border-border flex-shrink-0">
      <div className="px-3 pt-4 pb-2">
        <ThemeToggle />
      </div>

      <div className="px-3">
        <div className="h-px bg-border mx-2 mb-1" />
      </div>

      <div className="px-5 pt-4 pb-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full accent-bg animate-glow-pulse" />
          <span className="font-mono text-xs text-txt-secondary tracking-wider uppercase">
            {profile.sidebar.label}
          </span>
        </div>
      </div>

      <nav className="flex-1 px-3 py-2">
        <div className="space-y-0.5">
          {profile.navItems.map((item) => {
            const Icon = isLibra ? Lock : (iconMap[item.icon] || Briefcase);
            return (
              <NavItem
                key={item.id}
                icon={Icon}
                label={isLibra ? "Secret" : item.label}
                active={activePage === item.id && !isLibra}
                onClick={() => {
                  if (!isLibra) {
                    setActivePage(item.id as "projects" | "capability-map" | "playground" | "life");
                  }
                }}
              />
            );
          })}
        </div>
      </nav>

      <div className="px-3 pb-4">
        <div className="h-px bg-border mx-2 mb-3" />
        <ProfileCard />
      </div>
    </aside>
  );
}
