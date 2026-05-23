import React, { useState } from "react";
import { X, Send, MessageSquare, Linkedin, CheckCircle2, Loader2 } from "lucide-react";

interface ContactDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactDrawer({ isOpen, onClose }: ContactDrawerProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [contactMethod, setContactMethod] = useState("whatsapp");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ success: boolean; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, contactMethod }),
      });

      const data = await response.json();
      if (data.success) {
        setStatus({
          success: true,
          text: data.message || "Thank you! We'll reach out shortly.",
        });
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus({ success: false, text: data.error || "Submission failed." });
      }
    } catch (err) {
      console.error(err);
      setStatus({ success: false, text: "Failed to connect to server backend." });
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="drawer-container">
      {/* Overlay Backdrop */}
      <div className="drawer-overlay" onClick={onClose} id="drawer-back" />

      {/* Slide-up Bottom Sheet */}
      <div className="drawer-sheet" id="drawer-front">
        <button className="drawer-close" onClick={onClose} aria-label="Close drawer">
          <X size={18} />
        </button>

        <div className="drawer-content">
          {/* Pulsing Logo Header */}
          <div className="drawer-logo-container">
            <div className="drawer-logo-dot" />
            <span className="drawer-logo-text">R<span className="lambda">Λ</span>VEN</span>
          </div>

          <span className="drawer-eyebrow">Get In Touch</span>
          <h2 className="drawer-title">
            Let's build <span className="text-gradient">something elite.</span>
          </h2>
          <p className="drawer-subtitle">
            Connect directly via WhatsApp and LinkedIn below, or submit our rapid intake form.
          </p>

          {/* Social Intake Stack */}
          <div className="social-stack">
            <a
              href="https://wa.me/923177892729"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn wa-one"
            >
              <div className="social-btn-inner">
                <MessageSquare className="icon-green" size={20} />
                <div className="social-btn-text">
                  <span className="social-btn-label">WhatsApp (Primary)</span>
                  <span className="social-btn-sub">+92 317 789 2729</span>
                </div>
              </div>
            </a>

            <a
              href="https://wa.me/923115159663"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn wa-two"
            >
              <div className="social-btn-inner">
                <MessageSquare className="icon-green" size={20} />
                <div className="social-btn-text">
                  <span className="social-btn-label">WhatsApp (Operations)</span>
                  <span className="social-btn-sub">+92 311 515 9663</span>
                </div>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/company/r%CE%BBven/about/?viewAsMember=true"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn li-btn"
            >
              <div className="social-btn-inner">
                <Linkedin className="icon-blue" size={20} />
                <div className="social-btn-text">
                  <span className="social-btn-label">LinkedIn</span>
                  <span className="social-btn-sub">RΛVEN Studio</span>
                </div>
              </div>
            </a>
          </div>

          {/* Rapid Intake Form */}
          <div className="form-divider">
            <span>or submit rapid intake</span>
          </div>

          <form onSubmit={handleSubmit} className="intake-form">
            <div className="form-group">
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="input-field"
              />
            </div>

            <div className="form-group">
              <input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="input-field"
              />
            </div>

            <div className="form-group">
              <textarea
                placeholder="Describe your SaaS product idea..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={3}
                className="textarea-field"
              />
            </div>

            <div className="preferences-row">
              <span className="pref-label">Preffered contact method:</span>
              <div className="options-group">
                <label className={`pref-option ${contactMethod === "whatsapp" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="method"
                    value="whatsapp"
                    checked={contactMethod === "whatsapp"}
                    onChange={() => setContactMethod("whatsapp")}
                  />
                  WhatsApp
                </label>
                <label className={`pref-option ${contactMethod === "linkedin" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="method"
                    value="linkedin"
                    checked={contactMethod === "linkedin"}
                    onChange={() => setContactMethod("linkedin")}
                  />
                  LinkedIn
                </label>
              </div>
            </div>

            <button type="submit" className="submit-form-btn" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={16} /> Submitting...
                </>
              ) : (
                <>
                  <Send size={16} /> Send Submissions
                </>
              )}
            </button>

            {status && (
              <div className={`form-status ${status.success ? "success" : "error"}`}>
                {status.success && <CheckCircle2 size={16} />}
                <span>{status.text}</span>
              </div>
            )}
          </form>

          <span className="drawer-footer-tag">"Built for founders who think long-term."</span>
        </div>
      </div>

      <style>{`
        .drawer-container {
          position: fixed;
          inset: 0;
          z-index: 2000;
          display: flex;
          justify-content: center;
          align-items: flex-end;
          overflow: hidden;
        }

        .drawer-overlay {
          position: absolute;
          inset: 0;
          background-color: rgba(0, 0, 0, 0.75);
          backdrop-filter: blur(6px);
          animation: d-fadeIn 0.3s forwards;
        }

        .drawer-sheet {
          position: relative;
          width: 100%;
          max-width: 520px;
          max-height: 94vh;
          background-color: #0b0b14;
          border: 1px solid rgba(124, 58, 237, 0.25);
          border-bottom: none;
          border-radius: 28px 28px 0 0;
          box-shadow: 0 -10px 40px rgba(124, 58, 237, 0.15);
          z-index: 2010;
          overflow-y: auto;
          animation: d-slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          padding: 40px 24px 24px;
        }

        .drawer-sheet::before,
        .drawer-sheet::after {
          content: "";
          position: absolute;
          top: 0;
          width: 40px;
          height: 40px;
          background-image: radial-gradient(circle, rgba(124, 58, 237, 0.08) 0%, transparent 70%);
          pointer-events: none;
        }

        .drawer-sheet::before {
          left: 0;
          border-radius: 28px 0 0 0;
        }

        .drawer-sheet::after {
          right: 0;
          border-radius: 0 28px 0 0;
        }

        .drawer-close {
          position: absolute;
          top: 20px;
          right: 20px;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid var(--border);
          color: var(--muted);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-smooth);
        }

        .drawer-close:hover {
          color: var(--text);
          border-color: var(--neon);
          background-color: var(--purple-dim);
          transform: rotate(90deg);
        }

        .drawer-content {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .drawer-logo-container {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
        }

        .drawer-logo-dot {
          width: 10px;
          height: 10px;
          background-color: var(--purple-light);
          border-radius: 50%;
          box-shadow: 0 0 8px var(--purple);
          animation: pulse 2s infinite;
        }

        .drawer-logo-text {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 1rem;
          letter-spacing: -0.01em;
          color: #ffffff;
        }

        .drawer-logo-text .lambda {
          color: var(--purple-light);
        }

        .drawer-eyebrow {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.75rem;
          color: var(--neon);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 8px;
        }

        .drawer-title {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 1.5rem;
          color: var(--text);
          text-align: center;
          margin-bottom: 8px;
        }

        .drawer-subtitle {
          font-size: 0.82rem;
          color: var(--muted);
          text-align: center;
          margin-bottom: 24px;
          max-width: 400px;
        }

        .social-stack {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 20px;
        }

        .social-btn {
          width: 100%;
          background-color: var(--card);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 14px 20px;
          text-decoration: none;
          color: var(--text);
          transition: var(--transition-smooth);
        }

        .social-btn-inner {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .social-btn-text {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .social-btn-label {
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text);
        }

        .social-btn-sub {
          font-size: 0.72rem;
          color: var(--muted);
          font-family: 'JetBrains Mono', monospace;
        }

        .social-btn:hover {
          transform: translateY(-2px);
          border-color: var(--purple-light);
          box-shadow: 0 4px 15px rgba(124, 58, 237, 0.1);
        }

        .social-btn.wa-one:hover .icon-green,
        .social-btn.wa-two:hover .icon-green {
          color: #25d366;
          filter: drop-shadow(0 0 4px rgba(37, 211, 102, 0.4));
        }

        .social-btn.li-btn:hover .icon-blue {
          color: #0077b5;
          filter: drop-shadow(0 0 4px rgba(0, 119, 181, 0.4));
        }

        .icon-green {
          color: var(--muted);
          transition: color 0.2s;
        }

        .icon-blue {
          color: var(--muted);
          transition: color 0.2s;
        }

        .form-divider {
          display: flex;
          align-items: center;
          width: 100%;
          margin: 12px 0 20px;
        }

        .form-divider::before,
        .form-divider::after {
          content: "";
          flex: 1;
          height: 1px;
          background-color: var(--border);
        }

        .form-divider span {
          padding: 0 12px;
          font-size: 0.72rem;
          color: var(--subtle);
          font-family: 'JetBrains Mono', monospace;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .intake-form {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .form-group {
          width: 100%;
        }

        .input-field,
        .textarea-field {
          width: 100%;
          background-color: rgba(5, 5, 7, 0.5);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 10px 14px;
          color: var(--text);
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          transition: var(--transition-smooth);
        }

        .input-field:focus,
        .textarea-field:focus {
          outline: none;
          border-color: var(--purple-light);
          box-shadow: 0 0 0 2px var(--purple-dim);
          background-color: rgba(5, 5, 7, 0.8);
        }

        .textarea-field {
          resize: none;
        }

        .preferences-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin: 4px 0;
        }

        .pref-label {
          font-size: 0.78rem;
          color: var(--muted);
        }

        .options-group {
          display: flex;
          gap: 12px;
        }

        .pref-option {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.78rem;
          color: var(--muted);
          background-color: rgba(5, 5, 7, 0.4);
          border: 1px solid var(--border);
          border-radius: 6px;
          padding: 4px 10px;
          transition: var(--transition-smooth);
          user-select: none;
        }

        .pref-option input {
          display: none;
        }

        .pref-option.active {
          color: var(--neon);
          border-color: var(--purple-light);
          background-color: var(--purple-dim);
        }

        .submit-form-btn {
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background-color: var(--purple);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 8px;
          padding: 12px 16px;
          font-size: 0.85rem;
          font-weight: 500;
          color: #ffffff;
          transition: var(--transition-smooth);
          margin-top: 8px;
        }

        .submit-form-btn:hover:not(:disabled) {
          background-color: var(--purple-light);
          transform: translateY(-1px);
        }

        .submit-form-btn:disabled {
          opacity: 0.6;
        }

        .form-status {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.75rem;
          border-radius: 6px;
          padding: 8px 12px;
          margin-top: 8px;
        }

        .form-status.success {
          background-color: rgba(37, 211, 102, 0.08);
          border: 1px solid rgba(37, 211, 102, 0.2);
          color: #25d366;
        }

        .form-status.error {
          background-color: rgba(239, 68, 68, 0.08);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: #ef4444;
        }

        .drawer-footer-tag {
          font-family: 'DM Sans', sans-serif;
          font-style: italic;
          font-size: 0.72rem;
          color: var(--subtle);
          margin-top: 24px;
        }

        /* Animations */
        @keyframes d-fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes d-slideUp {
          from {
            transform: translateY(105%);
          }
          to {
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
            box-shadow: 0 0 8px var(--purple);
          }
          50% {
            transform: scale(1.2);
            opacity: 0.6;
            box-shadow: 0 0 16px var(--purple-light);
          }
        }

        @keyframes animate-spin {
          100% {
            transform: rotate(360deg);
          }
        }

        .animate-spin {
          animation: animate-spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
}
