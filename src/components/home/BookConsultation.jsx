import { motion } from "framer-motion";
import React from "react";

const BookConsultation = () => {
  const technologies = [
    {
      name: "React",
      logo: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
    },
    {
      name: "Node.js",
      logo: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg",
    },
    {
      name: "Python",
      logo: "https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg",
    },
    {
      name: "AWS",
      logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
    },
    {
      name: "Power BI",
      logo: "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg",
    },
    {
      name: "iOS",
      logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    },
    {
      name: "Android",
      logo: "https://upload.wikimedia.org/wikipedia/commons/d/d7/Android_robot.svg",
    },
  ];

  return (
    <section className="section-padding" style={{ backgroundColor: "#F7F7F7" }}>
      <div className="container" style={{ maxWidth: "1400px" }}>
        <div className="grid-2-col" style={{ marginBottom: 0 }}>
          {/* Left Side Column */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "2rem" }}
          >
            {/* Top Dark Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{
                background: "#0A0A0E",
                padding: "2.5rem 1.5rem",
                borderRadius: "2rem",
                flex: "1",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-start",
                boxSizing: "border-box",
                overflow: "hidden",
              }}
              className="consultation-card"
            >
              <h2
                className="heading-lg"
                style={{
                  marginBottom: "2rem",
                  color: "white",
                  fontWeight: 500,
                  letterSpacing: "-1px",
                  wordWrap: "break-word",
                  overflowWrap: "break-word",
                }}
              >
                Take the first step towards smarter decisions today with
                Teklooms
              </h2>
              <p
                style={{
                  opacity: 0.8,
                  fontSize: "1.1rem",
                  maxWidth: "100%",
                  lineHeight: 1.6,
                  color: "white",
                  fontWeight: 300,
                }}
              >
                Start automating with AI and scaling your business more
                efficiently with a trusted and experienced partner today.
              </p>
            </motion.div>

            {/* Bottom Light Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{
                background: "transparent",
                border: "1px solid rgba(0,0,0,0.06)",
                padding: "2.5rem 1.5rem",
                borderRadius: "2rem",
                color: "black",
                position: "relative",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                boxSizing: "border-box",
                overflow: "hidden",
              }}
              className="consultation-card"
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.5rem 1rem",
                  border: "1px solid rgba(0,0,0,0.08)",
                  borderRadius: "2rem",
                  marginBottom: "3rem",
                  width: "max-content",
                }}
              >
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: "#4ADE80",
                    boxShadow: "0 0 8px rgba(74, 222, 128, 0.5)",
                  }}
                ></div>
                <span style={{ fontSize: "0.9rem", color: "#555" }}>
                  Available For Projects
                </span>
              </div>
              <h3
                className="heading-md"
                style={{
                  color: "black",
                  marginBottom: "1.5rem",
                  fontWeight: 500,
                  letterSpacing: "-0.5px",
                  wordWrap: "break-word",
                  overflowWrap: "break-word",
                }}
              >
                We work with World's best technologies
              </h3>
              <p
                style={{
                  color: "#666",
                  fontSize: "1.05rem",
                  marginBottom: "4rem",
                  maxWidth: "100%",
                  lineHeight: 1.6,
                  fontWeight: 300,
                }}
              >
                Join the companies that are transforming their operations,
                saving time, and unlocking new growth through intelligent
                automation.
              </p>

              {/* Technologies Carousel */}
              <div
                style={{
                  overflow: "hidden",
                  position: "relative",
                  width: "100%",
                  maxWidth: "100%",
                  maskImage:
                    "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
                }}
              >
                <motion.div
                  animate={{ x: ["0%", "-50%"] }}
                  transition={{
                    duration: 25,
                    ease: "linear",
                    repeat: Infinity,
                  }}
                  style={{
                    display: "flex",
                    gap: "2.5rem",
                    alignItems: "center",
                    width: "max-content",
                    paddingRight: "2.5rem",
                    willChange: "transform",
                  }}
                >
                  {[
                    ...technologies,
                    ...technologies,
                    ...technologies,
                    ...technologies,
                  ].map((tech, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.6rem",
                        flexShrink: 0,
                      }}
                    >
                      <div
                        style={{
                          width: "38px",
                          height: "38px",
                          borderRadius: "50%",
                          background: "rgba(0,0,0,0.04)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          overflow: "hidden",
                          padding: "6px",
                        }}
                      >
                        <img
                          src={tech.logo}
                          alt={tech.name}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "contain",
                            filter: "grayscale(1) brightness(0) opacity(0.8)",
                          }}
                        />
                      </div>
                      <span
                        style={{
                          fontWeight: 600,
                          fontSize: "1.3rem",
                          color: "black",
                          letterSpacing: "-0.5px",
                        }}
                      >
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Right Side - Form with Background Image */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            style={{
              borderRadius: "2rem",
              overflow: "hidden",
              position: "relative",
              backgroundImage: `url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* White Card Container */}
            <div
              className="consultation-form-card"
              style={{
                background: "#F4F4F4",
                borderRadius: "1.5rem",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                boxSizing: "border-box",
              }}
            >
              <h2
                className="heading-md"
                style={{
                  fontWeight: 500,
                  marginBottom: "3rem",
                  letterSpacing: "-0.5px",
                  color: "#000",
                  wordWrap: "break-word",
                  overflowWrap: "break-word",
                }}
              >
                Have a project in mind?
              </h2>

              <form
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.5rem",
                  flex: "1",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem",
                  }}
                >
                  <label
                    style={{
                      fontSize: "0.95rem",
                      color: "#555",
                    }}
                  >
                    Name*
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    style={{
                      background: "#EBEBEB",
                      border: "none",
                      padding: "1.2rem 1.4rem",
                      borderRadius: "0.8rem",
                      fontSize: "1.05rem",
                      outline: "none",
                      width: "100%",
                      maxWidth: "100%",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem",
                  }}
                >
                  <label
                    style={{
                      fontSize: "0.95rem",
                      color: "#555",
                    }}
                  >
                    Email*
                  </label>
                  <input
                    type="email"
                    placeholder="john@site.com"
                    style={{
                      background: "#EBEBEB",
                      border: "none",
                      padding: "1.2rem 1.4rem",
                      borderRadius: "0.8rem",
                      fontSize: "1.05rem",
                      outline: "none",
                      width: "100%",
                      maxWidth: "100%",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem",
                  }}
                >
                  <label
                    style={{
                      fontSize: "0.95rem",
                      color: "#555",
                    }}
                  >
                    Message
                  </label>
                  <textarea
                    placeholder="Please type here..."
                    style={{
                      background: "#EBEBEB",
                      border: "none",
                      padding: "1.2rem 1.4rem",
                      borderRadius: "0.8rem",
                      fontSize: "1.05rem",
                      height: "160px",
                      resize: "none",
                      outline: "none",
                      width: "100%",
                      maxWidth: "100%",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <div>
                  <button
                    className="btn-consultation"
                    style={{
                      background: "#222",
                      color: "white",
                      padding: "0.6rem 0.6rem 0.6rem 2rem",
                      borderRadius: "2.5rem",
                      display: "inline-flex",
                      gap: "1.5rem",
                      alignItems: "center",
                      marginTop: "1.5rem",
                      border: "none",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.background = "#000")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.background = "#222")
                    }
                  >
                    <span style={{ fontWeight: 400, fontSize: "1.05rem" }}>
                      Book free consultation
                    </span>
                    <div
                      style={{
                        background: "white",
                        color: "black",
                        width: "44px",
                        height: "44px",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <svg
                        className="arrow-icon"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </div>
                  </button>
                </div>
              </form>

              {/* Experts Section */}
              <div
                style={{
                  marginTop: "3rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center" }}>
                  {[
                    "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100",
                    "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100",
                    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100",
                    "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&q=80&w=100",
                  ].map((url, i) => (
                    <div
                      key={i}
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "50%",
                        border: "2px solid #F4F4F4",
                        overflow: "hidden",
                        marginLeft: i > 0 ? "-10px" : "0",
                      }}
                    >
                      <img
                        src={url}
                        alt="expert"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                  ))}
                </div>
                <span style={{ fontSize: "0.9rem", color: "#666" }}>
                  + 12 experts to elevate your business
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BookConsultation;
