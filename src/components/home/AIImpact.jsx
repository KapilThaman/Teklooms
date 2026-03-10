import { motion, AnimatePresence } from "framer-motion";
import React, { useState } from "react";

const AIImpact = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const studies = [
    {
      title: "Scaling a Logistics Leader",
      category: "Global Supply Chain",
      tags: ["AI Orchestration", "Predictive Analytics"],
      description:
        "Replaced legacy email booking with an AI Agent integrated with real-time fleet data. Logistics Pro implemented our Agentic AI core to handle real-time routing and warehouse optimization. The result was a dramatic decrease in transit times and a major boost in labor efficiency across three international hubs.",
      metrics: [
        { value: "40%", label: "Lead Conversion Increase" },
        { value: "15%", label: "Cost Reduction" },
        { value: "30h", label: "Saved per shipment" },
      ],
    },
    {
      title: "Retail Support Automation",
      category: "Customer Experience",
      tags: ["Custom GPT", "Autonomous Support"],
      description:
        "Custom GPT orchestration handling 85% of tier-1 customer inquiries autonomously. We built systems that minimize mistakes and reduce risks, significantly lowering support costs while increasing customer satisfaction metrics across the board.",
      metrics: [
        { value: "120+", label: "Monthly Hours Saved" },
        { value: "85%", label: "Automated Responses" },
        { value: "24/7", label: "Support Coverage" },
      ],
    },
    {
      title: "Financial Core Migration",
      category: "Fintech Infrastructure",
      tags: ["Cloud-native", "Real-time Sync", "NoSQL"],
      description:
        "Cloud-native NoSQL architecture with multi-region failover and real-time sync. We ensure that critical financial records remain accessible and secure with 99.99% uptime, removing manual bottlenecks in their legacy operations.",
      metrics: [
        { value: "99.99%", label: "Uptime Stability" },
        { value: "0", label: "Data Loss Incidents" },
        { value: "100%", label: "Compliance Met" },
      ],
    },
  ];

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % studies.length);
  const prevSlide = () =>
    setActiveIndex((prev) => (prev - 1 + studies.length) % studies.length);

  return (
    <section id="impact" className="section-padding">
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
              Our impact
            </span>
            <h2 className="heading-lg" style={{ marginBottom: "4rem" }}>
              Proof in <br />
              <span className="text-gradient">Performance</span>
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
                  Measurable outcomes for ambitious teams
                </h3>
              </div>
              <div
                style={{
                  height: "350px",
                  background:
                    "linear-gradient(135deg, var(--accent-teal), var(--accent-blue))",
                  opacity: 0.8,
                }}
              ></div>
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
                      {studies[activeIndex].title}
                    </h3>
                    <p style={{ fontSize: "1rem", opacity: 0.6 }}>
                      {studies[activeIndex].category}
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
                  {studies[activeIndex].tags.map((tag) => (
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
                  {studies[activeIndex].description}
                </p>

                {/* Metrics */}
                <div className="metrics-grid">
                  {studies[activeIndex].metrics.map((m) => (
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
                {studies.map((_, i) => (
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

export default AIImpact;
