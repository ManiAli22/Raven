export default function Testimonials() {
  const reviews = [
    {
      initials: "SM",
      name: "Sara M.",
      company: "Founder, TutorFlow",
      quote: "RΛVEN didn't just build our MVP, they challenged our thinking and helped us find product-market fit faster. The real-time matching engine they engineered is incredibly robust, processing match requests in 3.2s average."
    },
    {
      initials: "KA",
      name: "Khalid A.",
      company: "CTO, FinSight",
      quote: "The dashboard they built for FinSight handles over 2 billion aggregate data points with sub-200ms query query speeds. Their engineering discipline and database schema indexing optimization are simply elite."
    },
    {
      initials: "JL",
      name: "James L.",
      company: "CEO, OpsCore",
      quote: "We went from whiteboard to live product in just 9 weeks. The sheer aesthetic quality of the UI design paired with its clean resilient system architecture exceeded all our standards. They are true craftsmen."
    }
  ];

  return (
    <section className="testimonials-section">
      <div className="section-header reveal">
        <span className="section-label">Social Proof</span>
        <h2 className="section-title">Built for founders who think long-term.</h2>
      </div>

      <div className="testimonials-grid stagger-group">
        {reviews.map((rev) => (
          <div key={rev.name} className="testimonial-card reveal clickable">
            {/* Background decorative Quote text mark */}
            <div className="quote-mark">“</div>

            {/* Five active stars rating container */}
            <div className="stars-holder">
              {[1, 2, 3, 4, 5].map((s) => (
                <span key={s} className="star">★</span>
              ))}
            </div>

            {/* Quote text bio statements */}
            <p className="testimonial-quote">"{rev.quote}"</p>

            {/* Author details profile layout */}
            <div className="testimonial-author">
              <div className="user-initials-badge">{rev.initials}</div>
              <div className="author-details">
                <span className="author-name">{rev.name}</span>
                <span className="author-company">{rev.company}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .testimonials-section {
          background-color: var(--deep);
          padding: 100px 60px;
          position: relative;
          z-index: 5;
        }

        .testimonials-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        /* Testimonial Card */
        .testimonial-card {
          position: relative;
          background-color: var(--card);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 32px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          overflow: hidden;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease, box-shadow 0.4s ease;
        }

        .testimonial-card:hover {
          transform: translateY(-6px);
          border-color: rgba(124, 58, 237, 0.25);
          box-shadow: 0 8px 24px rgba(124, 58, 237, 0.05);
        }

        /* Ambient Georgia quote mark overlay in top-right */
        .quote-mark {
          font-family: Georgia, serif;
          font-size: 5rem;
          font-weight: bold;
          color: rgba(124, 58, 237, 0.04);
          position: absolute;
          top: 0px;
          right: 20px;
          line-height: 1;
          user-select: none;
          transition: color 0.3s;
        }

        .testimonial-card:hover .quote-mark {
          color: rgba(167, 139, 250, 0.08);
        }

        /* Custom stars indicator */
        .stars-holder {
          display: flex;
          gap: 4px;
          margin-bottom: 20px;
        }

        .star {
          color: var(--neon);
          text-shadow: 0 0 6px rgba(167, 139, 250, 0.5);
          font-size: 0.9rem;
        }

        .testimonial-quote {
          font-family: 'DM Sans', sans-serif;
          font-style: italic;
          font-size: 0.92rem;
          color: var(--text);
          opacity: 0.78;
          line-height: 1.6;
          margin-bottom: 28px;
          flex-grow: 1;
          position: relative;
          z-index: 2;
        }

        /* Profile details mapping grid columns layout */
        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 12px;
          position: relative;
          z-index: 2;
        }

        .user-initials-badge {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--purple-dim) 0%, rgba(124, 58, 237, 0.4) 100%);
          border: 1px solid rgba(167, 139, 250, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 0.82rem;
          color: #ffffff;
        }

        .author-details {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .author-name {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 0.9rem;
          color: var(--text);
        }

        .author-company {
          font-size: 0.75rem;
          color: var(--muted);
        }

        @media (max-width: 900px) {
          .testimonials-section {
            padding: 80px 24px;
          }

          .testimonials-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .testimonial-card:hover {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
