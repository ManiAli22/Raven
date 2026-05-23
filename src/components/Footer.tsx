import { Linkedin, Twitter, Github, Mail } from "lucide-react";

interface FooterProps {
  onOpenDrawer: () => void;
}

export default function Footer({ onOpenDrawer }: FooterProps) {
  return (
    <footer className="footer-section">
      {/* Inner Footer Grid Layout */}
      <div className="footer-grid">
        {/* Brand Description Column */}
        <div className="footer-col brand-col">
          <a href="#" className="footer-logo">
            R<span className="lambda">Λ</span>VEN
          </a>
          <p className="brand-tagline">
            We build elite-grade scale SaaS systems, dashboards, and startup MVPs with meticulous engineering discipline and premium visual design.
          </p>
          <a href="mailto:hello@raven.studio" className="contact-email">
            <Mail size={14} /> hello@raven.studio
          </a>
        </div>

        {/* Studio Links Column */}
        <div className="footer-col links-col">
          <h4 className="col-header">Studio</h4>
          <div className="links-stack">
            <a href="#services" className="footer-link">Services</a>
            <a href="#projects" className="footer-link">Case Studies</a>
            <a href="#process" className="footer-link">Process</a>
            <a href="#team" className="footer-link">Team</a>
          </div>
        </div>

        {/* Services Links Column */}
        <div className="footer-col links-col">
          <h4 className="col-header">Services</h4>
          <div className="links-stack">
            <a href="#services" className="footer-link">SaaS Development</a>
            <a href="#services" className="footer-link">Dashboard Systems</a>
            <a href="#services" className="footer-link">MVP Engineering</a>
            <a href="#services" className="footer-link">AI Applications</a>
          </div>
        </div>

        {/* Connect Actions Column */}
        <div className="footer-col links-col">
          <h4 className="col-header">Contact</h4>
          <div className="links-stack">
            <button className="footer-btn-trigger text-left" onClick={onOpenDrawer}>
              Start a Project
            </button>
            <button className="footer-btn-trigger text-left" onClick={onOpenDrawer}>
              Book a Call
            </button>
            <a
              href="https://www.linkedin.com/company/r%CE%BBven/about/?viewAsMember=true"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              LinkedIn
            </a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="footer-link">
              Twitter / 𝕏
            </a>
          </div>
        </div>
      </div>

      {/* Footer Bottom Row (Copyrights + Social boxes) */}
      <div className="footer-bottom">
        <div className="copyright-text">
          © 2024 R<span className="lambda">Λ</span>VEN Studio · All rights reserved
        </div>
        
        <div className="social-squares">
          <a
            href="https://www.linkedin.com/company/r%CE%BBven/about/?viewAsMember=true"
            target="_blank"
            rel="noopener noreferrer"
            className="social-sq-box"
            aria-label="LinkedIn"
          >
            <Linkedin size={15} />
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-sq-box"
            aria-label="Twitter X"
          >
            <span className="x-font">𝕏</span>
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-sq-box"
            aria-label="GitHub"
          >
            <Github size={15} />
          </a>
        </div>
      </div>

      <style>{`
        .footer-section {
          background-color: var(--deep);
          border-top: 1px solid var(--border);
          padding: 80px 60px 40px;
          position: relative;
          z-index: 5;
        }

        .footer-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 2fr repeat(3, 1fr);
          gap: 60px;
          text-align: left;
        }

        .footer-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .footer-logo {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 1.5rem;
          color: #ffffff;
          letter-spacing: -0.02em;
          text-decoration: none;
          margin-bottom: 16px;
        }

        .footer-logo .lambda {
          color: var(--purple-light);
        }

        .brand-tagline {
          font-size: 0.85rem;
          color: var(--muted);
          line-height: 1.6;
          max-width: 320px;
          margin-bottom: 24px;
        }

        .contact-email {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.82rem;
          color: var(--neon);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: var(--transition-smooth);
        }

        .contact-email:hover {
          color: #ffffff;
          text-shadow: 0 0 8px var(--purple-light);
        }

        .col-header {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 0.9rem;
          color: var(--text);
          margin-bottom: 20px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .links-stack {
          display: flex;
          flex-direction: column;
          gap: 12px;
          align-items: flex-start;
        }

        .footer-link, .footer-btn-trigger {
          font-size: 0.85rem;
          color: var(--muted);
          text-decoration: none;
          transition: var(--transition-smooth);
          background: none;
          border: none;
          padding: 0;
          cursor: none;
          text-align: left;
        }

        .footer-link:hover, .footer-btn-trigger:hover {
          color: var(--neon);
          transform: translateX(4px);
        }

        /* Bottom segment layout */
        .footer-bottom {
          max-width: 1200px;
          margin: 60px auto 0;
          border-top: 1px solid var(--border);
          padding-top: 30px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .copyright-text {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          color: var(--subtle);
        }

        .copyright-text .lambda {
          color: var(--purple-light);
        }

        /* 34px squares social boxes */
        .social-squares {
          display: flex;
          gap: 10px;
        }

        .social-sq-box {
          width: 34px;
          height: 34px;
          border-radius: 6px;
          border: 1px solid var(--border);
          color: var(--muted);
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: var(--transition-smooth);
        }

        .social-sq-box:hover {
          color: var(--neon);
          border-color: var(--purple-light);
          background-color: var(--purple-dim);
          box-shadow: 0 0 10px rgba(124, 58, 237, 0.2);
          transform: translateY(-2px);
        }

        .x-font {
          font-family: inherit;
          font-size: 0.85rem;
          font-weight: bold;
        }

        @media (max-width: 900px) {
          .footer-section {
            padding: 60px 24px 30px;
          }

          .footer-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .footer-bottom {
            flex-direction: column;
            gap: 20px;
            margin-top: 40px;
            text-align: center;
          }

          .social-squares {
            justify-content: center;
          }
        }
      `}</style>
    </footer>
  );
}
