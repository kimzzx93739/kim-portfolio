import { useState } from "react";
import { getPlaygroundMedia, htmlGames } from "@/data";
import type { PlaygroundItem } from "@/data";
import HtmlGameGallery from "@/components/HtmlGameGallery";

type Tab = "overview" | "timeline" | "gallery" | "story" | "highlights" | "reflection";

const ALL_TABS: { id: Tab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "timeline", label: "Timeline" },
  { id: "gallery", label: "Gallery" },
  { id: "story", label: "Story" },
  { id: "highlights", label: "Highlights" },
  { id: "reflection", label: "Reflection" },
];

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

interface PlaygroundDetailPanelProps {
  item: PlaygroundItem | null;
}

export default function PlaygroundDetailPanel({ item }: PlaygroundDetailPanelProps) {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [zoomImage, setZoomImage] = useState<string | null>(null);

  if (!item) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center px-8">
        <div className="w-12 h-12 rounded-xl bg-bg-secondary border border-border flex items-center justify-center mb-4">
          <span className="text-lg text-txt-muted">→</span>
        </div>
        <h3 className="text-sm font-semibold text-txt-primary mb-1.5">Select an Item</h3>
        <p className="text-xs text-txt-muted leading-relaxed">Click any item to view<br />its details and story.</p>
      </div>
    );
  }

  const hasTabs = item.overview || item.timeline || item.storyPhases || item.highlights || item.reflection;
  const hasGameGallery = Boolean(item.gameGallery);
  const { images, videos, pages: htmlPages } = getPlaygroundMedia(item);
  const hasMedia = images.length > 0 || videos.length > 0 || htmlPages.length > 0 || hasGameGallery;

  const availableTabs = ALL_TABS.filter((t) => {
    if (t.id === "overview") return Boolean(item.overview);
    if (t.id === "timeline") return Boolean(item.timeline);
    if (t.id === "gallery") return hasMedia;
    if (t.id === "story") return Boolean(item.storyPhases?.length);
    if (t.id === "highlights") return Boolean(item.highlights?.length);
    if (t.id === "reflection") return Boolean(item.reflection);
    return false;
  });

  return (
    <div className="h-full flex flex-col">
      {zoomImage && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={() => setZoomImage(null)}
        >
          <img
            src={zoomImage}
            alt="zoomed"
            className="max-w-[90vw] max-h-[85vh] rounded-lg object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white text-lg hover:bg-white/20 transition-colors"
            onClick={() => setZoomImage(null)}
          >
            ×
          </button>
        </div>
      )}

      <div className="flex-1 overflow-y-auto">
        <div className="p-5">
          <h3 className="text-[11px] font-mono text-txt-muted uppercase tracking-wider mb-1">
            Playground
          </h3>
          <h4 className="text-sm font-semibold text-txt-primary mb-0.5">{item.title}</h4>
          <p className="text-[11px] text-txt-muted font-mono">{item.subtitle}</p>

          {hasTabs && (
            <div className="flex gap-1 mt-4 mb-4 overflow-x-auto pb-1">
              {availableTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-mono whitespace-nowrap transition-all duration-200 ${
                    activeTab === tab.id
                      ? "accent-bg-10 accent-text border accent-border-30"
                      : "text-txt-muted hover:text-txt-secondary border border-transparent"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}

          {activeTab === "overview" && item.overview && (
            <Section title="Overview">
              <div className="text-xs text-txt-secondary leading-relaxed whitespace-pre-line">
                {item.overview}
              </div>
            </Section>
          )}

          {activeTab === "timeline" && item.timeline && (
            <Section title="Timeline">
              <div className="space-y-0">
                <div className="flex items-center gap-2 text-xs text-txt-muted">
                  <div className="w-1.5 h-1.5 rounded-full accent-bg-60" />
                  <span className="font-mono font-medium">{item.timeline.year}</span>
                </div>
                <div className="ml-0.5 mt-1 border-l-2 border-border pl-4 space-y-3">
                  {item.timeline.steps.map((step, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs">
                      <span className="text-txt-muted font-mono">{String(i + 1).padStart(2, "0")}</span>
                      <span className="accent-text font-medium">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Section>
          )}

          {activeTab === "gallery" && (
            <Section
              title={
                hasGameGallery
                  ? "Games"
                  : htmlPages.length > 0 && images.length === 0 && videos.length === 0
                    ? "Demo"
                    : "Gallery"
              }
            >
              {hasGameGallery && <HtmlGameGallery games={htmlGames} />}

              {!hasGameGallery && images.length > 0 && (
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {images.map((src, i) => (
                    <button
                      key={i}
                      className="rounded-lg overflow-hidden border border-border hover:accent-border-20 transition-colors"
                      onClick={() => setZoomImage(src)}
                    >
                      <img
                        src={src}
                        alt={`${item.title} ${i + 1}`}
                        className="w-full object-contain"
                        onError={(e) => { e.currentTarget.style.display = "none"; }}
                      />
                    </button>
                  ))}
                </div>
              )}

              {videos.length > 0 && (
                <div className="space-y-3 mb-4">
                  {videos.map((src, i) => (
                    <video
                      key={i}
                      src={src}
                      controls
                      playsInline
                      className="w-full rounded-lg border border-border"
                      onError={(e) => { (e.currentTarget as HTMLVideoElement).style.display = "none"; }}
                    />
                  ))}
                </div>
              )}

              {htmlPages.length > 0 && (
                <div className="space-y-3">
                  {htmlPages.map((src, i) => (
                    <div key={i} className="rounded-lg border border-border overflow-hidden">
                      <iframe
                        src={src}
                        className="w-full border-0"
                        style={{ height: "500px" }}
                        title={`${item.title} demo ${i + 1}`}
                      />
                    </div>
                  ))}
                </div>
              )}
            </Section>
          )}

          {activeTab === "story" && item.storyPhases && (
            <Section title="Story">
              <div className="space-y-4">
                {item.storyPhases.map((phase, i) => (
                  <div key={i}>
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-1.5 h-1.5 rounded-full accent-bg-60" />
                      <h5 className="text-xs font-semibold accent-text">{phase.title}</h5>
                    </div>
                    <p className="text-xs text-txt-secondary leading-relaxed pl-3.5">{phase.content}</p>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {activeTab === "highlights" && item.highlights && (
            <Section title="Highlights">
              <div className="flex flex-wrap gap-1.5">
                {item.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded text-[10px] font-mono accent-bg-10 accent-text accent-border-30 border"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Section>
          )}

          {activeTab === "reflection" && item.reflection && (
            <Section title="Reflection">
              <div className="relative pl-3 border-l-2 border-border">
                <p className="text-xs text-txt-secondary leading-relaxed italic">{item.reflection}</p>
              </div>
            </Section>
          )}

          {!hasTabs && (
            <>
              <Section title="Description">
                <p className="text-xs text-txt-secondary leading-relaxed">{item.description}</p>
              </Section>

              <Section title="Details">
                <div className="space-y-1.5">
                  {item.details.map((d, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-txt-secondary">
                      <span className="accent-text text-[10px]">▸</span>
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </Section>

              {hasMedia && (
                <Section title="Gallery">
                  {images.length > 0 && (
                    <div className="space-y-2 mb-3">
                      {images.map((src, i) => (
                        <img
                          key={i}
                          src={src}
                          alt={`${item.title} ${i + 1}`}
                          className="w-full rounded-lg object-contain border border-border"
                          onClick={() => setZoomImage(src)}
                          onError={(e) => { e.currentTarget.style.display = "none"; }}
                        />
                      ))}
                    </div>
                  )}
                  {videos.length > 0 && (
                    <div className="space-y-2">
                      {videos.map((src, i) => (
                        <video
                          key={i}
                          src={src}
                          controls
                          playsInline
                          className="w-full rounded-lg border border-border"
                        />
                      ))}
                    </div>
                  )}
                </Section>
              )}

              <Section title="Tags">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-bg-secondary text-txt-muted border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
