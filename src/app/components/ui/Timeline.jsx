import { motion } from 'framer-motion';
import { fadeUp } from '../../utils/animations';

function Timeline({ items }) {
  return (
    <div className="timeline">
      {items.map((item, index) => (
        <motion.div
          key={item.id}
          className={`timeline-item ${item.isCurrent ? 'current' : ''}`}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          transition={{ delay: index * 0.15 }}
        >
          <div className="timeline-dot" />
          <div className="timeline-card glass-card">
            <h3 className="timeline-company">{item.company}</h3>
            <p className="timeline-role">{item.role}</p>
            <span className="timeline-period">
              {item.isCurrent ? 'Current' : item.period}
            </span>
            <ul className="timeline-responsibilities">
              {item.responsibilities.map((resp) => (
                <li key={resp}>{resp}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default Timeline;
