import { motion } from 'framer-motion';
import {
  FiCode, FiDatabase, FiCpu, FiPenTool,
} from 'react-icons/fi';
import { FaReact } from 'react-icons/fa';
import { certifications, learningFocusAreas } from '../../data/certifications';
import SectionHeading from '../common/SectionHeading';
import { staggerContainer, fadeUp } from '../../utils/animations';

const certIcons = {
  code: FiCode,
  react: FaReact,
  database: FiDatabase,
  brain: FiCpu,
  palette: FiPenTool,
};

function Certifications() {
  return (
    <section id="certifications" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label="Learning"
          title="Certifications & Learning"
          subtitle="Continuous growth across full-stack, AI, and design disciplines"
        />

        <motion.div
          className="row g-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {certifications.map((cert) => {
            const Icon = certIcons[cert.icon] || FiCode;
            return (
              <motion.div
                key={cert.id}
                className="col-md-6 col-lg-4"
                variants={fadeUp}
              >
                <div className="cert-card glass-card">
                  <div className="cert-icon">
                    <Icon />
                  </div>
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-description">{cert.description}</p>
                  <span className="cert-status">{cert.status}</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          className="learning-focus glass-card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h4>Current Focus Areas</h4>
          <div className="learning-focus-tags">
            {learningFocusAreas.map((area) => (
              <span key={area}>{area}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Certifications;
