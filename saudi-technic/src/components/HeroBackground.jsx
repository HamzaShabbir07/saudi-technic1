import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { RED } from "./shared-data";

const PARTICLE_LINE_COLOR = "#0f0f0f"; // darker yellow, scoped to this component only

export default function HeroBackground({ id = "hero-particles" }) {
  const [init, setInit] = useState(false);

  // Runs once per app lifetime
  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

  const options = useMemo(
    () => ({
      background: {
        color: { value: "transparent" }, // let the section's #FAF7F0 bg show through
      },
      fullScreen: { enable: false }, // keeps it inside the container, not the whole viewport
      fpsLimit: 120,
      interactivity: {
        events: {
          onClick: { enable: true, mode: "repulse" },
          onHover: { enable: true, mode: "grab" },
        },
        modes: {
          push: { distance: 200, duration: 15 },
          grab: { distance: 180, links: { opacity: 0.5 } },
        },
      },
      particles: {
        color: { value: RED },
        links: {
          color: PARTICLE_LINE_COLOR,
          distance: 150,
          enable: true,
          opacity: 0.3,
          width: 2,
        },
        move: {
          direction: "none",
          enable: true,
          outModes: { default: "bounce" },
          random: true,
          speed: 0.8,
          straight: false,
        },
        number: {
          density: { enable: true, width: 1200, height: 800 },
          value: 70,
        },
        opacity: { value: 0.8 },
        shape: { type: "circle" },
        size: { value: { min: 3, max: 6 } },
      },
      detectRetina: true,
    }),
    []
  );

  if (!init) return null;

  return (
    <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
      <Particles id={id} options={options} />
    </div>
  );
}