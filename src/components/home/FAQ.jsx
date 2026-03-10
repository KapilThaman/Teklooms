import { motion, AnimatePresence } from "framer-motion";
import React, { useState } from "react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "How long does a typical AI implementation take?",
      answer:
        "Most implementations range from 4-12 weeks depending on complexity. Our 'Discovery Phase' ensures we have a clear roadmap within the first 10 days.",
    },
    {
      question: "Will this integrate with my existing software?",
      answer:
        "Yes. Our Agentic AI core is built to integrate via REST APIs, GraphQL, or custom webhooks with common SaaS stacks like Salesforce, HubSpot, and AWS.",
    },
    {
      question: "How do you handle data privacy and security?",
      answer:
        "Security is baked into our 'Persistence' layer. We follow SOC2 compliance standards and can deploy solutions on-prem or in isolated VPCs to ensure your proprietary data never leaves your control.",
    },
    {
      question: "What kind of ROI can I expect?",
      answer:
        "Our clients typically see a 30-40% reduction in manual processing costs within the first quarter of deployment. We prioritize high-impact, low-friction automations first.",
    },
  ];

  return (
    <section className="section-padding">
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.5fr",
            gap: "4rem",
          }}
        >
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
              FAQ
            </span>
            <h2 className="heading-lg">
              Answers that <br />
              <span className="text-gradient">move things forward</span>
            </h2>
          </div>

          {/* Right Column - Accordion */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            {faqs.map((faq, i) => (
              <div
                key={i}
                style={{
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                  paddingBottom: "1.5rem",
                  marginBottom: "1.5rem",
                }}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                  style={{
                    width: "100%",
                    background: "none",
                    border: "none",
                    color: "white",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    cursor: "pointer",
                    padding: "1rem 0",
                    textAlign: "left",
                  }}
                >
                  <span style={{ fontSize: "1.5rem", fontWeight: 500 }}>
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    style={{ fontSize: "1.5rem", opacity: 0.5 }}
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </motion.span>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 0.6 }}
                      exit={{ height: 0, opacity: 0 }}
                      style={{
                        overflow: "hidden",
                        fontSize: "1.125rem",
                        lineHeight: 1.6,
                      }}
                    >
                      <div style={{ padding: "1rem 0" }}>{faq.answer}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
