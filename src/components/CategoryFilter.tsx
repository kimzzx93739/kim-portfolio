import { cn } from "@/lib/utils";
import type { ProjectCategory } from "@/data";
import { projectCategories } from "@/data";

interface CategoryFilterProps {
  active: ProjectCategory | "all";
  onChange: (cat: ProjectCategory | "all") => void;
  counts: Record<string, number>;
}

export default function CategoryFilter({ active, onChange, counts }: CategoryFilterProps) {
  const allCount = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <div className="flex flex-wrap gap-1.5">
      <button
        onClick={() => onChange("all")}
        className={cn(
          "px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200",
          active === "all"
            ? "accent-bg-10 accent-text border accent-border-30"
            : "bg-bg-secondary text-txt-muted border border-border hover:text-txt-secondary hover:border-border-light"
        )}
      >
        All
        {allCount > 0 && (
          <span className="ml-1.5 text-[10px] opacity-60">{allCount}</span>
        )}
      </button>
      {projectCategories.map((cat) => {
        const count = counts[cat.id] || 0;
        if (count === 0) return null;
        return (
          <button
            key={cat.id}
            onClick={() => onChange(cat.id)}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200",
              active === cat.id
                ? "accent-bg-10 accent-text border accent-border-30"
                : "bg-bg-secondary text-txt-muted border border-border hover:text-txt-secondary hover:border-border-light"
            )}
          >
            {cat.label}
            <span className="ml-1.5 text-[10px] opacity-60">{count}</span>
          </button>
        );
      })}
    </div>
  );
}
