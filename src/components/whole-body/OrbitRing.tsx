/** Decorative, endlessly rotating orbit rings behind the portrait. Purely visual. */
export function OrbitRing() {
  return (
    <div data-orbit-wrap className="pointer-events-none absolute inset-0" aria-hidden="true">
      <svg
        data-orbit="slow"
        viewBox="0 0 400 400"
        className="absolute inset-0 h-full w-full will-change-transform"
      >
        <circle
          cx="200"
          cy="200"
          r="186"
          fill="none"
          stroke="var(--gold)"
          strokeOpacity="0.55"
          strokeWidth="0.6"
          strokeDasharray="1 7"
        />
      </svg>
      <svg
        data-orbit="fast"
        viewBox="0 0 400 400"
        className="absolute inset-0 h-full w-full will-change-transform"
      >
        <circle
          cx="200"
          cy="200"
          r="168"
          fill="none"
          stroke="var(--sage)"
          strokeOpacity="0.35"
          strokeWidth="0.8"
          strokeDasharray="26 210"
          strokeLinecap="round"
        />
        <circle cx="368" cy="200" r="3" fill="var(--gold)" />
        <circle cx="32" cy="200" r="2" fill="var(--sage)" />
      </svg>
      <svg
        data-orbit="dots"
        viewBox="0 0 400 400"
        className="absolute inset-0 h-full w-full will-change-transform"
      >
        {Array.from({ length: 36 }).map((_, i) => {
          const a = (i / 36) * Math.PI * 2;
          return (
            <circle
              key={i}
              cx={200 + Math.cos(a) * 196}
              cy={200 + Math.sin(a) * 196}
              r={i % 6 === 0 ? 1.8 : 0.7}
              fill="var(--sage)"
              fillOpacity={i % 6 === 0 ? 0.7 : 0.3}
            />
          );
        })}
      </svg>
    </div>
  );
}
