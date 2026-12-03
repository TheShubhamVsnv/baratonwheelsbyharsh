// Rising sparks behind the hero text. Positions are fixed (not random) so prerendering stays stable.
const colors = ["#ff4d8d", "#ff8a00", "#ffd27a", "#ffb3cf"];

const sparks = Array.from({ length: 22 }, (_, i) => {
  const seed = (i * 7919) % 101;
  return {
    left: `${(i * 37 + 11) % 100}%`,
    size: 2 + (seed % 4),
    t: `${7 + (seed % 7)}s`,
    d: `${-((i * 1.3) % 9).toFixed(1)}s`,
    dx: `${((seed % 9) - 4) * 12}px`,
    c: colors[i % colors.length],
  };
});

export default function HeroSparks() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {sparks.map((s, i) => (
        <span
          key={i}
          className="spark"
          style={{
            left: s.left,
            width: s.size,
            height: s.size,
            ["--t" as string]: s.t,
            ["--d" as string]: s.d,
            ["--dx" as string]: s.dx,
            ["--c" as string]: s.c,
          }}
        />
      ))}
    </div>
  );
}
