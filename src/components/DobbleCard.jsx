import { useState, useEffect, useRef, useMemo } from "react";
import { ALL_SYMBOLS } from "../constants";
import { generatePositions } from "../utils";

/**
 * A circular Dobble card that displays emoji symbols at randomised
 * positions and (optionally) rotations.
 *
 * Props:
 *   symbols          — array of symbol indices on this card
 *   onSymbolClick    — callback(symbolIdx) when a symbol is clicked
 *   cardSeed         — seed for deterministic position layout
 *   size             — diameter in px (default 280)
 *   disabled         — if true, clicks are ignored (center card)
 *   isCenter         — visual variant (gold border vs purple)
 *   flipKey          — increment to trigger a flip animation
 *   rotationEnabled  — whether symbols are randomly rotated
 */
export default function DobbleCard({
  symbols,
  onSymbolClick,
  cardSeed,
  size = 280,
  disabled = false,
  isCenter = false,
  flipKey,
  rotationEnabled = true,
}) {
  const positions = useMemo(
    () => generatePositions(symbols.length, cardSeed),
    [symbols.length, cardSeed]
  );

  const [flipping, setFlipping] = useState(false);
  const [displaySymbols, setDisplaySymbols] = useState(symbols);
  const prevFlipKey = useRef(flipKey);

  useEffect(() => {
    if (flipKey !== prevFlipKey.current) {
      setFlipping(true);
      const t = setTimeout(() => {
        setDisplaySymbols(symbols);
        setFlipping(false);
      }, 200);
      prevFlipKey.current = flipKey;
      return () => clearTimeout(t);
    } else {
      setDisplaySymbols(symbols);
    }
  }, [flipKey, symbols]);

  const baseFontSize = size < 200 ? 20 : 28;

  const rot = (deg) => (rotationEnabled ? ` rotate(${deg}deg)` : "");

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: isCenter
          ? "radial-gradient(circle at 35% 35%, #1e1e3a, #12122a 70%)"
          : "radial-gradient(circle at 35% 35%, #2a1a3a, #1a1230 70%)",
        border: `3px solid ${isCenter ? "rgba(243,156,18,0.4)" : "rgba(155,89,182,0.4)"}`,
        position: "relative",
        boxShadow: isCenter
          ? "0 0 40px rgba(243,156,18,0.15), inset 0 0 60px rgba(0,0,0,0.3)"
          : "0 0 40px rgba(155,89,182,0.15), inset 0 0 60px rgba(0,0,0,0.3)",
        transition: "transform 0.3s ease",
        transform: flipping
          ? "rotateY(90deg) scale(0.95)"
          : "rotateY(0deg) scale(1)",
        perspective: 600,
        userSelect: "none",
      }}
    >
      {displaySymbols.map((symbolIdx, i) => {
        const pos = positions[i];
        if (!pos) return null;
        const fontSize = baseFontSize * pos.scale;
        return (
          <span
            key={`${symbolIdx}-${i}`}
            onClick={() => !disabled && onSymbolClick && onSymbolClick(symbolIdx)}
            style={{
              position: "absolute",
              left: `${pos.x * 100}%`,
              top: `${pos.y * 100}%`,
              transform: `translate(-50%, -50%)${rot(pos.rotation)}`,
              fontSize,
              cursor: disabled ? "default" : "pointer",
              transition: "transform 0.15s ease, filter 0.15s ease",
              filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))",
              zIndex: 2,
              lineHeight: 1,
            }}
            onMouseEnter={(e) => {
              if (!disabled) {
                e.target.style.transform = `translate(-50%, -50%)${rot(pos.rotation)} scale(1.35)`;
                e.target.style.filter =
                  "drop-shadow(0 4px 12px rgba(255,255,255,0.3))";
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = `translate(-50%, -50%)${rot(pos.rotation)}`;
              e.target.style.filter =
                "drop-shadow(0 2px 4px rgba(0,0,0,0.5))";
            }}
          >
            {ALL_SYMBOLS[symbolIdx] || "❓"}
          </span>
        );
      })}

      {/* Inner ring decoration */}
      <div
        style={{
          position: "absolute",
          inset: 8,
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.05)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
