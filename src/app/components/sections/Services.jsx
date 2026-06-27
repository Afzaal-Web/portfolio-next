import { motion } from 'framer-motion';
import {
  FiTarget, FiLayers, FiCpu, FiTrendingUp, FiBookOpen,
} from 'react-icons/fi';
import { services, servicesIntro } from '../../data/services';
import { whyWorkWithMe } from '../../data/personal';
import SectionHeading from '../common/SectionHeading';
import ServiceCard from '../cards/ServiceCard';
import { staggerContainer, fadeUp } from '../../utils/animations';

const whyIcons = {
  lightbulb: FiTarget,
  layers: FiLayers,
  cpu: FiCpu,
  target: FiTrendingUp,
  book: FiBookOpen,
};

function Services() {
  return (
    <section id="services" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label="Services"
          title="What I Do"
          subtitle={servicesIntro}
        />

        <motion.div
          className="row g-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              className="col-md-6 col-lg-4"
              variants={fadeUp}
            >
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </motion.div>

        <div className="why-section">
          <SectionHeading
            label="Why Me"
            title="Why Work With Me"
          />

          <motion.div
            className="row g-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {whyWorkWithMe.map((item) => {
              const Icon = whyIcons[item.icon] || FiTarget;
              return (
                <motion.div
                  key={item.title}
                  className="col-md-6 col-lg-4"
                  variants={fadeUp}
                >
                  <div className="why-card glass-card">
                    <div className="why-card-icon">
                      <Icon />
                    </div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Services;
