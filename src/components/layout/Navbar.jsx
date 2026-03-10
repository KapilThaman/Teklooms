import { motion } from "framer-motion";
// Replaced Link from react-router-dom with standard a tags for SPA scroll

const Navbar = () => {
  const navLinks = [
    { name: "Overview", href: "#overview" },
    { name: "How we work", href: "#how-we-work" },
    { name: "Our Services", href: "#services" },
    { name: "Our impact", href: "#impact" },
  ];

  return (
    <nav className="navbar">
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
        }}
      >
        <a
          href="/"
          style={{
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
          }}
        >
          <img
            src="/logo.png"
            alt="Teklooms Logo"
            style={{ height: "40px", objectFit: "contain" }}
          />
        </a>

        <div
          className="nav-links md-only"
          style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
          }}
        >
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-link">
              {link.name}
            </a>
          ))}
        </div>

        <div className="md-only">
          <button
            className="btn-primary"
            style={{ fontSize: "0.875rem", padding: "0.75rem 1.5rem" }}
          >
            Book a free consultation
            <span
              className="arrow-icon"
              style={{
                marginLeft: "0.75rem",
                display: "inline-flex",
                background: "currentColor",
                borderRadius: "50%",
                width: "24px",
                height: "24px",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--bg-primary)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
