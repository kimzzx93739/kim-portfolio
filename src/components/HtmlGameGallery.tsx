import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { getCover } from "@/data/assetManifest";
import type { HtmlGame } from "@/data";

const IMAGE_RE = /\.(png|jpe?g|gif|webp|svg)$/i;

function resolveSrc(game: HtmlGame) {
  if (game.demoUrl) return game.demoUrl;
  return `${game.folder.replace(/\/$/, "")}/index.html`;
}

function resolveCover(game: HtmlGame) {
  if (game.cover && IMAGE_RE.test(game.cover)) return game.cover;
  const scanned = getCover(game.folder.replace(/\/$/, ""));
  return scanned && IMAGE_RE.test(scanned) ? scanned : null;
}

interface HtmlGameGalleryProps {
  games: HtmlGame[];
}

export default function HtmlGameGallery({ games }: HtmlGameGalleryProps) {
  const [selectedId, setSelectedId] = useState(games[0]?.id ?? "");
  const [copied, setCopied] = useState(false);
  const active = games.find((g) => g.id === selectedId) ?? games[0];

  if (!active) return null;

  const isExternal = Boolean(active.demoUrl);
  const src = resolveSrc(active);
  const cover = resolveCover(active);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(src);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <div className="grid grid-cols-2 gap-2">
        {games.map((game) => {
          const isActive = game.id === active.id;
          const thumb = resolveCover(game);

          return (
            <button
              key={game.id}
              onClick={() => setSelectedId(game.id)}
              className={`text-left rounded-lg overflow-hidden border transition-all duration-200 ${
                isActive
                  ? "accent-bg-15 accent-border-20"
                  : "border-border hover:accent-border-20"
              }`}
            >
              <div className="aspect-[16/10] bg-bg-secondary flex items-center justify-center overflow-hidden">
                {thumb ? (
                  <img
                    src={thumb}
                    alt={game.title}
                    className="w-full h-full object-cover"
                    onError={(e) => { e.currentTarget.style.display = "none"; }}
                  />
                ) : (
                  <span className="text-[10px] font-mono text-txt-muted px-2 text-center">
                    {game.title}
                  </span>
                )}
              </div>
              <div className="px-2.5 py-2 bg-bg-secondary/40">
                <p className={`text-[11px] font-medium truncate ${isActive ? "accent-text" : "text-txt-primary"}`}>
                  {game.title}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <p className="text-[11px] text-txt-secondary leading-relaxed mt-3 mb-2">
        {active.description}
      </p>

      {isExternal ? (
        <div className="rounded-lg border border-border overflow-hidden">
          {cover && (
            <img
              src={cover}
              alt={active.title}
              className="w-full object-cover border-b border-border"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
          )}
          <div className="p-3 bg-bg-secondary/40">
            <p className="text-[10px] text-txt-muted mb-2 leading-relaxed">
              该页面不允许被嵌入预览，请复制链接后在新窗口打开：
            </p>
            <div className="flex items-center gap-2">
              <code className="flex-1 min-w-0 text-[10px] font-mono truncate bg-bg-primary border border-border rounded px-2 py-1.5 text-txt-secondary">
                {src}
              </code>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 px-2 py-1.5 rounded border border-border text-[10px] font-mono text-txt-secondary hover:accent-text hover:accent-border-20 transition-colors flex-shrink-0"
              >
                {copied ? <Check size={11} /> : <Copy size={11} />}
                {copied ? "已复制" : "复制"}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-lg border border-border overflow-hidden">
          <iframe
            key={active.id}
            src={src}
            className="w-full border-0"
            style={{ height: "500px" }}
            title={active.title}
          />
        </div>
      )}
    </div>
  );
}