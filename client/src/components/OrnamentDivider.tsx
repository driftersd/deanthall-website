/* =============================================================
   DEAN T. HALL — APPALACHIAN NOIR
   OrnamentDivider.tsx — Gold ornamental section separator
   ============================================================= */

interface OrnamentDividerProps {
  symbol?: string;
  className?: string;
}

export default function OrnamentDivider({
  symbol = "◆",
  className = "",
}: OrnamentDividerProps) {
  return (
    <div className={`ornament-divider my-12 ${className}`}>
      <span
        className="text-[oklch(0.72_0.12_75)] text-xs"
        style={{ fontFamily: "serif" }}
      >
        {symbol}
      </span>
    </div>
  );
}
