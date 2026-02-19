import { DIFFICULTIES } from "../constants";
import { ToggleSwitch } from "../components";
import { colors } from "../styles";

/**
 * Main menu screen — title, difficulty selection, instructions,
 * and the rotation toggle.
 */
export default function MenuScreen({
  onStartGame,
  rotationEnabled,
  onToggleRotation,
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        padding: 24,
        gap: 32,
      }}
    >
      {/* Title */}
      <div style={{ textAlign: "center" }}>
        <h1
          style={{
            fontSize: 52,
            fontWeight: 800,
            letterSpacing: "-2px",
            background:
              "linear-gradient(135deg, #f39c12, #e74c3c, #9b59b6, #3498db)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: 8,
          }}
        >
          DOBBLE
        </h1>
        <p
          style={{
            color: colors.textDim,
            fontSize: 15,
            maxWidth: 380,
            margin: "0 auto",
            lineHeight: 1.6,
          }}
        >
          Two cards, one matching symbol. Find it before time runs out!
        </p>
      </div>

      {/* Difficulty buttons */}
      <div
        style={{
          display: "flex",
          gap: 16,
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {Object.entries(DIFFICULTIES).map(([key, val]) => (
          <button
            key={key}
            onClick={() => onStartGame(key)}
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1.5px solid rgba(255,255,255,0.1)",
              borderRadius: 16,
              padding: "24px 28px",
              color: colors.textPrimary,
              cursor: "pointer",
              transition: "all 0.25s ease",
              minWidth: 150,
              textAlign: "center",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.08)";
              e.currentTarget.style.borderColor = "rgba(243,156,18,0.4)";
              e.currentTarget.style.transform = "translateY(-4px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.04)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>
              {val.label}
            </div>
            <div style={{ fontSize: 13, color: colors.textMuted }}>
              {val.desc}
            </div>
            <div style={{ fontSize: 12, color: colors.textDim, marginTop: 4 }}>
              {val.n * val.n + val.n + 1} cards · {val.time}s
            </div>
          </button>
        ))}
      </div>

      {/* Instructions + rotation toggle */}
      <div
        style={{
          background: colors.surface,
          borderRadius: 12,
          padding: "16px 24px",
          border: `1px solid ${colors.borderFaint}`,
          maxWidth: 400,
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <p
          style={{
            fontSize: 13,
            color: colors.textMuted,
            margin: 0,
            lineHeight: 1.7,
          }}
        >
          <strong style={{ color: "#bbb" }}>How to play:</strong> Click the one
          symbol that appears on
          <strong style={{ color: colors.gold }}> both </strong> cards. Fast
          matches and streaks earn bonus points. Wrong clicks cost 2 seconds!
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
          }}
        >
          <ToggleSwitch
            enabled={rotationEnabled}
            onToggle={onToggleRotation}
            label="Rotate symbols (harder!)"
          />
        </div>
      </div>
    </div>
  );
}
