import { statistics } from '../../data/stats';
import SectionHeading from '../common/SectionHeading';
import Counter from '../cards/Counter';

function Statistics() {
  return (
    <section id="statistics" className="statistics-section section-padding">
      <div className="container-custom">
        <SectionHeading
          label="Achievements"
          title="By The Numbers"
          subtitle="Key milestones from my professional journey"
        />

        <div className="row g-4">
          {statistics.map((stat) => (
            <div key={stat.id} className="col-6 col-md-4 col-lg">
              <Counter
                value={stat.value}
                suffix={stat.suffix}
                textValue={stat.textValue}
                label={stat.label}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Statistics;
