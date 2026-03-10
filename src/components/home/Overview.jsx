import { motion, useInView } from "framer-motion";
import React, { useEffect, useState, useRef } from "react";

const Overview = () => {
  const imageCards = [
    {
      title: "App Development",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "AI Automation",
      img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Business Intelligence",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Cloud Strategy",
      img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Agent Optimization",
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Digital Architecture",
      img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
    },
  ];

  // Double the cards for infinite effect
  const carouselItems = [...imageCards, ...imageCards];

  return (
    <section
      id="overview"
      className="section-padding light-theme"
      style={{ overflow: "hidden" }}
    >
      <div className="container">
        <div className="grid-2-col">
          <div>
            <span
              style={{
                display: "inline-block",
                padding: "0.5rem 1rem",
                border: "1px solid rgba(0,0,0,0.1)",
                borderRadius: "2rem",
                fontSize: "0.75rem",
                marginBottom: "2.5rem",
              }}
            >
              Overview
            </span>
            <h2
              className="heading-lg"
              style={{ color: "var(--text-secondary)", lineHeight: 1.1 }}
            >
              Engineering your <br />
              shift to <span className="text-gradient">AI excellence</span>
            </h2>
          </div>
          <div style={{ paddingTop: "6rem" }}>
            <p
              style={{
                fontSize: "1.25rem",
                lineHeight: 1.7,
                opacity: 0.8,
                color: "var(--text-secondary)",
              }}
            >
              Teklooms is at the bleeding edge of the intelligence revolution.
              We aren't just building software; we are architecting the next
              generation of Agentic AI and SaaS ecosystems. Our mission is to
              build intelligent, scalable, and human-centered digital solutions
              that redefine how businesses operate in the AI era.
            </p>
          </div>
        </div>
      </div>

      {/* Infinite Auto-Scroll Carousel */}
      <div
        className="carousel-container"
        style={{ width: "100%", overflow: "hidden", position: "relative" }}
      >
        <motion.div
          animate={{ x: [0, -2820] }} // Adjusted for item width
          transition={{ duration: 40, ease: "linear", repeat: Infinity }}
          style={{
            display: "flex",
            gap: "2rem",
            paddingLeft: "2rem",
            width: "max-content",
          }}
        >
          {carouselItems.map((card, i) => (
            <div
              key={`${card.title}-${i}`}
              style={{
                position: "relative",
                width: "450px",
                height: "550px",
                borderRadius: "2.5rem",
                overflow: "hidden",
                flexShrink: 0,
              }}
            >
              <img
                src={card.img}
                alt={card.title}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "2rem",
                  left: "0",
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    background: "white",
                    padding: "0.8rem 1.8rem",
                    borderRadius: "2.5rem",
                    color: "black",
                    fontSize: "1rem",
                    fontWeight: 600,
                    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                  }}
                >
                  {card.title}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Stats Section */}
      <div className="container" style={{ marginTop: "10rem" }}>
        <div className="stats-grid">
          <StatBox number={12} suffix="k+" label="Manual processes automated" />
          <StatBox
            number={58}
            suffix="+"
            label="Companies transformed with our solutions"
          />
          <StatBox
            number={32}
            prefix="~"
            suffix="%"
            label="Average cost reduction in every project"
          />
          <StatBox
            number={300}
            suffix="k+"
            label="Total hours saved for our clients"
          />
        </div>
      </div>
    </section>
  );
};

const StatBox = ({ number, prefix = "", suffix = "", label }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      style={{ textAlign: "left" }}
    >
      <div
        style={{
          fontSize: "5rem",
          fontWeight: 700,
          marginBottom: "1.5rem",
          color: "var(--text-secondary)",
          letterSpacing: "-2px",
        }}
      >
        {prefix}
        <Counter target={number} />
        {suffix}
      </div>
      <p
        style={{
          color: "rgba(0,0,0,0.5)",
          fontSize: "1.125rem",
          lineHeight: 1.4,
          maxWidth: "220px",
        }}
      >
        {label}
      </p>
    </motion.div>
  );
};

const Counter = ({ target }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2500;
      const increment = target / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [target, isInView]);

  return <span ref={ref}>{count}</span>;
};

export default Overview;
