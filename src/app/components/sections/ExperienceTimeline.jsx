import { experience } from '../../data/experience';
import SectionHeading from '../common/SectionHeading';
import Timeline from '../ui/Timeline';

function ExperienceTimeline() {
  return (
    <section id="experience" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label="Experience"
          title="Professional Experience"
          subtitle="My journey across software companies building impactful solutions"
        />
        <Timeline items={experience} />
      </div>
    </section>
  );
}

export default ExperienceTimeline;
