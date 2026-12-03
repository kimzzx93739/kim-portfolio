import { beyondWorkItems } from "@/data";
import { useAppStore } from "@/store/useAppStore";
import ContentPreviewLayout from "@/components/ContentPreviewLayout";
import ContentPreviewPanel from "@/components/ContentPreviewPanel";

export default function LifePage() {
  const selectedId = useAppStore((s) => s.lifeSelectedId);
  const selectItem = useAppStore((s) => s.selectLifeItem);

  return (
    <ContentPreviewLayout
      title="Beyond Work"
      items={beyondWorkItems}
      selectedId={selectedId}
      onSelect={selectItem}
      renderItemPreview={(item) => <ContentPreviewPanel item={item} />}
    />
  );
}
