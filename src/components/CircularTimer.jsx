import { colors } from "../styles";

/**
 * A circular countdown timer with an animated SVG ring.
 *
 * Props:
 *   timeLeft  — seconds remaining
 *   totalTime — total seconds for full ring
 */
export default function CircularTimer({ timeLeft, totalTime }) {
  const stroke =
    timeLeft < 10 ? colors.red : timeLeft < 30 ? colors.gold : colors.green;

  return (
    <div
      style={{
        width: 72,
        height: 72,
        borderRadius: "50%",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg
        width={72}
        height={72}
        style={{ position: "absolute", transform: "rotate(-90deg)" }}
      >
        <circle
          cx={36}
          cy={36}
          r={30}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={4}
        />
        <circle
          cx={36}
          cy={36}
          r={30}
          fill="none"
          stroke={stroke}
          strokeWidth={4}
          strokeDasharray={`${(timeLeft / totalTime) * 188.5} 188.5`}
          strokeLinecap="round"
          style={{
            transition: "stroke-dasharray 1s linear, stroke 0.5s",
          }}
        />
      </svg>
      <span
        style={{
          fontSize: 20,
          fontWeight: 700,
          zIndex: 1,
          color: timeLeft < 10 ? colors.red : colors.textPrimary,
        }}
      >
        {timeLeft}
      </span>
    </div>
  );
}
