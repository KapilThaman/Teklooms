import { motion, AnimatePresence } from "framer-motion";
import React, { useState } from "react";

const HowWeWork = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const phases = [
    {
      title: "Discovery & Analysis",
      category: "Phase 1",
      tags: ["Analysis", "Consultation", "Planning"],
      description:
        "We start by understanding your business, identifying key challenges and uncovering AI opportunities. Through deep analysis and consultation, we define what to automate, how to do it, and where it will bring the most value. This phase sets the foundation for efficient, cost-effective solutions.",
      metrics: [
        { value: "100%", label: "Business Alignment" },
        { value: "Full", label: "Process Mapping" },
        { value: "Clear", label: "ROI Projection" },
      ],
    },
    {
      title: "The AI Fit & Engineering",
      category: "Phase 2",
      tags: ["Architecture", "Integration", "Bespoke"],
      description:
        "Our engineers architect a solution that integrates seamlessly with your existing stack. We don't just 'add' AI; we weave it into your business fabric, ensuring that every touchpoint is enhanced by intelligent automation, data persistence, and technical excellence.",
      metrics: [
        { value: "Custom", label: "System Design" },
        { value: "Seamless", label: "Stack Integration" },
        { value: "Scalable", label: "Architecture" },
      ],
    },
    {
      title: "Ongoing Support & Scale",
      category: "Phase 3",
      tags: ["Monitoring", "Optimization", "Growth"],
      description:
        "Implementation is just the beginning. We provide continuous monitoring, model optimization, and scaling support as your business grows. Our team remains your strategic technical partner, ensuring your systems remain at the bleeding edge.",
      metrics: [
        { value: "24/7", label: "System Monitoring" },
        { value: "Cont.", label: "Optimization" },
        { value: "Global", label: "Scale Ready" },
      ],
    },
    {
      title: "Our Core Manifesto",
      category: "Values",
      tags: ["Canadian Rooted", "Transparency"],
      description:
        "Driven by Canadian innovation. Obsessed with technical excellence. Bespoke engineering for the AI era. Transparency at every layer. Autonomous roots. Global scale. We partner with leaders who value precision over speed and long-term stability.",
      metrics: [
        { value: "Integrity", label: "At our core" },
        { value: "Quality", label: "In engineering" },
        { value: "Open", label: "In everything" },
      ],
    },
  ];

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % phases.length);
  const prevSlide = () =>
    setActiveIndex((prev) => (prev - 1 + phases.length) % phases.length);

  return (
    <section id="how-we-work" className="section-padding">
      <div className="container">
        <div className="split-layout-grid">
          {/* Left Column */}
          <div>
            <span
              style={{
                display: "inline-block",
                padding: "0.5rem 1rem",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "2rem",
                fontSize: "0.75rem",
                marginBottom: "2rem",
                opacity: 0.6,
              }}
            >
              How we work
            </span>
            <h2 className="heading-lg" style={{ marginBottom: "4rem" }}>
              Smart steps to your <br />
              <span className="text-gradient">growth</span>
            </h2>

            {/* Sub-Card */}
            <div
              className="glass-card"
              style={{
                padding: "0",
                overflow: "hidden",
                background: "#0D0D0D",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <div style={{ padding: "2.5rem" }}>
                <h3
                  className="heading-sm"
                  style={{ marginBottom: "1rem", maxWidth: "300px" }}
                >
                  Local Integrity. Global Impact.
                </h3>
              </div>
              <div style={{ height: "350px" }}>
                <img
                  src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800"
                  alt="Office"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </div>
          </div>

          {/* Right Column - Carousel Card */}
          <div
            className="glass-card content-card-padding"
            style={{
              background: "white",
              color: "black",
              position: "relative",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                style={{ flex: 1 }}
              >
                {/* Header */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1.5rem",
                    marginBottom: "2.5rem",
                  }}
                >
                  <div>
                    <h3 style={{ fontSize: "1.5rem", fontWeight: 700 }}>
                      {phases[activeIndex].title}
                    </h3>
                    <p style={{ fontSize: "1rem", opacity: 0.6 }}>
                      {phases[activeIndex].category}
                    </p>
                  </div>
                </div>

                {/* Tags */}
                <div
                  style={{
                    display: "flex",
                    gap: "0.75rem",
                    marginBottom: "3rem",
                  }}
                >
                  {phases[activeIndex].tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: "0.875rem",
                        padding: "0.6rem 1.2rem",
                        background: "#F5F5F5",
                        borderRadius: "2rem",
                        opacity: 0.8,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Description */}
                <p
                  style={{
                    fontSize: "1.125rem",
                    lineHeight: 1.6,
                    opacity: 0.8,
                    marginBottom: "4rem",
                  }}
                >
                  {phases[activeIndex].description}
                </p>

                {/* Metrics */}
                <div className="metrics-grid">
                  {phases[activeIndex].metrics.map((m) => (
                    <div
                      key={m.label}
                      style={{
                        background: "#F9F9F9",
                        padding: "2rem 1.5rem",
                        borderRadius: "1.5rem",
                        textAlign: "left",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "1.75rem",
                          fontWeight: 700,
                          marginBottom: "0.5rem",
                        }}
                      >
                        {m.value}
                      </div>
                      <div
                        style={{
                          fontSize: "0.75rem",
                          opacity: 0.6,
                          lineHeight: 1.3,
                        }}
                      >
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: "auto",
                borderTop: "1px solid rgba(0,0,0,0.05)",
                paddingTop: "2rem",
              }}
            >
              <div style={{ display: "flex", gap: "1rem" }}>
                <button
                  onClick={prevSlide}
                  style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "1rem",
                    border: "1px solid rgba(0,0,0,0.05)",
                    background: "white",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
                <button
                  onClick={nextSlide}
                  style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "1rem",
                    border: "1px solid rgba(0,0,0,0.05)",
                    background: "white",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </div>

              {/* Dots */}
              <div style={{ display: "flex", gap: "0.5rem" }}>
                {phases.map((_, i) => (
                  <div
                    key={i}
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background:
                        i === activeIndex ? "black" : "rgba(0,0,0,0.1)",
                      transition: "0.3s",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowWeWork;
