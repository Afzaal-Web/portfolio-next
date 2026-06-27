import { motion } from 'framer-motion';
import { skillCategories } from '../../data/skills';
import SectionHeading from '../common/SectionHeading';
import SkillCard from '../cards/SkillCard';
import { staggerContainer, fadeUp } from '../../utils/animations';

function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label="Skills"
          title="Skills & Technologies"
          subtitle="Technologies and tools I use to build exceptional digital products"
        />

        <motion.div
          className="row g-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.id}
              className="col-md-6 col-lg-4"
              variants={fadeUp}
            >
              <SkillCard category={category} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
