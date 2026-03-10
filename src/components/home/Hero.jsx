import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      className="hero-section hero-layout"
      style={{
        overflow: "hidden",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      {/* Left Panel */}
      <div
        className="hero-panel"
        style={{
          background: "var(--bg-primary)",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ position: "absolute", top: "15%", left: "6rem" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              opacity: 0.6,
              fontSize: "0.75rem",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                background: "#22c55e",
                borderRadius: "50%",
              }}
            ></span>
            Available For Projects
          </div>
        </div>

        <motion.h1
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="heading-xl"
          style={{ marginBottom: "2rem" }}
        >
          Architecting the Future of Your{" "}
          <span className="text-gradient">Digital</span> Infrastructure
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          style={{
            fontSize: "1.25rem",
            opacity: 0.7,
            maxWidth: "500px",
            marginBottom: "3rem",
            lineHeight: 1.5,
          }}
        >
          Scale your operations with custom application development and
          AI-powered automation solutions.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="btn-primary"
          style={{ alignSelf: "flex-start", padding: "1.25rem 2.5rem" }}
        >
          Book a free consultation
          <span
            className="arrow-icon"
            style={{
              marginLeft: "1rem",
              background: "#0D0D0D",
              color: "white",
              borderRadius: "50%",
              width: "30px",
              height: "30px",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </span>
        </motion.button>
      </div>

      {/* Right Panel */}
      <div
        className="hero-panel hero-panel-right"
        style={{
          background: "#080808",
          position: "relative",
          borderLeft: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        {/* Abstract streaks background */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            overflow: "hidden",
            opacity: 0.4,
          }}
        >
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ x: "-100%", y: "100%", opacity: 0 }}
              animate={{ x: "100%", y: "-100%", opacity: [0, 1, 0] }}
              transition={{
                duration: 8 + i * 2,
                repeat: Infinity,
                delay: i * 1.5,
                ease: "linear",
              }}
              style={{
                position: "absolute",
                top: `${20 + i * 15}%`,
                left: "-20%",
                width: "150%",
                height: "1px",
                background: `linear-gradient(90deg, transparent, ${i % 2 === 0 ? "var(--accent-teal)" : "var(--accent-blue)"}, transparent)`,
                transform: "rotate(-45deg)",
              }}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{ position: "relative", zIndex: 1 }}
        >
          <h2
            className="heading-lg"
            style={{ marginBottom: "1.5rem", lineHeight: 1 }}
          >
            Modern Tech. <br />
            Made in <span className="text-gradient">Canada</span>.
          </h2>
          <p
            style={{
              fontSize: "1.125rem",
              opacity: 0.6,
              maxWidth: "400px",
              marginBottom: "4rem",
            }}
          >
            From Toronto to the world. We build the systems that drive modern
            business.
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              cursor: "pointer",
              opacity: 0.8,
            }}
            className="hover-link"
          >
            <span>Our Services</span>
            <span style={{ transform: "rotate(-45deg)" }}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <polyline points="19 12 12 19 5 12"></polyline>
              </svg>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
