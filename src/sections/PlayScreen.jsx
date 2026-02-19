import { DobbleCard, CircularTimer, ToggleSwitch } from "../components";
import { colors } from "../styles";

/**
 * The active gameplay screen.
 *
 * Displays the top HUD (score, timer, cards remaining, streak),
 * the two face-up cards, and the bottom controls.
 */
export default function PlayScreen({
  // Game state
  centerCard,
  playerCard,
  score,
  streak,
  timeLeft,
  config,
  cardsRemaining,
  correctFlash,
  wrongFlash,

  // Card display
  cardSeedCenter,
  cardSeedPlayer,
  flipKeyCenter,
  flipKeyPlayer,
  rotationEnabled,

  // Actions
  onSymbolClick,
  onGoToMenu,
  onToggleRotation,
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "16px 16px 24px",
        gap: 12,
        minHeight: "100vh",
      }}
    >
      {/* ── Top bar / HUD ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          maxWidth: 640,
          padding: "8px 0",
        }}
      >
        <button
          onClick={onGoToMenu}
          style={{
            background: "rgba(255,255,255,0.06)",
            border: `1px solid ${colors.border}`,
            borderRadius: 8,
            padding: "6px 14px",
            color: colors.textMuted,
            cursor: "pointer",
            fontSize: 13,
          }}
        >
          ← Menu
        </button>

        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          {/* Score */}
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: 11,
                color: colors.textDim,
                textTransform: "uppercase",
                letterSpacing: 1,
              }}
            >
              Score
            </div>
            <div
              style={{
                fontSize: 28,
                fontWeight: 800,
                color: colors.gold,
                animation:
                  correctFlash !== null ? "countPop 0.3s ease" : "none",
              }}
            >
              {score}
            </div>
          </div>

          {/* Timer */}
          <CircularTimer timeLeft={timeLeft} totalTime={config.time} />

          {/* Cards remaining */}
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: 11,
                color: colors.textDim,
                textTransform: "uppercase",
                letterSpacing: 1,
              }}
            >
              Cards
            </div>
            <div
              style={{ fontSize: 28, fontWeight: 800, color: colors.purple }}
            >
              {cardsRemaining}
            </div>
          </div>
        </div>

        {/* Streak indicator */}
        {streak >= 2 ? (
          <div
            style={{
              background:
                "linear-gradient(135deg, rgba(243,156,18,0.15), rgba(231,76,60,0.15))",
              borderRadius: 8,
              padding: "4px 12px",
              border: "1px solid rgba(243,156,18,0.3)",
              animation: "pulseGlow 1.5s ease infinite",
            }}
          >
            <span
              style={{ fontSize: 13, fontWeight: 700, color: colors.gold }}
            >
              🔥 {streak}x
            </span>
          </div>
        ) : (
          <div style={{ width: 60 }} />
        )}
      </div>

      {/* ── Wrong-click flash overlay ── */}
      {wrongFlash && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(231,76,60,0.15)",
            pointerEvents: "none",
            zIndex: 100,
            animation: "shake 0.3s ease",
          }}
        />
      )}

      {/* ── Card area ── */}
      <div
        style={{
          display: "flex",
          gap: 32,
          alignItems: "center",
          justifyContent: "center",
          flexWrap: "wrap",
          flex: 1,
          padding: "8px 0",
        }}
      >
        {/* Center card */}
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontSize: 11,
              color: colors.gold,
              textTransform: "uppercase",
              letterSpacing: 2,
              marginBottom: 8,
              fontWeight: 600,
            }}
          >
            Center Card
          </div>
          {centerCard && (
            <DobbleCard
              symbols={centerCard}
              cardSeed={cardSeedCenter}
              size={260}
              disabled
              isCenter
              flipKey={flipKeyCenter}
              rotationEnabled={rotationEnabled}
            />
          )}
        </div>

        {/* VS divider */}
        <div
          style={{
            fontSize: 28,
            fontWeight: 800,
            color: "rgba(255,255,255,0.08)",
            letterSpacing: 2,
          }}
        >
          VS
        </div>

        {/* Player card */}
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontSize: 11,
              color: colors.purple,
              textTransform: "uppercase",
              letterSpacing: 2,
              marginBottom: 8,
              fontWeight: 600,
            }}
          >
            Your Card
          </div>
          {playerCard && (
            <DobbleCard
              symbols={playerCard}
              onSymbolClick={onSymbolClick}
              cardSeed={cardSeedPlayer}
              size={260}
              flipKey={flipKeyPlayer}
              rotationEnabled={rotationEnabled}
            />
          )}
        </div>
      </div>

      {/* ── Bottom controls ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
        }}
      >
        <div style={{ fontSize: 12, color: colors.textFaint }}>
          Click the matching symbol on{" "}
          <span style={{ color: colors.purple }}>your card</span>
        </div>
        <ToggleSwitch
          enabled={rotationEnabled}
          onToggle={onToggleRotation}
          label="Rotate symbols"
        />
      </div>
    </div>
  );
}
