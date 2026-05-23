import { useEffect, useState } from "react";

interface NavbarProps {
  onOpenDrawer: () => void;
}

export default function Navbar({ onOpenDrawer }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar-header ${scrolled ? "scrolled" : ""}`}>
      {/* Brand Logo Group */}
      <a href="#" className="nav-logo-group">
        <div className="nav-logo-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 22h20L12 2z" stroke="var(--neon)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="12" cy="14" r="3" fill="var(--purple)"/>
          </svg>
        </div>
        <span className="nav-logo-text">
          R<span className="lambda">Λ</span>VEN
        </span>
      </a>

      {/* Nav Actions Links */}
      <div className="nav-links">
        <a href="#services" className="nav-item">Services</a>
        <a href="#projects" className="nav-item">Work</a>
        <a href="#process" className="nav-item">Process</a>
        <a href="#team" className="nav-item">Team</a>
      </div>

      {/* CTA Trigger Button */}
      <button className="nav-cta btn-primary" onClick={onOpenDrawer}>
        Start a Project
      </button>

      <style>{`
        .navbar-header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 22px 60px;
          background: rgba(5, 5, 7, 0.65);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
          transition: padding 0.3s cubic-bezier(0.25, 0.8, 0.25, 1), background 0.3s ease, border-color 0.3s ease;
        }

        .navbar-header.scrolled {
          padding: 16px 60px;
          background: rgba(5, 5, 7, 0.85);
          border-bottom-color: rgba(124, 58, 237, 0.15);
        }

        .nav-logo-group {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          transition: transform 0.2s;
        }

        .nav-logo-group:hover {
          transform: scale(1.02);
        }

        .nav-logo-icon {
          width: 32px;
          height: 32px;
          background: var(--purple-dim);
          border: 1px solid rgba(167, 139, 250, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .nav-logo-text {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 1.4rem;
          color: #ffffff;
          letter-spacing: -0.02em;
        }

        .nav-logo-text .lambda {
          color: var(--purple-light);
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 40px;
        }

        .nav-item {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          font-weight: 400;
          color: var(--muted);
          text-decoration: none;
          transition: var(--transition-smooth);
          position: relative;
        }

        .nav-item::after {
          content: "";
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 1px;
          background-color: var(--neon);
          transition: var(--transition-smooth);
        }

        .nav-item:hover {
          color: var(--text);
        }

        .nav-item:hover::after {
          width: 100%;
        }

        .nav-cta {
          font-family: 'DM Sans', sans-serif;
          font-weight: 500;
          font-size: 0.85rem;
          padding: 10px 24px;
          border-radius: 6px;
          background-color: var(--purple);
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 4px 12px rgba(124, 58, 237, 0.25);
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
        }

        .nav-cta:hover {
          transform: translateY(-2px);
          background-color: var(--purple-light);
          box-shadow: 0 6px 20px rgba(124, 58, 237, 0.4);
        }

        @media (max-width: 900px) {
          .navbar-header, .navbar-header.scrolled {
            padding: 16px 24px;
          }

          .nav-links {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
}
