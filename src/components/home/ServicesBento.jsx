import { motion, AnimatePresence } from "framer-motion";
import React, { useState } from "react";

const ServicesBento = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const services = [
    {
      title: "Web & Mobile Development",
      category: "Software Engineering",
      tags: ["React & Next.js", "Native apps", "High performance"],
      description:
        "We build high-performance, scalable applications using the latest React, Next.js, and Native technologies. Our bespoke engineering ensures your digital presence is robust and future-proof.",
      features: [
        { value: "100%", label: "Custom Code" },
        { value: "0ms", label: "Latency Goal" },
        { value: "24/7", label: "Reliability" },
      ],
    },
    {
      title: "AI Automation Systems",
      category: "Cognitive Processing",
      tags: ["Intelligent Agents", "Lead Generation", "Workflow Automation"],
      description:
        "Intelligent agents that handle repetitive business tasks, appointment booking, and lead generation autonomously. We weave AI into your business fabric to leverage the best of what's possible today.",
      features: [
        { value: "85%", label: "Task Automation" },
        { value: "10x", label: "Speed Increase" },
        { value: "24/7", label: "Availability" },
      ],
    },
    {
      title: "Cloud & Data Infrastructure",
      category: "Database Architecture",
      tags: ["Multi-region", "Security First", "High Availability"],
      description:
        "Robust database architecture and cloud maintenance ensuring 99.9% uptime and security for your digital assets. We provide continuous monitoring and scaling support as your business grows.",
      features: [
        { value: "99.9%", label: "Uptime SLA" },
        { value: "0", label: "Data Breaches" },
        { value: "∞", label: "Scalability" },
      ],
    },
  ];

  const nextSlide = () =>
    setActiveIndex((prev) => (prev + 1) % services.length);
  const prevSlide = () =>
    setActiveIndex((prev) => (prev - 1 + services.length) % services.length);

  return (
    <section id="services" className="section-padding">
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
              Our Services
            </span>
            <h2 className="heading-lg" style={{ marginBottom: "4rem" }}>
              Engineering <br />
              <span className="text-gradient">Precision</span>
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
                  Bespoke solutions mapped to your needs
                </h3>
              </div>
              <div style={{ height: "350px" }}>
                <img
                  src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800"
                  alt="AI Service"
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
                      {services[activeIndex].title}
                    </h3>
                    <p style={{ fontSize: "1rem", opacity: 0.6 }}>
                      {services[activeIndex].category}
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
                  {services[activeIndex].tags.map((tag) => (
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
                  {services[activeIndex].description}
                </p>

                {/* Metrics */}
                <div className="metrics-grid">
                  {services[activeIndex].features.map((m) => (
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
                {services.map((_, i) => (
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

export default ServicesBento;
