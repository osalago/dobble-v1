import { colors } from "../styles";

/**
 * A small iOS-style toggle switch.
 *
 * Props:
 *   enabled   — current boolean state
 *   onToggle  — callback to flip the state
 *   label     — text label next to the switch
 */
export default function ToggleSwitch({ enabled, onToggle, label }) {
  return (
    <label
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        cursor: "pointer",
        userSelect: "none",
      }}
    >
      <div
        onClick={onToggle}
        style={{
          width: 36,
          height: 20,
          borderRadius: 10,
          background: enabled ? colors.gold : "rgba(255,255,255,0.12)",
          position: "relative",
          transition: "background 0.25s ease",
          cursor: "pointer",
        }}
      >
        <div
          style={{
            width: 16,
            height: 16,
            borderRadius: "50%",
            background: "#fff",
            position: "absolute",
            top: 2,
            left: enabled ? 18 : 2,
            transition: "left 0.25s ease",
            boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
          }}
        />
      </div>
      <span
        style={{
          fontSize: 13,
          color: enabled ? colors.gold : colors.textMuted,
          transition: "color 0.25s",
        }}
      >
        {label}
      </span>
    </label>
  );
}
