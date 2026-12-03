import { useMemo } from "react";
import {
  capabilities,
  getCapabilitiesByCategory,
  capabilityCategoryOrder,
  capabilityCategoryLabels,
} from "@/data";
import { useAppStore } from "@/store/useAppStore";
import CapabilityDetailPanel from "@/components/CapabilityDetailPanel";
import { cn } from "@/lib/utils";

function StarRating({ level }: { level: number }) {
  return (
    <span className="font-mono text-[10px] tracking-wider select-none">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < level ? "accent-text" : "text-border"}>
          ★
        </span>
      ))}
    </span>
  );
}

export default function CapabilityMapPage() {
  const selectedId = useAppStore((s) => s.capabilityMapSelectedId);
  const selectCapability = useAppStore((s) => s.selectCapability);

  const grouped = useMemo(() => getCapabilitiesByCategory(), []);

  const selectedCapability = useMemo(() => {
    if (!selectedId) return null;
    return capabilities.find((c) => c.id === selectedId) || null;
  }, [selectedId]);

  return (
    <div className="flex h-full">
      <div className="flex-1 overflow-y-auto border-r border-border">
        <div className="p-6 lg:p-8">
          <div className="space-y-6">
            {capabilityCategoryOrder.map((catId) => {
              const items = grouped[catId];
              if (items.length === 0) return null;
              return (
                <div key={catId}>
                  <h3 className="text-[10px] font-mono text-txt-muted uppercase tracking-widest mb-2">
                    {capabilityCategoryLabels[catId]}
                  </h3>
                  <div className="space-y-px">
                    {items.map((cap) => (
                      <button
                        key={cap.id}
                        onClick={() =>
                          selectCapability(
                            selectedId === cap.id ? null : cap.id
                          )
                        }
                        className={cn(
                          "w-full text-left px-3 py-2 rounded-md transition-all duration-150",
                          selectedId === cap.id
                            ? "accent-bg-5"
                            : "hover:bg-bg-secondary/50"
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={cn(
                              "text-[13px] transition-colors",
                              selectedId === cap.id
                                ? "accent-text"
                                : "text-txt-primary"
                            )}
                          >
                            {cap.name}
                          </span>
                          <StarRating level={cap.level} />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="w-[300px] flex-shrink-0 bg-bg-primary overflow-hidden hidden lg:block">
        <CapabilityDetailPanel capability={selectedCapability} />
      </div>
    </div>
  );
}
