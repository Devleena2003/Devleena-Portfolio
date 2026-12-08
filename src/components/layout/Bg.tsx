// src/components/layout/BackgroundAnimation.tsx
// Starfield behind the terminal window. Loaded lazily (CLI mode only).

import { useCallback, useMemo } from "react";
import Particles from "react-tsparticles";
import type { Engine } from "tsparticles-engine";
import { loadStarsPreset } from "tsparticles-preset-stars";

const BackgroundAnimation = () => {
  // This memoized function will be passed to the Particles component
  const particlesInit = useCallback(async (engine: Engine) => {
    // The loadStarsPreset function is what sets up the starry background
    await loadStarsPreset(engine);
  }, []);

  // Memoize the options object to prevent unnecessary re-renders
  const particlesOptions = useMemo(
    () => ({
      preset: "stars",
      background: { color: { value: "transparent" } },
      // Stay inside the parent instead of covering the whole window
      fullScreen: { enable: false },
      fpsLimit: 30,
      particles: {
        number: { value: 60 },
        color: { value: "#bca9ff" },
        size: { value: { min: 0.5, max: 1.8 } },
        move: { speed: 0.15 },
      },
    }),
    []
  );

  return (
    <Particles
      id="tsparticles"
      className="pointer-events-none absolute inset-0"
      init={particlesInit}
      options={particlesOptions}
    />
  );
};

export default BackgroundAnimation;
