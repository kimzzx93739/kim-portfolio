import { playgroundItems } from "@/data";
import { useAppStore } from "@/store/useAppStore";
import ContentPreviewLayout from "@/components/ContentPreviewLayout";
import PlaygroundDetailPanel from "@/components/PlaygroundDetailPanel";

export default function PlaygroundPage() {
  const selectedId = useAppStore((s) => s.playgroundSelectedId);
  const selectItem = useAppStore((s) => s.selectPlaygroundItem);

  const selectedItem = playgroundItems.find((i) => i.id === selectedId) || null;

  return (
    <ContentPreviewLayout
      title="Playground"
      items={playgroundItems}
      selectedId={selectedId}
      onSelect={selectItem}
      renderItemPreview={() => <PlaygroundDetailPanel item={selectedItem} />}
    />
  );
}
