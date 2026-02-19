/**
 * A burst of emoji particles radiating outward from a point.
 * Used as feedback when the player finds a correct match.
 *
 * Props:
 *   x, y   — screen coordinates of the burst origin
 *   emoji  — the emoji character to scatter
 *   active — whether the burst is currently visible
 */
export default function ParticleBurst({ x, y, emoji, active }) {
  if (!active) return null;

  const particles = Array.from({ length: 8 }, (_, i) => {
    const angle = (i / 8) * Math.PI * 2;
    return { angle, delay: i * 30 };
  });

  return (
    <div
      style={{
        position: "fixed",
        left: x,
        top: y,
        pointerEvents: "none",
        zIndex: 1000,
      }}
    >
      {particles.map((p, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            fontSize: 24,
            animation: `particleBurst 0.6s ease-out ${p.delay}ms forwards`,
            opacity: 0,
            transform: "translate(-50%, -50%)",
            "--dx": `${Math.cos(p.angle) * 80}px`,
            "--dy": `${Math.sin(p.angle) * 80}px`,
          }}
        >
          {emoji}
        </span>
      ))}
    </div>
  );
}
