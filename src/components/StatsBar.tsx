import { useEffect, useRef, useState } from "react";
import { useCounter } from "../hooks/useCounter.js";

export default function StatsBar() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Animate metrics
  const productsShipped = useCounter(24, 2000, triggered);
  const clientRevenue = useCounter(2, 2000, triggered);
  const onTimeDelivery = useCounter(100, 2000, triggered);
  const ratingValue = useCounter(4.9, 2000, triggered);

  return (
    <section className="stats-bar-section" ref={containerRef}>
      <div className="stats-inner-grid">
        {/* Stat 1 */}
        <div className="stat-card reveal">
          <div className="stat-value text-gradient">
            {Math.round(productsShipped)}+
          </div>
          <div className="stat-label">Products Shipped</div>
        </div>

        {/* Stat 2 */}
        <div className="stat-card reveal">
          <div className="stat-value text-gradient">
            ${Math.round(clientRevenue)}M+
          </div>
          <div className="stat-label">Client Revenue Generated</div>
        </div>

        {/* Stat 3 */}
        <div className="stat-card reveal">
          <div className="stat-value text-gradient">
            {Math.round(onTimeDelivery)}%
          </div>
          <div className="stat-label">On-Time Delivery</div>
        </div>

        {/* Stat 4 */}
        <div className="stat-card reveal">
          <div className="stat-value text-gradient">
            {ratingValue.toFixed(1)}★
          </div>
          <div className="stat-label">Average Client Rating</div>
        </div>
      </div>

      <style>{`
        .stats-bar-section {
          width: 100%;
          background-color: var(--surface);
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          padding: 40px 60px;
          position: relative;
          z-index: 5;
        }

        .stats-inner-grid {
          max-width: 1000px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 40px;
          text-align: center;
        }

        .stat-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .stat-value {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 2.5rem;
          line-height: 1;
          letter-spacing: -0.01em;
          background: linear-gradient(135deg, #ffffff 0%, var(--neon) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .stat-label {
          font-family: 'DM Sans', sans-serif;
          font-weight: 500;
          font-size: 0.75rem;
          color: var(--muted);
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        @media (max-width: 900px) {
          .stats-bar-section {
            padding: 40px 24px;
          }

          .stats-inner-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 32px;
          }
        }
      `}</style>
    </section>
  );
}
