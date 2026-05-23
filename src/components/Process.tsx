export default function Process() {
  const steps = [
    {
      num: "01",
      title: "Discovery & Strategy",
      desc: "We analyze your business context, define the precise technical requirements, extract product loopholes, and map out a bulletproof strategy to build the fastest roadmap to launch."
    },
    {
      num: "02",
      title: "UI/UX Design",
      desc: "We design a high-fidelity visual product which aligns with standard Swiss-modern display styles, balancing heavy display typography, precise content spacing, and flawless responsive layouts."
    },
    {
      num: "03",
      title: "Full Stack Development",
      desc: "We write clean, composable TypeScript code. We implement lightning-fast backend routines, configure caches, map strict database indices, and construct lightweight responsive client states."
    },
    {
      num: "04",
      title: "Scaling & Optimization",
      desc: "We execute deep stress testing. We optimize query executions, minify client-side bundles, optimize static media delivery, and implement cache stores to process heavy peaks reliably."
    },
    {
      num: "05",
      title: "Deployment & Support",
      desc: "We publish your application to AWS/Cloud Run infrastructures with automatic zero-downtime deployment workflows. We provide continuous SLAs, maintenance logs, and active support."
    }
  ];

  return (
    <section className="process-section" id="process">
      <div className="process-header reveal">
        <span className="section-label">Process</span>
        <h2 className="section-title">How we build things.</h2>
        <p className="process-subtitle">From vision to deployment, we implement clean guidelines to achieve predictable launch times and high engineering quality.</p>
      </div>

      <div className="timeline-container stagger-group">
        {/* Timeline left gradient line */}
        <div className="timeline-line-decorator" />

        {steps.map((step) => (
          <div key={step.num} className="timeline-step reveal">
            {/* Left circle numbered badge */}
            <div className="timeline-badge-container">
              <div className="number-circle">{step.num}</div>
            </div>

            {/* Right card container details */}
            <div className="process-card clickable">
              <h3 className="process-card-title">{step.title}</h3>
              <p className="process-card-desc">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .process-section {
          background-color: var(--black);
          padding: 120px 60px;
          position: relative;
          z-index: 5;
        }

        .process-header {
          max-width: 1200px;
          margin: 0 auto 60px;
          text-align: left;
        }

        .process-subtitle {
          font-size: 1rem;
          color: var(--muted);
          max-width: 500px;
          line-height: 1.6;
        }

        /* Timeline Structural layout */
        .timeline-container {
          max-width: 900px;
          margin: 0 auto;
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 40px;
        }

        .timeline-line-decorator {
          position: absolute;
          top: 0;
          left: 28px;
          width: 1px;
          height: 100%;
          background: linear-gradient(to bottom, var(--purple) 0%, rgba(124, 58, 237, 0.4) 60%, transparent 100%);
          z-index: 1;
        }

        .timeline-step {
          display: flex;
          align-items: flex-start;
          gap: 40px;
          position: relative;
          z-index: 2;
        }

        /* Circle numbered badge */
        .timeline-badge-container {
          width: 56px;
          height: 56px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .number-circle {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background-color: var(--black);
          border: 1px solid var(--purple);
          font-family: 'JetBrains Mono', monospace;
          font-weight: 500;
          font-size: 1.1rem;
          color: var(--neon);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          box-shadow: 0 0 10px rgba(124, 58, 237, 0.1);
        }

        /* Right card contents */
        .process-card {
          flex-grow: 1;
          background-color: var(--card);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 24px 28px;
          text-align: left;
          transition: transform 0.3s cubic-bezier(0.25, 0.8, 0.25, 1), border-color 0.3s ease, box-shadow 0.3s ease;
        }

        /* Hover interactions */
        .timeline-step:hover .number-circle {
          transform: scale(1.1);
          border-color: var(--neon);
          box-shadow: 0 0 20px var(--border-glow);
          color: #ffffff;
        }

        .process-card:hover {
          transform: translateX(6px);
          border-color: rgba(124, 58, 237, 0.3);
          box-shadow: 0 5px 20px rgba(124, 58, 237, 0.05);
        }

        .process-card-title {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 1.15rem;
          color: var(--text);
          margin-bottom: 8px;
        }

        .process-card-desc {
          font-size: 0.86rem;
          color: var(--muted);
          line-height: 1.5;
        }

        @media (max-width: 900px) {
          .process-section {
            padding: 80px 24px;
          }

          .timeline-line-decorator {
            left: 20px;
          }

          .timeline-badge-container {
            width: 40px;
            height: 40px;
          }

          .number-circle {
            width: 40px;
            height: 40px;
            font-size: 0.95rem;
          }

          .timeline-step {
            gap: 20px;
          }

          .process-card {
            padding: 20px;
          }

          .process-card:hover {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
