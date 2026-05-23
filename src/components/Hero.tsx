import { ArrowRight, ChevronDown } from "lucide-react";

interface HeroProps {
  onOpenDrawer: () => void;
}

export default function Hero({ onOpenDrawer }: HeroProps) {
  return (
    <header className="hero-section" id="home">
      {/* Background Decorations (Absolute layers) */}
      <div className="decorations-container">
        {/* Animated Grid */}
        <div className="bg-grid-drift" />

        {/* 3 Floating Colored Orbs */}
        <div className="glow-orb orb-purple" />
        <div className="glow-orb orb-indigo" />
        <div className="glow-orb orb-neon" />

        {/* Faded Background Silhouette Vector Logo */}
        <div className="raven-silhouette-faded">
          <svg viewBox="0 0 100 100" className="raven-vector">
            <path
              d="M50 15 L62 42 L90 42 L67 58 L76 85 L50 68 L24 85 L33 58 L10 42 L38 42 Z"
              fill="var(--purple)"
              stroke="var(--purple-light)"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      </div>

      {/* Hero Core Content Panel */}
      <div className="hero-content">
        {/* Eyebrow Badge */}
        <div className="badge-eyebrow animate-fadeUp" style={{ animationDelay: "0s" }}>
          <span className="badge-dot" />
          <span className="badge-text" id="badge-studio-est">Premium SaaS Studio, Est. 2024</span>
        </div>

        {/* Brand Name Text Accent */}
        <h2 className="brand-display animate-fadeUp" style={{ animationDelay: "0.1s" }}>
          R<span className="purple-lambda">Λ</span>VEN
        </h2>

        {/* Primary Headline Title */}
        <h1 className="hero-headline animate-fadeUp" style={{ animationDelay: "0.2s" }}>
          We build premium SaaS systems that scale startups into products people rely on.
        </h1>

        {/* Descriptive Subtext */}
        <p className="hero-subtext animate-fadeUp" style={{ animationDelay: "0.3s" }}>
          From bold MVPs to enterprise-grade dashboards, engineered for performance, built to last.
        </p>

        {/* Action Triggers */}
        <div className="hero-actions animate-fadeUp" style={{ animationDelay: "0.4s" }}>
          <button className="btn-primary" onClick={onOpenDrawer} id="start-project-hero-btn">
            Start a Project <ArrowRight size={16} />
          </button>
          <a href="#projects" className="btn-ghost" id="view-work-hero-btn">
            View Our Work
          </a>
        </div>
      </div>

      {/* Cued Scroll Indicator */}
      <div className="scroll-hint-container">
        <span className="scroll-text">SCROLL</span>
        <div className="scroll-indicator-line" />
      </div>

      <style>{`
        .hero-section {
          min-height: 100vh;
          width: 100%;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 140px 24px 80px;
          overflow: hidden;
          background-color: var(--black);
        }

        .decorations-container {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 1;
        }

        /* 2D Line Grid Drift Pattern */
        .bg-grid-drift {
          position: absolute;
          inset: -10%;
          width: 120%;
          height: 120%;
          background-image: 
            linear-gradient(to right, rgba(124, 58, 237, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(124, 58, 237, 0.04) 1px, transparent 1px);
          background-size: 80px 80px;
          mask-image: radial-gradient(circle, rgba(0, 0, 0, 1) 20%, rgba(0, 0, 0, 0) 80%);
          -webkit-mask-image: radial-gradient(circle, rgba(0, 0, 0, 1) 20%, rgba(0, 0, 0, 0) 80%);
          animation: gridDrift 20s infinite alternate linear;
        }

        /* Ambient Blob Orbs */
        .glow-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(140px);
          opacity: 0.12;
          mix-blend-mode: screen;
          animation: orbFloat 8s infinite alternate ease-in-out;
        }

        .orb-purple {
          width: 600px;
          height: 600px;
          background-color: var(--purple);
          top: -100px;
          left: 50%;
          transform: translateX(-50%);
        }

        .orb-indigo {
          width: 400px;
          height: 400px;
          background-color: var(--indigo);
          bottom: 10%;
          left: 5%;
          animation-delay: -2s;
        }

        .orb-neon {
          width: 300px;
          height: 300px;
          background-color: var(--neon);
          bottom: 5%;
          right: 5%;
          animation-delay: -4s;
        }

        /* Center Raven Silhouette Pulse */
        .raven-silhouette-faded {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 70vw;
          max-width: 800px;
          height: auto;
          opacity: 0.06;
          mix-blend-mode: screen;
          filter: blur(8px);
          animation: ravenPulse 6s infinite alternate ease-in-out;
        }

        .raven-vector {
          width: 100%;
          height: auto;
        }

        /* Component Content Layer */
        .hero-content {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          max-width: 1100px;
          margin-top: 20px;
        }

        .badge-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 8px 16px;
          background: rgba(124, 58, 237, 0.05);
          border: 1px solid rgba(167, 139, 250, 0.15);
          border-radius: 9999px;
          margin-bottom: 24px;
        }

        .badge-dot {
          width: 6px;
          height: 6px;
          background-color: var(--neon);
          border-radius: 50%;
          box-shadow: 0 0 8px var(--neon);
          animation: pulse 2s infinite;
        }

        .badge-text {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          color: var(--neon);
          font-weight: 500;
          letter-spacing: 0.05em;
        }

        .brand-display {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(4rem, 13vw, 10rem);
          letter-spacing: -0.04em;
          line-height: 0.85;
          margin-bottom: 24px;
          background: linear-gradient(135deg, #ffffff 10%, var(--purple-light) 40%, var(--purple) 70%, var(--indigo) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .brand-display .purple-lambda {
          color: var(--purple-light);
          -webkit-text-fill-color: var(--purple-light);
        }

        .hero-headline {
          font-family: 'Syne', sans-serif;
          font-weight: 600;
          font-size: clamp(1.2rem, 3.2vw, 2.2rem);
          max-width: 800px;
          color: #ffffff;
          line-height: 1.25;
          margin-bottom: 24px;
          letter-spacing: -0.01em;
        }

        .hero-subtext {
          font-family: 'DM Sans', sans-serif;
          font-weight: 300;
          font-size: clamp(0.95rem, 1.8vw, 1.1rem);
          color: var(--muted);
          max-width: 580px;
          line-height: 1.6;
          margin-bottom: 40px;
        }

        .hero-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
        }

        /* Staggered CSS Animation Setup */
        .animate-fadeUp {
          opacity: 0;
          animation: fadeUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        /* Cue Indicator */
        .scroll-hint-container {
          position: absolute;
          bottom: 30px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          z-index: 2;
          pointer-events: none;
        }

        .scroll-text {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.65rem;
          color: var(--muted);
          letter-spacing: 0.15em;
        }

        .scroll-indicator-line {
          width: 1px;
          height: 40px;
          background: linear-gradient(to bottom, var(--purple) 0%, transparent 100%);
          transform-origin: top;
          animation: scrollAnim 2s infinite ease-in-out;
        }

        @media (max-width: 900px) {
          .hero-section {
            padding: 120px 24px 60px;
          }

          .hero-actions {
            flex-direction: column;
            width: 100%;
            max-width: 320px;
            gap: 12px;
          }

          .hero-actions > * {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </header>
  );
}
