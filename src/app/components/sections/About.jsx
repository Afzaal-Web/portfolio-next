import { motion } from 'framer-motion';
import { FiCode, FiLayers, FiDatabase, FiPenTool } from 'react-icons/fi';
import { personalInfo } from '../../data/personal';
import SectionHeading from '../common/SectionHeading';
import { fadeUp, staggerContainer } from '../../utils/animations';

const highlights = [
  { icon: FiCode, text: 'Full-Stack Development' },
  { icon: FiLayers, text: 'WordPress Engineering' },
  { icon: FiDatabase, text: 'Database Design' },
  { icon: FiPenTool, text: 'UI/UX Design' },
];

function About() {
  return (
    <section id="about" className="about-section section-padding">
      <div className="container-custom">
        <SectionHeading
          label="About Me"
          title="Who I Am"
          subtitle="Passionate software engineer building solutions that matter"
        />

        <div className="row g-4 align-items-center">
          <div className="col-lg-7">
            <motion.div
              className="about-content glass-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <p>{personalInfo.aboutText}</p>
              <p>{personalInfo.aboutExtended}</p>
              <p>{personalInfo.aboutClosing}</p>

              <div className="about-highlights">
                {highlights.map(({ icon: Icon, text }) => (
                  <div key={text} className="about-highlight-item">
                    <Icon className="about-highlight-icon" />
                    <span className="about-highlight-text">{text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="col-lg-5">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="about-info-grid">
                {[
                  { value: '4+', label: 'Companies' },
                  { value: '50+', label: 'Projects' },
                  { value: '3+', label: 'Years Experience' },
                  { value: '20+', label: 'Technologies' },
                ].map((item) => (
                  <motion.div
                    key={item.label}
                    className="about-info-item glass-card"
                    variants={fadeUp}
                  >
                    <h4>{item.value}</h4>
                    <p>{item.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
