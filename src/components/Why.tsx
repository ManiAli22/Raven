export default function Why() {
  const reasons = [
    {
      num: "01",
      title: "Product-First Mindset",
      body: "We don't just translate code. We think like founders. We analyze customer journeys, challenge assumptions, and ensure we build components that deliver actual usage values."
    },
    {
      num: "02",
      title: "Engineering Excellence",
      body: "We avoid boilerplate shortcuts. Our codebases are written in structured, fully typed modular patterns, guaranteeing they can sustain rigorous growth without needing complete rewrites."
    },
    {
      num: "03",
      title: "Startup-Speed Execution",
      body: "We understand that speed is life for early stage companies. We compress development times through dedicated full-focus sprints, launching bold MVPs inside weeks."
    },
    {
      num: "04",
      title: "Scalability by Design",
      body: "From sub-200ms API endpoints to efficient indexing caches, we build for high-throughput concurrency, so your platform runs efficiently even during massive usage spikes."
    },
    {
      num: "05",
      title: "Quality Over Volume",
      body: "We strictly limit our active clientele slots. By taking on only two projects at a time, we give each startup the direct undivided engineering attention of our senior founders."
    },
    {
      num: "06",
      title: "Full Transparency",
      body: "No black holes, no hidden blockages. You get direct real-time access to our git commits, progress logs, task queues, and open Slack collaboration channels."
    }
  ];

  return (
    <section className="why-section" id="why">
      <div className="section-header reveal">
        <span className="section-label">Philosophy</span>
        <h2 className="section-title">Why founders choose RΛVEN.</h2>
        <div className="why-subtitle">We believe software should be built with extreme care. Here are the core values running in our systems.</div>
      </div>

      <div className="why-grid stagger-group">
        {reasons.map((reason) => (
          <div key={reason.num} className="reason-card reveal clickable">
            {/* Massive low opacity background number */}
            <div className="card-number">{reason.num}</div>

            <h3 className="reason-card-title">{reason.title}</h3>
            <p className="reason-card-body">{reason.body}</p>
          </div>
        ))}
      </div>

      <style>{`
        .why-section {
          background-color: var(--deep);
          padding: 120px 60px;
          position: relative;
          z-index: 5;
        }

        .why-subtitle {
          font-size: 1rem;
          color: var(--muted);
          max-width: 500px;
          line-height: 1.6;
        }

        .why-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        /* Philosophy card */
        .reason-card {
          position: relative;
          background-color: var(--card);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 32px;
          overflow: hidden;
          text-align: left;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease, background-color 0.4s ease, box-shadow 0.4s ease;
        }

        /* Large background number badge */
        .card-number {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 3rem;
          color: rgba(124, 58, 237, 0.04);
          position: absolute;
          top: 16px;
          right: 24px;
          line-height: 1;
          user-select: none;
          transition: color 0.3s;
        }

        /* Hover glows */
        .reason-card:hover {
          transform: translateY(-6px);
          border-color: rgba(124, 58, 237, 0.25);
          background-color: rgba(124, 58, 237, 0.02);
          box-shadow: 0 8px 24px rgba(124, 58, 237, 0.03);
        }

        .reason-card:hover .card-number {
          color: rgba(167, 139, 250, 0.08);
          transform: scale(1.05);
        }

        .reason-card-title {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 1.1rem;
          color: var(--text);
          margin-bottom: 12px;
          letter-spacing: -0.01em;
          position: relative;
          z-index: 2;
        }

        .reason-card-body {
          font-size: 0.87rem;
          color: var(--muted);
          line-height: 1.5;
          position: relative;
          z-index: 2;
        }

        @media (max-width: 900px) {
          .why-section {
            padding: 80px 24px;
          }

          .why-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .reason-card:hover {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
