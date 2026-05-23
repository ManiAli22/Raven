import { ExternalLink, Github, Sparkles } from "lucide-react";

export default function Projects() {
  const projectsData = [
    {
      id: "tutorflow",
      name: "TutorFlow",
      tagline: "A real-time tutor-matching marketplace supporting instantaneous video connections, calendar scheduling, escrow operations, and localized search indexing.",
      field: "Marketplace · EdTech",
      tags: ["Next.js", "Prisma", "Stripe", "WebRTC", "PostgreSQL", "Redis"],
      metrics: [
        { label: "Active Users", val: "12k+" },
        { label: "Uptime SLA", val: "98%" },
        { label: "Avg Match Time", val: "3.2s" }
      ],
      customLayout: "full",
      badge: "LIVE PLATFORM",
      gradient: "linear-gradient(135deg, #0f0720 0%, #1a0a3c 50%, #2d1060 100%)",
      visualType: "browser"
    },
    {
      id: "finsight",
      name: "FinSight",
      tagline: "High-integrity multi-tenant dashboard rendering sub-200ms aggregations over massive dataset logs for financial compliance audits.",
      field: "Analytics · FinTech",
      tags: ["React", "D3.js", "FastAPI", "TimescaleDB"],
      metrics: [
        { label: "Data Points", val: "2B+" },
        { label: "Query Speed", val: "<200ms" }
      ],
      customLayout: "half",
      badge: "DATA PIPELINE",
      gradient: "linear-gradient(135deg, #070f24 0%, #0a173c 50%, #102660 100%)",
      visualType: "dashboard"
    },
    {
      id: "opscore",
      name: "OpsCore",
      tagline: "Bespoke operations workflow queue manager orchestrating scheduled mission-critical enterprise background tasks flawlessly.",
      field: "Enterprise · Internal Tools",
      tags: ["Next.js", "tRPC", "Temporal", "AWS"],
      metrics: [
        { label: "Enterprise Users", val: "500+" },
        { label: "Ops Efficiency Gain", val: "40%" }
      ],
      customLayout: "half",
      badge: "INTERNAL SYSTEM",
      gradient: "linear-gradient(135deg, #050508 0%, #0f0f18 50%, #161626 100%)",
      visualType: "tasks"
    }
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="section-header reveal stagger-group">
        <span className="section-label">Case Studies</span>
        <h2 className="section-title">Products we've engineered.</h2>
        <p className="projects-subtitle">We design with strict architectural standards, crafting visually striking dashboards and real-time platforms.</p>
      </div>

      <div className="projects-grid stagger-group">
        {projectsData.map((project) => {
          const isFull = project.customLayout === "full";

          return (
            <div
              key={project.id}
              className={`project-card ${isFull ? "full-width-card" : "half-width-card"} reveal`}
            >
              {/* Card visual showcase area */}
              <div className="project-visual-area" style={{ background: project.gradient, height: isFull ? "300px" : "220px" }}>
                <span className="visual-badge">{project.badge}</span>

                {/* TutorFlow mock browser showcase */}
                {project.visualType === "browser" && (
                  <div className="mock-browser">
                    <div className="browser-chrome">
                      <span className="browser-dot red" />
                      <span className="browser-dot yellow" />
                      <span className="browser-dot green" />
                      <span className="browser-address">tutorflow.studio/explore</span>
                    </div>
                    {/* 3x2 Grid cell of tutors inside mock browser details elements */}
                    <div className="browser-body">
                      <div className="mock-cells-grid">
                        {[1, 2, 3, 4, 5, 6].map((cell) => (
                          <div key={cell} className="mock-cell">
                            <div className="cell-header">
                              <span className="cell-circle" />
                              <span className="cell-line-short" />
                            </div>
                            <div className="cell-line-long" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* FinSight mock dashboard charts */}
                {project.visualType === "dashboard" && (
                  <div className="mock-dashboard">
                    <div className="dashboard-kpis">
                      <div className="kpi-card blue-tint">
                        <span className="kpi-title">REVENUE</span>
                        <span className="kpi-value">$847K</span>
                      </div>
                      <div className="kpi-card purple-tint">
                        <span className="kpi-title">GROWTH</span>
                        <span className="kpi-value">+34%</span>
                      </div>
                    </div>
                    {/* CSS Bar graph */}
                    <div className="bar-graph-visual">
                      <div className="bar" style={{ height: "40%" }} />
                      <div className="bar" style={{ height: "70%" }} />
                      <div className="bar" style={{ height: "55%" }} />
                      <div className="bar" style={{ height: "90%" }} />
                    </div>
                  </div>
                )}

                {/* OpsCore mock task items logs details list card view elements */}
                {project.visualType === "tasks" && (
                  <div className="mock-tasks">
                    <div className="task-row">
                      <span className="status-dot done" />
                      <span className="task-text-line">Database Migration Workflow</span>
                    </div>
                    <div className="task-row">
                      <span className="status-dot active" />
                      <span className="task-text-line">Compile temporal worker node</span>
                    </div>
                    <div className="task-row">
                      <span className="status-dot queue" />
                      <span className="task-text-line">Synchronize multi-tenant assets</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Card Meta Description Text */}
              <div className="project-meta-content">
                <span className="project-field">{project.field}</span>
                <h3 className="project-name">{project.name}</h3>
                <p className="project-tagline">{project.tagline}</p>

                {/* Technologies List */}
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag-pill">{tag}</span>
                  ))}
                </div>

                {/* Performance Metrics Block details */}
                <div className="project-metrics">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="metric-col">
                      <span className="metric-v text-gradient">{metric.val}</span>
                      <span className="metric-l">{metric.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .projects-section {
          background-color: var(--deep);
          padding: 120px 60px;
          position: relative;
          z-index: 5;
        }

        .projects-subtitle {
          font-size: 1rem;
          color: var(--muted);
          max-width: 500px;
          line-height: 1.6;
        }

        .projects-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        .full-width-card {
          grid-column: span 2;
        }

        .half-width-card {
          grid-column: span 1;
        }

        /* Project Card Stylings */
        .project-card {
          background-color: var(--card);
          border: 1px solid var(--border);
          border-radius: 20px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease, box-shadow 0.4s ease;
        }

        .project-card:hover {
          transform: translateY(-8px);
          border-color: rgba(124, 58, 237, 0.3);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4), 0 0 1px rgba(124, 58, 237, 0.2);
        }

        .project-visual-area {
          position: relative;
          width: 100%;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .visual-badge {
          position: absolute;
          top: 16px;
          right: 16px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.6rem;
          color: var(--neon);
          background-color: rgba(167, 139, 250, 0.12);
          border: 1px solid rgba(167, 139, 250, 0.15);
          padding: 4px 10px;
          border-radius: 4px;
          font-weight: 500;
          letter-spacing: 0.05em;
        }

        /* Mock Showcase Visual Elements - Browser shape */
        .mock-browser {
          width: 80%;
          height: 180px;
          background-color: #0b0b14;
          border-radius: 8px 8px 0 0;
          border: 1px solid rgba(255, 255, 255, 0.05);
          display: flex;
          flex-direction: column;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
          transform: translateY(30px);
          transition: transform 0.3s;
        }

        .project-card:hover .mock-browser {
          transform: translateY(20px);
        }

        .browser-chrome {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 12px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.03);
        }

        .browser-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
        }

        .browser-dot.red { background-color: #ef4444; }
        .browser-dot.yellow { background-color: #f59e0b; }
        .browser-dot.green { background-color: #10b981; }

        .browser-address {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.55rem;
          color: var(--muted);
          background-color: rgba(255, 255, 255, 0.02);
          border-radius: 4px;
          padding: 2px 12px;
          margin-left: 14px;
          flex-grow: 1;
          max-width: 180px;
        }

        .browser-body {
          flex-grow: 1;
          padding: 12px;
          overflow: hidden;
        }

        .mock-cells-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
        }

        .mock-cell {
          background-color: rgba(255, 255, 255, 0.015);
          border: 1px solid rgba(255, 255, 255, 0.02);
          border-radius: 4px;
          padding: 8px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .cell-header {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .cell-circle {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: var(--purple-dim);
          border: 1px solid rgba(167, 139, 250, 0.3);
        }

        .cell-line-short {
          height: 3px;
          width: 24px;
          background-color: var(--muted);
          border-radius: 1px;
          opacity: 0.3;
        }

        .cell-line-long {
          height: 3px;
          width: 100%;
          background-color: var(--muted);
          border-radius: 1px;
          opacity: 0.15;
        }

        /* Mock dashboard graphics */
        .mock-dashboard {
          display: flex;
          flex-direction: column;
          gap: 12px;
          width: 70%;
          transform: translateY(10px);
          transition: transform 0.3s;
        }

        .project-card:hover .mock-dashboard {
          transform: translateY(0);
        }

        .dashboard-kpis {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .kpi-card {
          background: rgba(11, 11, 20, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.03);
          border-radius: 6px;
          padding: 8px 12px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .kpi-title {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.55rem;
          color: var(--muted);
          margin-bottom: 2px;
        }

        .kpi-value {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 0.95rem;
        }

        .kpi-card.blue-tint .kpi-value {
          color: #38bdf8;
        }

        .kpi-card.purple-tint .kpi-value {
          color: var(--neon);
        }

        .bar-graph-visual {
          height: 50px;
          display: flex;
          align-items: flex-end;
          gap: 6px;
          padding: 4px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
        }

        .bar {
          flex-grow: 1;
          background: linear-gradient(to top, var(--purple-dim), var(--purple-light));
          border-radius: 2px 2px 0 0;
          opacity: 0.6;
          transition: opacity 0.2s;
        }

        .project-card:hover .bar {
          opacity: 0.9;
        }

        /* Mock task row outputs */
        .mock-tasks {
          width: 80%;
          display: flex;
          flex-direction: column;
          gap: 8px;
          background-color: rgba(5, 5, 7, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.02);
          border-radius: 6px;
          padding: 12px;
          transform: translateY(10px);
        }

        .task-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .status-dot.done { background-color: #10b981; box-shadow: 0 0 6px rgba(16, 185, 129, 0.4); }
        .status-dot.active { background-color: #f59e0b; box-shadow: 0 0 6px rgba(245, 158, 11, 0.4); }
        .status-dot.queue { background-color: var(--subtle); }

        .task-text-line {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.65rem;
          color: var(--text);
          opacity: 0.6;
        }

        /* Content Text Meta Details */
        .project-meta-content {
          padding: 28px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }

        .project-field {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          color: var(--muted);
          text-transform: uppercase;
          letter-spacing: 0.04em;
          margin-bottom: 8px;
        }

        .project-name {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 1.4rem;
          color: var(--text);
          margin-bottom: 10px;
        }

        .project-tagline {
          font-size: 0.88rem;
          color: var(--muted);
          line-height: 1.5;
          margin-bottom: 20px;
        }

        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 24px;
        }

        .tag-pill {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.62rem;
          color: var(--text);
          background-color: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.04);
          padding: 4px 10px;
          border-radius: 4px;
          letter-spacing: 0.02em;
        }

        .project-metrics {
          width: 100%;
          border-top: 1px solid var(--border);
          padding-top: 20px;
          display: flex;
          gap: 32px;
        }

        .metric-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .metric-v {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 1.3rem;
          line-height: 1.1;
          margin-bottom: 2px;
          background: linear-gradient(135deg, #ffffff 0%, var(--neon) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .metric-l {
          font-size: 0.68rem;
          color: var(--muted);
          text-transform: uppercase;
          letter-spacing: 0.02em;
        }

        @media (max-width: 900px) {
          .projects-section {
            padding: 80px 24px;
          }

          .projects-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .full-width-card, .half-width-card {
            grid-column: span 1;
          }

          .mock-browser, .mock-dashboard, .mock-tasks {
            display: none; /* Hide visual mock components on responsive narrow displays */
          }

          .project-visual-area {
            height: 120px !important; /* Extremely compressed minimal solid color height on mobile */
          }
        }
      `}</style>
    </section>
  );
}
