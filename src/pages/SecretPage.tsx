import { Lock } from "lucide-react";

export default function SecretPage() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center px-8">
      <Lock size={28} className="text-txt-muted/30 mb-4" />
      <h2 className="text-lg font-mono font-semibold text-txt-muted/45 mb-2 select-none">
        🔒 Secret
      </h2>
      <p className="text-sm text-txt-muted/40">
        Not Ready Yet.
      </p>
      <p className="text-[11px] text-txt-muted/30 font-mono mt-2">
        Coming Soon...
      </p>
    </div>
  );
}
