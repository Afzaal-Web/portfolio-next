import { motion } from 'framer-motion';
import {
  FiMonitor, FiDatabase, FiGlobe, FiPenTool, FiCpu, FiCloud,
} from 'react-icons/fi';
import { FaWordpress } from 'react-icons/fa';

const iconMap = {
  monitor: FiMonitor,
  wordpress: FaWordpress,
  database: FiDatabase,
  api: FiGlobe,
  palette: FiPenTool,
  brain: FiCpu,
  cloud: FiCloud,
};

function ServiceCard({ service }) {
  const Icon = iconMap[service.icon] || FiMonitor;

  return (
    <motion.div
      className="service-card glass-card"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <div className="service-card-icon">
        <Icon />
      </div>
      <h3 className="service-card-title">{service.title}</h3>
      <p className="service-card-description">{service.description}</p>

      <ul className="service-card-list">
        {service.services.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {service.highlights && (
        <div className="service-highlights">
          {service.highlights.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      )}

      <div className="service-tech-tags">
        {service.technologies.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
    </motion.div>
  );
}

export default ServiceCard;
