export default function Ornament({ align = "center" }: { align?: "center" | "left" }) {
  return (
    <div
      aria-hidden="true"
      className={`mb-3 flex items-center gap-2 text-[13px] tracking-[0.3em] text-marigold ${align === "center" ? "justify-center" : "justify-start"}`}
    >
      <span>✦</span>
      <span className="text-[15px]">❀</span>
      <span>✦</span>
    </div>
  );
}
