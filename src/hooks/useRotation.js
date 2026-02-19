import { useState, useCallback } from "react";

/**
 * Simple toggle hook for the symbol rotation feature.
 * Defaults to off (symbols upright).
 */
export function useRotation(initialValue = false) {
  const [rotationEnabled, setRotationEnabled] = useState(initialValue);

  const toggleRotation = useCallback(() => {
    setRotationEnabled((prev) => !prev);
  }, []);

  return { rotationEnabled, toggleRotation };
}
