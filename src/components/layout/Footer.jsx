import { motion } from "framer-motion";
// Removed react-router-dom Link

const Footer = () => {
  return (
    <footer className="section-padding" style={{ paddingBottom: "4rem" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "8rem" }}>
          <motion.h2
            className="heading-xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ marginBottom: "3rem" }}
          >
            Ready to <span className="text-gradient">modernize</span> <br />
            your business?
          </motion.h2>
          <motion.button
            className="btn-primary"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            style={{ padding: "1.5rem 3rem", fontSize: "1.125rem" }}
          >
            Book a consultation
            <span
              style={{
                marginLeft: "1rem",
                transform: "rotate(-45deg)",
                display: "inline-block",
                background: "#0D0D0D",
                color: "white",
                borderRadius: "50%",
                width: "32px",
                height: "32px",
                textAlign: "center",
                lineHeight: "32px",
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <polyline points="19 12 12 19 5 12"></polyline>
              </svg>
            </span>
          </motion.button>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            paddingTop: "4rem",
            borderTop: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          <div>
            <a
              href="/"
              style={{ display: "inline-block", marginBottom: "1.5rem" }}
            >
              <img
                src="/logo.png"
                alt="Teklooms Logo"
                style={{ height: "40px", objectFit: "contain" }}
              />
            </a>
            <p
              style={{ opacity: 0.5, maxWidth: "300px", fontSize: "0.875rem" }}
            >
              Providing premium technology services and AI solutions for
              ambitious businesses globally.
            </p>
          </div>
          <div style={{ display: "flex", gap: "4rem" }}>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              <span style={{ fontWeight: 700, fontSize: "0.875rem" }}>
                Navigation
              </span>
              <a href="#overview" className="nav-link">
                Overview
              </a>
              <a href="#services" className="nav-link">
                Services
              </a>
              <a href="#how-we-work" className="nav-link">
                About
              </a>
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              <span style={{ fontWeight: 700, fontSize: "0.875rem" }}>
                Legal
              </span>
              <a href="#" className="nav-link">
                Privacy
              </a>
              <a href="#" className="nav-link">
                Terms
              </a>
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: "4rem",
            display: "flex",
            justifyContent: "space-between",
            opacity: 0.3,
            fontSize: "0.75rem",
          }}
        >
          <p>© 2026 Teklooms Tech Services. All rights reserved.</p>
          <p>Handcrafted in Toronto, Canada.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
