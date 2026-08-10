import "../css/hero.css";

export default function HeroBackground() {
  return (
    <div className="hero-bg" aria-hidden="true">
      <div className="grid" />
      <div className="glow" />

      <svg className="pipeline" viewBox="0 0 1600 900" fill="none">
        <path
          d="M0 650 C300 650 300 450 650 450 S1100 250 1600 250"
          stroke="#E5B04B"
          strokeWidth="2"
        />
      </svg>

      <img className="filter-left" src="/filters/filter-outline.svg" alt="" />
      <img className="filter-right" src="/filters/cartridge.svg" alt="" />
    </div>
  );
}
