import {
  Camera,
  Plane,
  Mountain,
  Coffee,
  Dumbbell,
  Sun,
  Sparkles,
  Gamepad2,
  Film,
  PenTool,
  Wrench,
  ImageIcon,
  Image,
  Clapperboard,
} from "lucide-react";
import type { PlaygroundItem, BeyondWorkItem } from "@/data";
import { getImages } from "@/data/assetManifest";

const iconMap: Record<string, typeof Camera> = {
  Camera,
  Plane,
  Mountain,
  Coffee,
  Dumbbell,
  Sun,
  Sparkles,
  Gamepad2,
  Film,
  PenTool,
  Wrench,
  ImageIcon,
  Image,
  Clapperboard,
};

function getIcon(name: string) {
  return iconMap[name] || ImageIcon;
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-2 text-xs text-txt-secondary">
      <span className="text-txt-muted font-mono w-16 flex-shrink-0">{label}</span>
      <span>{value}</span>
    </div>
  );
}

type ContentItem = PlaygroundItem & Partial<BeyondWorkItem>;

export default function ContentPreviewPanel({ item }: { item: PlaygroundItem | BeyondWorkItem }) {
  const Icon = getIcon(item.icon);
  const hasJournal = Boolean(item.story || item.location || item.date || item.device || item.thoughts);
  const assetDir = "assetDir" in item ? item.assetDir : undefined;
  const images = assetDir ? getImages(assetDir) : [];

  return (
    <div className="p-6 lg:p-8">
      {images.length > 0 ? (
        <div className="mb-6 space-y-2">
          {images.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`${item.title} ${i + 1}`}
              className="w-full rounded-xl object-cover border border-border"
              style={{ maxHeight: "320px" }}
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
          ))}
        </div>
      ) : (
        <div
          className="w-full aspect-[16/9] rounded-xl flex items-center justify-center mb-6"
          style={{ backgroundColor: item.color }}
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: "rgba(255,255,255,0.4)" }}
          >
            <Icon size={32} className="text-txt-secondary" />
          </div>
        </div>
      )}

      <h2 className="text-lg font-semibold text-txt-primary mb-1">
        {item.title}
      </h2>
      <p className="text-xs text-txt-muted font-mono mb-4">{item.subtitle}</p>

      {hasJournal && (
        <div className="space-y-3 mb-6 p-4 rounded-xl bg-bg-secondary/50 border border-border">
          {"location" in item && item.location && <MetaRow label="Location" value={item.location} />}
          {"date" in item && item.date && <MetaRow label="Date" value={item.date} />}
          {"device" in item && item.device && <MetaRow label="Device" value={item.device} />}
        </div>
      )}

      <p className="text-sm text-txt-secondary leading-relaxed mb-6">
        {item.description}
      </p>

      {"story" in item && item.story && (
        <div className="mb-6">
          <h4 className="text-[10px] font-mono text-txt-muted uppercase tracking-widest mb-3">
            Story
          </h4>
          <p className="text-xs text-txt-secondary leading-relaxed italic">
            "{item.story}"
          </p>
        </div>
      )}

      {"thoughts" in item && item.thoughts && (
        <div className="mb-6 pl-3 border-l-2 accent-border-30">
          <p className="text-xs text-txt-muted italic leading-relaxed">
            {item.thoughts}
          </p>
        </div>
      )}

      {item.details.length > 0 && (
        <div className="mb-6">
          <h4 className="text-[10px] font-mono text-txt-muted uppercase tracking-widest mb-3">
            Details
          </h4>
          <div className="space-y-1.5">
            {item.details.map((d, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-txt-secondary">
                <span className="accent-text mt-px text-[10px] flex-shrink-0">▸</span>
                <span>{d}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {item.tags.length > 0 && (
        <div>
          <h4 className="text-[10px] font-mono text-txt-muted uppercase tracking-widest mb-3">
            Tags
          </h4>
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
        </div>
      )}
    </div>
  );
}
