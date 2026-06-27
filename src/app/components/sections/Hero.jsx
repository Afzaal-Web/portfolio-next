import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiDownload } from "react-icons/fi";
import { personalInfo, socialLinks } from "../../data/personal";
import TypingAnimation from "../ui/TypingAnimation";
import { fadeUp, fadeRight } from "../../utils/animations";

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container-custom">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <motion.div initial="hidden" animate="visible" variants={fadeUp}>
              <p className="hero-greeting">Hello, I&apos;m</p>
              <h1 className="hero-name text-gradient">{personalInfo.name}</h1>
              <TypingAnimation roles={personalInfo.typingRoles} />
              <p className="hero-description">{personalInfo.heroDescription}</p>

              <div className="hero-buttons">
                <a href="#contact" className="btn-primary-custom">
                  Contact Me
                </a>
                <a href="/resume.pdf" download className="btn-outline-custom">
                  <FiDownload /> Download Resume
                </a>
              </div>

              <div className="hero-social">
                {socialLinks.map((link) => {
                  const icons = {
                    github: FiGithub,
                    linkedin: FiLinkedin,
                    email: FiMail,
                  };
                  const Icon = icons[link.icon];
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      className="hero-social-link"
                      target={link.icon !== "email" ? "_blank" : undefined}
                      rel={
                        link.icon !== "email"
                          ? "noopener noreferrer"
                          : undefined
                      }
                      aria-label={link.label}
                    >
                      <Icon />
                    </a>
                  );
                })}
              </div>

              <div className="hero-badge">
                <span className="badge-current">
                  Currently Working at Alphazeta Systems
                </span>
              </div>
            </motion.div>
          </div>

          <div className="col-lg-5">
            <motion.div
              className="hero-visual"
              initial="hidden"
              animate="visible"
              variants={fadeRight}
            >
              <div className="hero-avatar-wrapper animate-float">
                <div className="hero-avatar-ring" />
                <div className="hero-avatar">
                  <img src="/me.png" alt="Profile Avatar" />
                </div>
                <div className="hero-floating-badge badge-1">Full-Stack</div>
                <div className="hero-floating-badge badge-2">React & WP</div>
                <div className="hero-floating-badge badge-3">AI Solutions</div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="hero-summary-card glass-card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <p>{personalInfo.professionalSummary}</p>
          <p>{personalInfo.professionalSummaryExtended}</p>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
