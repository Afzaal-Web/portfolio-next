import { motion } from 'framer-motion';
import {
  FiCode, FiServer, FiDatabase, FiGlobe, FiPenTool, FiCpu, FiCloud,
} from 'react-icons/fi';
import { FaWordpress } from 'react-icons/fa';

const iconMap = {
  code: FiCode,
  server: FiServer,
  database: FiDatabase,
  wordpress: FaWordpress,
  palette: FiPenTool,
  brain: FiCpu,
  cloud: FiCloud,
  globe: FiGlobe,
};

function SkillCard({ category }) {
  const Icon = iconMap[category.icon] || FiCode;

  return (
    <motion.div
      className="skill-card glass-card"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <div className="skill-card-header">
        <div className="skill-card-icon">
          <Icon />
        </div>
        <div>
          <h3 className="skill-card-title">{category.title}</h3>
          {category.subtitle && (
            <p className="skill-card-subtitle">{category.subtitle}</p>
          )}
        </div>
      </div>

      {category.skills && (
        <ul className="skill-list">
          {category.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      )}

      {category.groups && category.groups.map((group) => (
        <div key={group.label} className="skill-group">
          <div className="skill-group-label">{group.label}</div>
          <ul className="skill-list">
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}

      {category.highlights && (
        <div className="skill-highlights">
          <div className="skill-highlights-label">Projects Include</div>
          <div className="skill-highlights-list">
            {category.highlights.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default SkillCard;
