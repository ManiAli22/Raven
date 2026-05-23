import { ArrowUpRight } from "lucide-react";

interface CTAProps {
  onOpenDrawer: () => void;
}

export default function CTA({ onOpenDrawer }: CTAProps) {
  return (
    <section className="cta-section">
      {/* Background glowing orb center blur */}
      <div className="cta-orb-glow" />

      <div className="cta-inner-panel reveal">
        <span className="section-label cta-accent-pill">Let's Build</span>
        <h2 className="cta-title">
          Have an idea? We'll turn it into a <br />
          <span className="text-gradient font-bold-ext">scalable SaaS product.</span>
        </h2>
        
        <p className="cta-subtitle">
          From concept strategies to technical compliance. Let's form a partnership and engineer a system designed to win.
        </p>

        {/* Action button triggers */}
        <div className="cta-actions">
          <button className="btn-primary btn-cta-main" onClick={onOpenDrawer}>
            Start a Project <ArrowUpRight size={16} />
          </button>
          <button className="btn-ghost btn-cta-sec" onClick={onOpenDrawer}>
            Book a Call
          </button>
        </div>
      </div>

      <style>{`
        .cta-section {
          background-color: var(--black);
          padding: 160px 60px;
          position: relative;
          text-align: center;
          overflow: hidden;
          z-index: 5;
        }

        /* Large blurred purple orb centered absolutely */
        .cta-orb-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 700px;
          height: 700px;
          background: radial-gradient(circle, rgba(124, 58, 237, 0.1) 0%, transparent 60%);
          filter: blur(40px);
          pointer-events: none;
          z-index: 1;
        }

        .cta-inner-panel {
          position: relative;
          z-index: 2;
          max-width: 900px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .cta-accent-pill {
          margin-bottom: 24px;
        }

        .cta-title {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(2.2rem, 5vw, 4rem);
          line-height: 1.1;
          letter-spacing: -0.03em;
          color: var(--text);
          margin-bottom: 24px;
        }

        .font-bold-ext {
          font-weight: 800;
        }

        .cta-subtitle {
          font-family: 'DM Sans', sans-serif;
          font-size: 1rem;
          color: var(--muted);
          max-width: 440px;
          line-height: 1.6;
          margin-bottom: 40px;
        }

        .cta-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .btn-cta-main {
          padding: 14px 32px;
          font-size: 0.95rem;
        }

        .btn-cta-sec {
          padding: 14px 32px;
          font-size: 0.95rem;
        }

        @media (max-width: 900px) {
          .cta-section {
            padding: 100px 24px;
          }

          .cta-actions {
            flex-direction: column;
            width: 100%;
            max-width: 280px;
            gap: 12px;
          }

          .cta-actions > * {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
