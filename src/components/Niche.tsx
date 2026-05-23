import { Check, X as CloseIcon } from "lucide-react";

export default function Niche() {
  const primaryOfferings = [
    { title: "SaaS platforms & web apps", desc: "Enterprise readiness built from the first commit." },
    { title: "Dashboards & analytics systems", desc: "Data processing, sub-200ms queries, and elegant visual graphics." },
    { title: "Startup MVPs", desc: "Whiteboard to high-fidelity scaled launch in weeks." },
    { title: "AI-powered web apps", desc: "LLMs, vector databases, and custom agents integrated cleanly." },
    { title: "Internal business tools", desc: "Bespoke operations, databases, and admin setups built to streamline workflows." }
  ];

  const excludedOfferings = [
    "Basic brochure websites",
    "Low-budget freelance gigs",
    "Non-product engineering work"
  ];

  return (
    <section className="niche-section" id="niche">
      <div className="niche-container stagger-group">
        {/* Left Column - What We Do */}
        <div className="niche-column value-true reveal">
          <span className="niche-eyebrow eyebrow-do">What We Do</span>
          <h2 className="niche-title">Built for one thing. Done perfectly.</h2>
          <p className="niche-desc text-muted">
            We focus exclusively on SaaS product engineering. By narrowing our expertise, we deliver a standard of code and strategy that generalist agencies cannot match.
          </p>

          <div className="list-group">
            {primaryOfferings.map((item, index) => (
              <div key={index} className="niche-card check-card clickable">
                <div className="icon-container check-icon">
                  <span className="spark-marker">✦</span>
                </div>
                <div className="niche-card-text">
                  <h4 className="card-item-title">{item.title}</h4>
                  <p className="card-item-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - What We Don't Do */}
        <div className="niche-column value-false reveal">
          <span className="niche-eyebrow eyebrow-dont">What We Don't Do</span>
          <h2 className="niche-title dimmed-text">We say no to keep quality.</h2>
          <p className="niche-desc text-dimmed">
            To make sure our high standard remains flawless, we refuse work that falls outside our product boundaries. We are not a marketing agency.
          </p>

          <div className="list-group dimmed-group">
            {excludedOfferings.map((item, index) => (
              <div key={index} className="niche-card x-card dimmed-opacity">
                <div className="icon-container x-icon">
                  <span className="x-marker">✕</span>
                </div>
                <div className="niche-card-text">
                  <h4 className="card-item-title">{item}</h4>
                  <p className="card-item-desc">Refused. Out of specialization.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .niche-section {
          background-color: var(--deep);
          padding: 100px 60px;
          position: relative;
          z-index: 5;
        }

        .niche-container {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 100px;
          align-items: flex-start;
        }

        .niche-column {
          display: flex;
          flex-direction: column;
        }

        .niche-eyebrow {
          display: inline-flex;
          align-items: center;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-bottom: 20px;
        }

        .eyebrow-do {
          color: var(--neon);
        }

        .eyebrow-do::before {
          content: "";
          display: inline-block;
          width: 14px;
          height: 1px;
          background-color: var(--purple-light);
          margin-right: 8px;
        }

        .eyebrow-dont {
          color: var(--muted);
        }

        .eyebrow-dont::before {
          content: "";
          display: inline-block;
          width: 14px;
          height: 1px;
          background-color: var(--subtle);
          margin-right: 8px;
        }

        .niche-title {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 2.2rem;
          line-height: 1.15;
          letter-spacing: -0.02em;
          color: var(--text);
          margin-bottom: 20px;
        }

        .dimmed-text {
          color: var(--muted);
        }

        .niche-desc {
          font-size: 0.95rem;
          line-height: 1.6;
          margin-bottom: 40px;
        }

        .text-muted {
          color: var(--muted);
        }

        .text-dimmed {
          color: var(--subtle);
        }

        .list-group {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .niche-card {
          display: flex;
          align-items: flex-start;
          gap: 18px;
          background-color: var(--card);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 20px 24px;
          transition: transform 0.3s cubic-bezier(0.25, 0.8, 0.25, 1), border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .check-card:hover {
          transform: translateX(8px);
          border-color: var(--purple-light);
          box-shadow: 0 4px 20px rgba(124, 58, 237, 0.08);
        }

        .icon-container {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          font-size: 0.85rem;
          font-weight: bold;
        }

        .check-icon {
          background-color: var(--purple-dim);
          border: 1px solid rgba(167, 139, 250, 0.2);
        }

        .spark-marker {
          color: var(--neon);
          text-shadow: 0 0 6px var(--purple-light);
        }

        .x-icon {
          background-color: rgba(239, 68, 68, 0.04);
          border: 1px solid rgba(239, 68, 68, 0.15);
        }

        .x-marker {
          color: rgba(239, 68, 68, 0.6);
        }

        .niche-card-text {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }

        .card-item-title {
          font-family: 'Syne', sans-serif;
          font-weight: 600;
          font-size: 1rem;
          color: var(--text);
          margin-bottom: 4px;
        }

        .card-item-desc {
          font-size: 0.82rem;
          color: var(--muted);
          line-height: 1.4;
        }

        .dimmed-opacity {
          opacity: 0.5;
        }

        .dimmed-group .niche-card {
          background-color: rgba(15, 15, 24, 0.3);
          border-color: rgba(255, 255, 255, 0.02);
        }

        .dimmed-group .card-item-title {
          color: var(--muted);
        }

        .dimmed-group .card-item-desc {
          color: var(--subtle);
        }

        @media (max-width: 900px) {
          .niche-section {
            padding: 80px 24px;
          }

          .niche-container {
            grid-template-columns: 1fr;
            gap: 60px;
          }

          .check-card:hover {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
