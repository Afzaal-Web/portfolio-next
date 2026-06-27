"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiDownload, FiEye, FiFileText } from "react-icons/fi";
import SectionHeading from "../common/SectionHeading";
import { fadeUp } from "../../utils/animations";

function ResumeSection() {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <section id="resume" className="resume-section section-padding">
      <div className="container-custom">
        <SectionHeading
          label="Resume"
          title="My Resume"
          subtitle="Download or preview my professional resume"
        />

        <motion.div
          className="resume-card glass-card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <div className="resume-icon">
            <FiFileText />
          </div>

          <h3>Muhammad Afzaal</h3>
          <p>
            Software Engineer | Full-Stack Developer | WordPress & React
            Specialist
          </p>

          <div className="resume-actions">
            <a href="/resume.pdf" download className="btn-primary-custom">
              <FiDownload /> Download Resume PDF
            </a>

            <button
              type="button"
              className="btn-outline-custom"
              onClick={() => setShowPreview(!showPreview)}
            >
              <FiEye /> {showPreview ? "Hide Preview" : "View Resume Online"}
            </button>
          </div>

          <AnimatePresence>
            {showPreview && (
              <motion.div
                className="resume-preview-wrapper"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="resume-paper">
                  <div className="resume-preview-header">
                    <h2>Muhammad Afzaal</h2>
                    <p>
                      Software Engineer | Full-Stack Developer | WordPress &
                      React Specialist
                    </p>

                    <div className="resume-contact">
                      <span>Pakistan</span>
                      <span>afzaalwebsolutions@gmail.com</span>
                      <span>linkedin.com/afzaal</span>
                      <span>github.com/Afzaal-Web</span>
                    </div>
                  </div>

                  <div className="resume-preview-section">
                    <h3>Professional Summary</h3>
                    <p>
                      Results-driven Software Engineer with 3+ years of
                      experience across four software companies, specializing in
                      full-stack development, WordPress engineering, and MySQL
                      database architecture. Proven expertise designing complex
                      stored procedures, structured JSON request/response
                      systems, and high-performance REST APIs powering
                      production applications.
                    </p>
                  </div>

                  <div className="resume-preview-section">
                    <h3>Core Competencies</h3>

                    <div className="resume-skills-grid">
                      <div>
                        <h4>Frontend</h4>
                        <p>
                          React.js, Next.js, JavaScript, TypeScript, HTML5,
                          CSS3, Tailwind CSS, Bootstrap
                        </p>
                      </div>

                      <div>
                        <h4>Backend</h4>
                        <p>
                          Node.js, Express.js, PHP, REST API Design,
                          Authentication, Integrations
                        </p>
                      </div>

                      <div>
                        <h4>Databases</h4>
                        <p>
                          MySQL, Schema Design, Stored Procedures, Query
                          Optimization, JSON Data
                        </p>
                      </div>

                      <div>
                        <h4>WordPress</h4>
                        <p>
                          Custom Themes, Custom Plugins, Elementor, WooCommerce,
                          Optimization
                        </p>
                      </div>

                      <div>
                        <h4>UI/UX</h4>
                        <p>
                          Figma, Wireframing, Mobile App Design, User Flows,
                          Prototypes
                        </p>
                      </div>

                      <div>
                        <h4>AI & Automation</h4>
                        <p>
                          AI Agents, Agentic Workflows, MCP Integration,
                          ChatGPT, Claude, Cursor AI
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="resume-preview-section">
                    <h3>Professional Experience</h3>

                    <div className="resume-job">
                      <h4>Software Engineer</h4>
                      <span>Alphazeta Systems — Current</span>
                      <ul>
                        <li>
                          Engineer scalable full-stack web applications and
                          internal platforms.
                        </li>
                        <li>
                          Design and maintain REST APIs and backend services.
                        </li>
                        <li>
                          Architect and optimize MySQL databases using
                          structured JSON patterns.
                        </li>
                        <li>
                          Diagnose production database issues and performance
                          bottlenecks.
                        </li>
                      </ul>
                    </div>

                    <div className="resume-job">
                      <h4>Software Engineer</h4>
                      <span>SoundView Technologies — 2022 - 2025</span>
                      <ul>
                        <li>
                          Built full-stack web applications with REST API
                          integrations.
                        </li>
                        <li>
                          Resolved performance bottlenecks across production
                          systems.
                        </li>
                        <li>
                          Contributed to SoundViewTech.com using a modern
                          Next.js stack.
                        </li>
                      </ul>
                    </div>

                    <div className="resume-job">
                      <h4>Software Engineer</h4>
                      <span>Elite Technologies — 2021 - 2022</span>
                      <ul>
                        <li>
                          Delivered custom WordPress themes, plugins, and
                          business functionality.
                        </li>
                        <li>
                          Built dynamic parameter-based content personalization
                          systems.
                        </li>
                        <li>
                          Created UI/UX designs, wireframes, and prototypes in
                          Figma.
                        </li>
                      </ul>
                    </div>

                    <div className="resume-job">
                      <h4>Junior Software Engineer</h4>
                      <span>Seminal Soft — 2019 - 2021</span>
                      <ul>
                        <li>Developed and maintained PHP-based websites.</li>
                        <li>
                          Managed database structures and performed
                          testing/debugging.
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="resume-preview-section">
                    <h3>Featured Projects</h3>
                    <ul className="resume-project-list">
                      <li>
                        <strong>EliteNY.com</strong> — WordPress, PHP,
                        JavaScript, MySQL
                      </li>
                      <li>
                        <strong>SoundViewTech.com</strong> — Next.js, React,
                        Bootstrap
                      </li>
                      <li>
                        <strong>Ride Hailing App</strong> — Figma, UX Design,
                        Prototyping
                      </li>
                      <li>
                        <strong>Flight View Dashboard</strong> — Next.js, React,
                        REST APIs
                      </li>
                      <li>
                        <strong>Database Logs Viewer</strong> — Next.js, MySQL,
                        REST APIs
                      </li>
                      <li>
                        <strong>Property Agent Manager</strong> — WordPress,
                        PHP, JavaScript
                      </li>
                    </ul>
                  </div>

                  <div className="resume-preview-section">
                    <h3>Additional Information</h3>
                    <p>
                      4+ professional companies worked with • 50+ projects
                      delivered • Hands-on experience with production
                      applications • Practical AI-assisted development workflow
                      integration
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

export default ResumeSection;
