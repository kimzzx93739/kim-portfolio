import type { Project } from "@/data";
import { capabilities } from "@/data";
import { getImages, getPDFs } from "@/data/assetManifest";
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

interface ProjectDetailPanelProps {
  project: Project | null;
}

function findCapabilityByName(name: string) {
  return capabilities.find(
    (c) => c.name.toLowerCase() === name.toLowerCase()
  );
}

export default function ProjectDetailPanel({ project }: ProjectDetailPanelProps) {
  const navigateToPage = useAppStore((s) => s.navigateToPage);
  const selectCapability = useAppStore((s) => s.selectCapability);

  if (!project) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center px-8">
        <div className="w-12 h-12 rounded-xl bg-bg-secondary border border-border flex items-center justify-center mb-4">
          <span className="text-lg text-txt-muted">→</span>
        </div>
        <h3 className="text-sm font-semibold text-txt-primary mb-1.5">
          Select a Project
        </h3>
        <p className="text-xs text-txt-muted leading-relaxed">
          Click any project to view<br />its related skills and abilities.
        </p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-5">
        <h3 className="text-[11px] font-mono text-txt-muted uppercase tracking-wider mb-1">
          Capability Map
        </h3>
        <h4 className="text-sm font-semibold text-txt-primary mb-1">
          {project.company}
        </h4>
        <p className="text-[11px] text-txt-muted font-mono">{project.time}</p>

        <Section title="Skills">
          <div className="space-y-2.5">
            {project.skills.map((skill) => {
              const cap = findCapabilityByName(skill.name);
              return (
                <button
                  key={skill.name}
                  onClick={() => {
                    if (cap) {
                      navigateToPage("capability-map", { capabilityId: cap.id });
                    }
                  }}
                  className="w-full text-left group/skill"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-txt-secondary group-hover/skill:accent-text transition-colors">
                      {skill.name}
                    </span>
                    <StarRating level={skill.level} />
                  </div>
                  <div className="h-1 bg-bg-tertiary rounded-full overflow-hidden">
                    <div
                      className="h-full accent-bg-60 rounded-full transition-all duration-500 ease-out"
                      style={{ width: `${(skill.level / 5) * 100}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </Section>

        <Section title="Tags">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded text-[10px] font-mono bg-bg-secondary text-txt-muted border border-border"
              >
                {tag}
              </span>
            ))}
          </div>
        </Section>

        <Section title="Project Materials">
          {(() => {
            const images = getImages(project.assetDir || "");
            const pdfs = getPDFs(project.assetDir || "");
            if (images.length === 0 && pdfs.length === 0) {
              return (
                <div className="aspect-[16/9] rounded-lg bg-bg-secondary border border-border border-dashed flex items-center justify-center">
                  <span className="text-[10px] text-txt-muted font-mono">No materials yet</span>
                </div>
              );
            }
            return (
              <div className="space-y-3">
                {images.length > 0 && (
                  <>
                    <img
                      src={images[0]}
                      alt={`${project.company} cover`}
                      className="w-full rounded-lg object-contain border border-border"
                      onError={(e) => { e.currentTarget.style.display = "none"; }}
                    />
                    {images.length > 1 && (
                      <div className="grid grid-cols-2 gap-3">
                        {images.slice(1).map((src, i) => (
                          <img
                            key={i}
                            src={src}
                            alt={`${project.company} ${i + 2}`}
                            className="w-full rounded-lg object-contain border border-border"
                            onError={(e) => { e.currentTarget.style.display = "none"; }}
                          />
                        ))}
                      </div>
                    )}
                  </>
                )}
                {pdfs.length > 0 && (
                  <div className="space-y-2">
                    {pdfs.map((src, i) => (
                      <a
                        key={i}
                        href={src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-bg-secondary/50 border border-border hover:accent-border-20 transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-md accent-bg-10 flex items-center justify-center flex-shrink-0">
                          <span className="text-[10px] font-mono accent-text font-bold">PDF</span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs text-txt-primary truncate group-hover:accent-text transition-colors">
                            {src.split("/").pop()?.replace(/^\d+-/, "").replace(/\.pdf$/i, "") || "Document"}
                          </p>
                          <p className="text-[10px] text-txt-muted font-mono">Click to open</p>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })()}
        </Section>

        <Section title="Timeline">
          <div className="flex items-center gap-2 text-xs text-txt-muted">
            <div className="w-1.5 h-1.5 rounded-full accent-bg-60" />
            <span>{project.time}</span>
          </div>
        </Section>

        <Section title="Reflection">
          <p className="text-xs text-txt-secondary leading-relaxed">
            {project.description}
          </p>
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
