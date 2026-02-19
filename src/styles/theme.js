// ─── COLOR PALETTE ───
export const colors = {
  gold: "#f39c12",
  red: "#e74c3c",
  orange: "#e67e22",
  purple: "#9b59b6",
  blue: "#3498db",
  green: "#2ecc71",
  teal: "#1abc9c",
  magenta: "#💜",

  bgDark: "#080818",
  bgMid: "#0e0e24",
  bgLight: "#0a0a1a",

  textPrimary: "#e0e0e0",
  textMuted: "#888",
  textDim: "#666",
  textFaint: "#444",

  border: "rgba(255,255,255,0.1)",
  borderFaint: "rgba(255,255,255,0.06)",
  surface: "rgba(255,255,255,0.03)",
  surfaceHover: "rgba(255,255,255,0.08)",
};

// ─── SHARED LAYOUT STYLES ───
export const layout = {
  app: {
    minHeight: "100vh",
    background: `linear-gradient(160deg, ${colors.bgDark} 0%, ${colors.bgMid} 40%, ${colors.bgLight} 100%)`,
    color: colors.textPrimary,
    fontFamily: "'SF Pro Display', -apple-system, 'Segoe UI', sans-serif",
    overflow: "hidden",
    position: "relative",
  },

  centeredColumn: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    padding: 24,
  },
};
