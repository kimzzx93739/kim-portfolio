import {
  X,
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
import { getPlaygroundMedia } from "@/data";
import type { PlaygroundItem, BeyondWorkItem, ContentItemType } from "@/data";
import { cn } from "@/lib/utils";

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

const focusTypes: ContentItemType[] = ["photo", "video", "game", "workflow"];

type ContentItem = PlaygroundItem | BeyondWorkItem;

interface ContentPreviewLayoutProps {
  title: string;
  items: ContentItem[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  renderItemPreview: (item: ContentItem) => React.ReactNode;
}

export default function ContentPreviewLayout({
  title,
  items,
  selectedId,
  onSelect,
  renderItemPreview,
}: ContentPreviewLayoutProps) {
  const focusedItem = items.find((i) => i.id === selectedId) || null;
  const isFocus = focusedItem !== null && focusTypes.includes(focusedItem.type as ContentItemType);
  const hasSelection = focusedItem !== null;

  return (
    <div className="flex h-full">
      <div
        className={cn(
          "overflow-y-auto border-r border-border flex-shrink-0 transition-all duration-300 ease-out",
          isFocus ? "w-[280px]" : "flex-1"
        )}
      >
        <div className={cn("transition-all duration-300", isFocus ? "p-4" : "p-6 lg:p-8")}>
          {!isFocus && (
            <header className="mb-6">
              <h2 className="text-xl font-semibold text-txt-primary mb-1">
                {title}
              </h2>
            </header>
          )}

          <div className={cn(
            "transition-all duration-300",
            isFocus ? "space-y-0" : "space-y-2"
          )}>
            {items.map((item) => {
              const isActive = selectedId === item.id;
              const Icon = getIcon(item.icon);

              if (isFocus) {
                return (
                  <button
                    key={item.id}
                    onClick={() => onSelect(isActive ? null : item.id)}
                    className={cn(
                      "w-full text-left px-3 py-2 rounded-md transition-all duration-150 flex items-center gap-2.5",
                      isActive
                        ? "accent-bg-5"
                        : "hover:bg-bg-secondary/50"
                    )}
                  >
                    <div
                      className="w-6 h-6 rounded flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: item.color + "40" }}
                    >
                      <Icon size={12} className="text-txt-muted" />
                    </div>
                    <span
                      className={cn(
                        "text-xs truncate transition-colors",
                        isActive ? "accent-text" : "text-txt-primary"
                      )}
                    >
                      {item.title}
                    </span>
                  </button>
                );
              }

              return (
                <button
                  key={item.id}
                  onClick={() => onSelect(item.id)}
                  className={cn(
                    "w-full text-left rounded-xl overflow-hidden transition-all duration-200 group",
                    isActive
                      ? "border accent-border-20"
                      : "border border-transparent hover:border-border-light"
                  )}
                >
                  <div
                    className="aspect-[16/7] flex items-center justify-center relative overflow-hidden"
                    style={{ backgroundColor: item.color }}
                  >
                    {(() => {
                      const { images, videos, pages: htmlPages } = getPlaygroundMedia(item);
                      const coverSrc = (item as PlaygroundItem).cover;
                      if (coverSrc) {
                        return (
                          <img
                            src={coverSrc}
                            alt={item.title}
                            className="w-full h-full object-cover"
                            onError={(e) => { e.currentTarget.style.display = "none"; }}
                          />
                        );
                      }
                      if (images.length > 0) {
                        return (
                          <img
                            src={images[0]}
                            alt={item.title}
                            className="w-full h-full object-cover"
                            onError={(e) => { e.currentTarget.style.display = "none"; }}
                          />
                        );
                      }
                      if (videos.length > 0) {
                        return (
                          <video
                            src={videos[0]}
                            className="w-full h-full object-cover"
                            muted
                            preload="metadata"
                          />
                        );
                      }
                      if (htmlPages.length > 0) {
                        return (
                          <iframe
                            src={htmlPages[0]}
                            className="w-full h-full border-0 pointer-events-none"
                            title={item.title}
                            sandbox=""
                          />
                        );
                      }
                      return (
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center"
                          style={{ backgroundColor: "rgba(255,255,255,0.4)" }}
                        >
                          <Icon
                            size={20}
                            className="text-txt-secondary group-hover:text-txt-primary transition-colors"
                          />
                        </div>
                      );
                    })()}
                  </div>
                  <div className="p-3 bg-bg-secondary/30">
                    <h4 className="text-sm font-medium text-txt-primary">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-txt-muted mt-0.5 truncate">
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden transition-all duration-300 ease-out flex-shrink-0",
          isFocus ? "flex-1" : "w-[300px]"
        )}
      >
        {hasSelection ? (
          <div className="h-full overflow-y-auto animate-fade-in" key={focusedItem!.id}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <h3 className="text-sm font-mono text-txt-secondary">
                {focusedItem!.title}
              </h3>
              <button
                onClick={() => onSelect(null)}
                className="p-1.5 rounded-lg text-txt-muted hover:text-txt-primary hover:bg-bg-secondary transition-colors"
              >
                <X size={14} />
              </button>
            </div>
            {renderItemPreview(focusedItem!)}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center px-8">
            <div className="w-12 h-12 rounded-xl bg-bg-secondary border border-border flex items-center justify-center mb-4">
              <span className="text-lg text-txt-muted">→</span>
            </div>
            <h3 className="text-sm font-medium text-txt-primary mb-1.5">
              Select {title}
            </h3>
            <p className="text-xs text-txt-muted leading-relaxed">
              Choose a work to preview.<br />
              The preview will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
