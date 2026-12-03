import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";

export default function ThemeToggle() {
  const mode = useAppStore((s) => s.operatingMode);
  const setMode = useAppStore((s) => s.setOperatingMode);

  const isLibra = mode === "libra";

  return (
    <div className="px-4 py-3">
      <p className="text-[10px] font-mono text-txt-muted uppercase tracking-widest mb-2.5">
        Operating Mode
      </p>
      <div className="flex rounded-lg bg-bg-primary border border-border p-1">
        <button
          onClick={() => setMode("builder")}
          className={cn(
            "flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md text-xs font-mono font-medium transition-all duration-300",
            !isLibra
              ? "accent-bg accent-text border accent-border shadow-sm"
              : "text-txt-muted hover:text-txt-secondary"
          )}
        >
          INTJ
        </button>
        <button
          onClick={() => setMode("libra")}
          className={cn(
            "flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md text-xs font-mono font-medium transition-all duration-300",
            isLibra
              ? "accent-bg-10 accent-text accent-border-30 border shadow-sm"
              : "text-txt-muted hover:text-txt-secondary"
          )}
        >
          Libra
        </button>
      </div>
    </div>
  );
}
