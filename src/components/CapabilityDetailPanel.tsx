import { ExternalLink, ChevronRight, ArrowRight } from "lucide-react";
import type { Capability } from "@/data";
import { useAppStore } from "@/store/useAppStore";

function StarRating({ level }: { level: number }) {
  return (
    <span className="font-mono text-[11px] tracking-wider select-none">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < level ? "accent-text" : "text-border"}>
          ★
        </span>
      ))}
    </span>
  );
}

interface CapabilityDetailPanelProps {
  capability: Capability | null;
}

export default function CapabilityDetailPanel({ capability }: CapabilityDetailPanelProps) {
  const navigateToPage = useAppStore((s) => s.navigateToPage);

  if (!capability) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center px-8">
        <div className="w-12 h-12 rounded-xl bg-bg-secondary border border-border flex items-center justify-center mb-4">
          <span className="text-lg text-txt-muted">★</span>
        </div>
        <h3 className="text-sm font-semibold text-txt-primary mb-1.5">
          Select a Capability
        </h3>
        <p className="text-xs text-txt-muted leading-relaxed">
          Click any capability to view<br />its growth path and related projects.
        </p>
      </div>
    );
  }

  return (
    <div
      key={capability.id}
      className="h-full overflow-y-auto animate-fade-in"
    >
      <div className="p-5">
        <h3 className="text-sm font-semibold text-txt-primary mb-0.5">
          {capability.name}
        </h3>
        <div className="flex items-center gap-2 mb-3">
          <StarRating level={capability.level} />
        </div>

        <p className="text-xs text-txt-secondary leading-relaxed mb-5">
          {capability.description}
        </p>

        <Section title="How I Learned">
          <div className="space-y-0">
            {capability.growthPath.map((step, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <div className="flex flex-col items-center">
                  <div className="w-1.5 h-1.5 rounded-full accent-bg-60 mt-1.5 flex-shrink-0" />
                  {i < capability.growthPath.length - 1 && (
                    <div className="w-px h-5 bg-border" />
                  )}
                </div>
                <span className="text-xs text-txt-secondary pb-1">
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </Section>

        {capability.projectLinks.length > 0 && (
          <Section title="Related Projects">
            <div className="space-y-2.5">
              {capability.projectLinks.map((pl) => (
                <button
                  key={pl.projectId}
                  onClick={() =>
                    navigateToPage("projects", { projectId: pl.projectId })
                  }
                  className="w-full text-left p-3 rounded-lg bg-bg-secondary border border-border hover:accent-border-20 transition-all group/link"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-txt-primary group-hover/link:accent-text transition-colors">
                      ✓ {pl.projectName}
                    </span>
                    <ArrowRight
                      size={12}
                      className="text-txt-muted group-hover/link:accent-text transition-colors"
                    />
                  </div>
                  {pl.details.length > 0 && (
                    <ul className="mt-1.5 space-y-0.5">
                      {pl.details.map((d, j) => (
                        <li
                          key={j}
                          className="text-[10px] text-txt-muted flex items-start gap-1"
                        >
                          <ChevronRight size={8} className="mt-0.5 flex-shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </button>
              ))}
            </div>
          </Section>
        )}

        {capability.pageLinks.length > 0 && (
          <Section title="Explore More">
            <div className="space-y-1.5">
              {capability.pageLinks.map((pl, i) => (
                <button
                  key={i}
                  onClick={() => navigateToPage(pl.page)}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-bg-secondary border border-border hover:accent-border-20 transition-all group/pl"
                >
                  <ExternalLink size={12} className="text-txt-muted group-hover/pl:accent-text transition-colors" />
                  <span className="text-xs text-txt-secondary group-hover/pl:accent-text transition-colors">
                    {pl.label}
                  </span>
                </button>
              ))}
            </div>
          </Section>
        )}

        <Section title="Tech Stack">
          <div className="flex flex-wrap gap-1.5">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-bg-secondary text-txt-muted border border-border">
              {capability.name}
            </span>
          </div>
        </Section>

      </div>
    </div>
  );
}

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
