import { colors } from "../styles";

/**
 * Game over screen with stats summary and replay options.
 */
export default function GameOverScreen({
  timeLeft,
  score,
  bestStreak,
  avgTime,
  matchTimes,
  config,
  onPlayAgain,
  onGoToMenu,
}) {
  const stats = [
    { label: "Score", value: score, color: colors.gold },
    { label: "Best Streak", value: `${bestStreak}x`, color: colors.red },
    { label: "Avg Time", value: `${avgTime}s`, color: colors.blue },
    { label: "Matches", value: matchTimes.length, color: colors.green },
    { label: "Difficulty", value: config.label, color: colors.purple },
    { label: "Time Left", value: `${timeLeft}s`, color: colors.teal },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        padding: 24,
        gap: 24,
        animation: "slideUp 0.5s ease",
      }}
    >
      <h2
        style={{
          fontSize: 42,
          fontWeight: 800,
          letterSpacing: "-1px",
          background: "linear-gradient(135deg, #f39c12, #e74c3c)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {timeLeft <= 0 ? "Time's Up!" : "All Cards Matched!"}
      </h2>

      {/* Stats grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 20,
          background: colors.surface,
          borderRadius: 16,
          padding: 28,
          border: `1px solid ${colors.borderFaint}`,
          minWidth: 320,
        }}
      >
        {stats.map((stat, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: 11,
                color: colors.textDim,
                textTransform: "uppercase",
                letterSpacing: 1,
                marginBottom: 4,
              }}
            >
              {stat.label}
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, color: stat.color }}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Action buttons */}
      <div style={{ display: "flex", gap: 12 }}>
        <button
          onClick={onPlayAgain}
          style={{
            background: "linear-gradient(135deg, #f39c12, #e67e22)",
            border: "none",
            borderRadius: 12,
            padding: "14px 28px",
            color: "#fff",
            fontWeight: 700,
            fontSize: 16,
            cursor: "pointer",
            transition: "transform 0.2s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "scale(1.05)")
          }
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          Play Again
        </button>
        <button
          onClick={onGoToMenu}
          style={{
            background: "rgba(255,255,255,0.06)",
            border: `1px solid ${colors.border}`,
            borderRadius: 12,
            padding: "14px 28px",
            color: "#ccc",
            fontWeight: 600,
            fontSize: 16,
            cursor: "pointer",
          }}
        >
          Menu
        </button>
      </div>
    </div>
  );
}
