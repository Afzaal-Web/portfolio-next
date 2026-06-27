import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiDownload, FiEye, FiFileText } from 'react-icons/fi';
import { personalInfo } from '../../data/personal';
import { experience } from '../../data/experience';
import SectionHeading from '../common/SectionHeading';
import { fadeUp } from '../../utils/animations';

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
          <h3>{personalInfo.name}</h3>
          <p>{personalInfo.title}</p>

          <div className="resume-actions">
            <a href="/resume.pdf" download className="btn-primary-custom">
              <FiDownload /> Download Resume PDF
            </a>
            <button
              type="button"
              className="btn-outline-custom"
              onClick={() => setShowPreview(!showPreview)}
            >
              <FiEye /> {showPreview ? 'Hide Preview' : 'View Resume Online'}
            </button>
          </div>

          <AnimatePresence>
            {showPreview && (
              <motion.div
                className="resume-preview"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="resume-preview-header">
                  <h4>{personalInfo.name}</h4>
                  <p>{personalInfo.title}</p>
                  <p>{personalInfo.email} | {personalInfo.location}</p>
                </div>

                <div className="resume-preview-section">
                  <h5>Professional Summary</h5>
                  <p>{personalInfo.professionalSummary}</p>
                </div>

                <div className="resume-preview-section">
                  <h5>Experience</h5>
                  <ul>
                    {experience.map((exp) => (
                      <li key={exp.id}>
                        <strong>{exp.role}</strong> — {exp.company}
                        {exp.isCurrent && ' (Current)'}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="resume-preview-section">
                  <h5>Contact</h5>
                  <p>
                    GitHub: {personalInfo.github}<br />
                    LinkedIn: {personalInfo.linkedin}
                  </p>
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
