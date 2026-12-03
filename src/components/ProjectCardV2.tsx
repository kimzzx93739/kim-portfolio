import { cn } from "@/lib/utils";
import { ImageIcon } from "lucide-react";
import type { Project } from "@/data";
import { getCover } from "@/data/assetManifest";

interface ProjectCardV2Props {
  project: Project;
  selected: boolean;
  onClick: () => void;
}

export default function ProjectCardV2({ project, selected, onClick }: ProjectCardV2Props) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full text-left p-4 rounded-xl transition-all duration-200 group",
        selected
          ? "accent-bg-15 border accent-border-20"
          : "bg-transparent border border-transparent hover:bg-bg-secondary/60 hover:border-border-light"
      )}
    >
      <div className="flex gap-4">
        <div className="flex-1 min-w-0">
          <h4 className={cn(
            "text-sm font-semibold transition-colors",
            selected ? "accent-text" : "text-txt-primary"
          )}>
            {project.company}
          </h4>
          <p className={cn("text-xs mt-0.5 transition-colors", selected ? "accent-text-60" : "text-txt-secondary")}>{project.subtitle}</p>
          <p className={cn("text-[11px] font-mono mt-1 transition-colors", selected ? "accent-text-60" : "text-txt-muted")}>{project.time}</p>

          <ul className="mt-3 space-y-1.5">
            {project.highlights?.map((h, j) => (
              <li key={j} className={cn("flex items-start gap-1.5 text-xs leading-relaxed transition-colors", selected ? "accent-text-60" : "text-txt-secondary")}>
                <span className="accent-text mt-px text-[10px] flex-shrink-0">▸</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 mt-3">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className={cn(
                  "px-2 py-0.5 rounded text-[10px] font-mono border transition-colors",
                  selected ? "accent-bg-10 accent-text accent-border-30" : "bg-bg-primary text-txt-muted border-border"
                )}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="w-20 h-20 rounded-lg bg-bg-tertiary border border-border flex-shrink-0 flex items-center justify-center overflow-hidden">
          {(() => {
            const cover = getCover(project.assetDir || "");
            return cover ? (
              <img
                src={cover}
                alt={project.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.currentTarget;
                  target.style.display = "none";
                }}
              />
            ) : (
              <ImageIcon size={20} className="text-txt-muted/30" />
            );
          })()}
        </div>
      </div>
    </button>
  );
}
