import { Hexagon, Database, Play, Cpu, Server, Zap } from "lucide-react";

export default function Services() {
  const servicesData = [
    {
      id: "saas-dev",
      title: "SaaS Product Development",
      description: "End-to-end engineering of premium software. We structure secure multi-tenant architectures, handle integrations, payments, subscription engines, and build robust interfaces.",
      tag: "FLAGSHIP SERVICE",
      icon: "⬡",
      featured: true,
      snippet: [
        "next.js + typescript",
        "prisma + postgresql",
        "stripe + auth.js",
        "redis + edge cache",
        "aws + vercel deploy"
      ]
    },
    {
      id: "admin-dash",
      title: "Admin Dashboards & Analytics",
      description: "Custom admin structures reporting high-throughput business logs. Beautiful interactive charting engines mapped with D3 which query millions of rows in milliseconds.",
      tag: "DATA SYSTEMS",
      icon: "◈"
    },
    {
      id: "mvp-eng",
      title: "Startup MVP Engineering",
      description: "Aggressive 6-to-9 week cycles designed to translate concepts into live validated software. Built clean so that it scales continuously rather than needing a rewrite.",
      tag: "RAPID LAUNCH",
      icon: "◆"
    },
    {
      id: "ai-apps",
      title: "AI-Powered Web Applications",
      description: "Deploying production-ready LLMs, retrieval-augmented generation pipelines, semantic search nodes, and custom AI agents mapped safely into elegant system workflows.",
      tag: "AI NATIVE",
      icon: "⬟"
    },
    {
      id: "backend-arch",
      title: "Scalable Backend Architecture",
      description: "Distributed REST & gRPC APIs, background queue queues, task workflows, in-memory caches, and high-integrity database tuning designed to sustain heavy loads.",
      tag: "INFRASTRUCTURE",
      icon: "⬠"
    },
    {
      id: "perf-opt",
      title: "Performance Optimization",
      description: "Radically optimizing bundle sizes, databases querying, server response times, page loads, and static assets delivery to deliver sub-100ms speeds.",
      tag: "PERFORMANCE",
      icon: "✦"
    }
  ];

  return (
    <section className="services-section" id="services">
      <div className="section-header reveal stagger-group">
        <span className="section-label">Services</span>
        <h2 className="section-title">Engineering excellence, delivered.</h2>
        <div className="section-subtitle">We don't build standard software. We build systems that give your startup unfair leverage.</div>
      </div>

      <div className="services-grid stagger-group">
        {servicesData.map((service) => {
          if (service.featured) {
            return (
              <div key={service.id} className="service-card featured-service reveal">
                {/* Top Border Glow Decorator */}
                <div className="card-glow-overlay" />
                <div className="featured-card-body">
                  <div className="featured-left">
                    <div className="service-icon-container">
                      <span className="sc-icon">{service.icon}</span>
                    </div>
                    <span className="service-tag">{service.tag}</span>
                    <h3 className="service-name">{service.title}</h3>
                    <p className="service-description">{service.description}</p>
                  </div>
                  <div className="featured-right">
                    <div className="code-snippet-box">
                      <div className="code-header">
                        <span className="code-dot red" />
                        <span className="code-dot yellow" />
                        <span className="code-dot green" />
                        <span className="code-title">stack-manifest.json</span>
                      </div>
                      <div className="code-body">
                        {service.snippet?.map((line, idx) => (
                          <div key={idx} className="code-line">
                            <span className="line-num">{idx + 1}</span>
                            <span className="line-text">{line}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          }

          return (
            <div key={service.id} className="service-card standard-service reveal">
              {/* Top Border Glow Decorator */}
              <div className="card-glow-overlay" />
              <div className="service-icon-container">
                <span className="sc-icon">{service.icon}</span>
              </div>
              <span className="service-tag">{service.tag}</span>
              <h3 className="service-name">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          );
        })}
      </div>

      <style>{`
        .services-section {
          background-color: var(--black);
          padding: 120px 60px;
          position: relative;
          z-index: 5;
        }

        .section-header {
          max-width: 1200px;
          margin: 0 auto 60px;
          text-align: left;
        }

        .section-subtitle {
          font-size: 1rem;
          color: var(--muted);
          max-width: 500px;
          line-height: 1.6;
        }

        .services-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        /* Card styles and hover glows */
        .service-card {
          position: relative;
          background-color: var(--card);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 36px 32px;
          overflow: hidden;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease, box-shadow 0.4s ease;
        }

        .card-glow-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle 120px at top center, rgba(124, 58, 237, 0.12) 0%, transparent 80%);
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .service-card::after {
          content: "";
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 2px;
          background: linear-gradient(to right, transparent, var(--purple-light), rgba(124, 58, 237, 0.8), var(--purple-light), transparent);
          transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .service-card:hover {
          transform: translateY(-8px);
          border-color: rgba(124, 58, 237, 0.3);
          box-shadow: 0 10px 30px rgba(124, 58, 237, 0.1);
        }

        .service-card:hover .card-glow-overlay {
          opacity: 1;
        }

        .service-card:hover::after {
          width: 80%;
        }

        /* Icon design */
        .service-icon-container {
          width: 48px;
          height: 48px;
          background-color: var(--purple-dim);
          border: 1px solid rgba(167, 139, 250, 0.1);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
          transition: transform 0.3s var(--transition-bounce), border-color 0.3s;
        }

        .service-card:hover .service-icon-container {
          transform: scale(1.1) rotate(6deg);
          border-color: var(--purple-light);
        }

        .sc-icon {
          font-family: inherit;
          font-size: 1.4rem;
          color: var(--neon);
          text-shadow: 0 0 6px var(--purple-light);
          line-height: 1;
        }

        .service-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.65rem;
          font-weight: 500;
          letter-spacing: 0.08em;
          color: var(--neon);
          background-color: rgba(167, 139, 250, 0.08);
          padding: 4px 10px;
          border-radius: 9999px;
          display: inline-block;
          margin-bottom: 16px;
        }

        .service-name {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 1.15rem;
          color: var(--text);
          margin-bottom: 12px;
          letter-spacing: -0.01em;
        }

        .service-description {
          font-size: 0.88rem;
          color: var(--muted);
          line-height: 1.5;
        }

        /* Featured SaaS development spans 2 columns */
        .featured-service {
          grid-column: span 2;
        }

        .featured-card-body {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 36px;
          align-items: center;
        }

        .featured-left {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }

        /* Code box display */
        .code-snippet-box {
          background-color: rgba(5, 5, 7, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 12px;
          overflow: hidden;
          font-family: 'JetBrains Mono', monospace;
          text-align: left;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        }

        .code-header {
          display: flex;
          align-items: center;
          gap: 6px;
          background-color: rgba(15, 15, 24, 0.8);
          padding: 8px 14px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.03);
        }

        .code-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .code-dot.red { background-color: #ef4444; }
        .code-dot.yellow { background-color: #f59e0b; }
        .code-dot.green { background-color: #10b981; }

        .code-title {
          font-size: 0.65rem;
          color: var(--muted);
          margin-left: 10px;
          letter-spacing: 0.05em;
        }

        .code-body {
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .code-line {
          display: flex;
          font-size: 0.75rem;
          line-height: 1.4;
          opacity: 0.55;
          transition: opacity 0.2s ease;
        }

        .service-card:hover .code-line {
          opacity: 0.85;
        }

        .line-num {
          color: var(--subtle);
          width: 24px;
          user-select: none;
        }

        .line-text {
          color: var(--text);
        }

        @media (max-width: 900px) {
          .services-section {
            padding: 80px 24px;
          }

          .services-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .featured-service {
            grid-column: span 1;
          }

          .featured-card-body {
            grid-template-columns: 1fr;
            gap: 24px;
          }

          .code-snippet-box {
            display: none; /* Hide code snippet panel in mobile view */
          }
        }
      `}</style>
    </section>
  );
}
