export default function Team() {
  const founders = [
    {
      initials: "AZ",
      name: "Ahmed Zeeshan",
      role: "CEO · Product Strategy",
      bio: "Ahmed leads product vision and client partnerships. With deep expertise in startup growth and product strategy, he ensures every project we take on is positioned for real-world market success, challenging product directions and keeping focus razor-sharp."
    },
    {
      initials: "AR",
      name: "Abdul Rehman Ali",
      role: "CTO · Engineering",
      bio: "Abdul drives system architecture and technical execution. He's obsessed with scalability, clean code, and database performance. He structures secure, load-resilient systems and translates plans into high-throughput software."
    }
  ];

  return (
    <section className="team-section" id="team">
      <div className="section-header reveal">
        <span className="section-label">The Founders</span>
        <h2 className="section-title">The architects behind the work.</h2>
        <p className="team-subtitle">We don't delegate your code to generic interns. You work directly with the creators of the studio throughout the entire process.</p>
      </div>

      <div className="team-grid stagger-group">
        {founders.map((founder) => (
          <div key={founder.name} className="founder-card reveal clickable">
            {/* Horizontal Top Glow Accent Bar */}
            <div className="founder-glow-bar" />

            {/* Custom Avatar Circle */}
            <div className="avatar-circle">
              <span className="avatar-initials">{founder.initials}</span>
            </div>

            <h3 className="founder-name">{founder.name}</h3>
            <span className="founder-role">{founder.role}</span>
            <p className="founder-bio">"{founder.bio}"</p>
          </div>
        ))}
      </div>

      <style>{`
        .team-section {
          background-color: var(--black);
          padding: 120px 60px;
          position: relative;
          z-index: 5;
        }

        .team-subtitle {
          font-size: 1rem;
          color: var(--muted);
          max-width: 500px;
          line-height: 1.6;
        }

        .team-grid {
          max-width: 900px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px;
        }

        /* Founder Card */
        .founder-card {
          position: relative;
          background-color: var(--card);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 48px 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease, box-shadow 0.4s ease;
        }

        /* Horizontal Top Gradient Glow Line */
        .founder-glow-bar {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 2px;
          background: linear-gradient(to right, transparent, var(--purple-light), rgba(124, 58, 237, 0.8), var(--purple-light), transparent);
          transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .founder-card:hover {
          transform: translateY(-8px);
          border-color: rgba(124, 58, 237, 0.3);
          box-shadow: 0 10px 30px rgba(124, 58, 237, 0.05);
        }

        .founder-card:hover .founder-glow-bar {
          width: 60%;
        }

        /* Avatar styling */
        .avatar-circle {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--purple) 0%, var(--indigo) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 4px 15px rgba(124, 58, 237, 0.15);
          transition: transform 0.3s var(--transition-bounce);
        }

        .founder-card:hover .avatar-circle {
          transform: scale(1.05) rotate(-3deg);
        }

        .avatar-initials {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 2rem;
          color: #ffffff;
          letter-spacing: -0.01em;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .founder-name {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 1.35rem;
          color: var(--text);
          margin-bottom: 6px;
        }

        .founder-role {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          font-weight: 500;
          color: var(--purple-light);
          text-transform: uppercase;
          letter-spacing: 0.12em;
          margin-bottom: 20px;
        }

        .founder-bio {
          font-size: 0.88rem;
          color: var(--muted);
          line-height: 1.55;
          max-width: 320px;
        }

        @media (max-width: 900px) {
          .team-section {
            padding: 80px 24px;
          }

          .team-grid {
            grid-template-columns: 1fr;
            max-width: 440px;
            gap: 24px;
          }

          .founder-card {
            padding: 36px 24px;
          }

          .founder-card:hover {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
