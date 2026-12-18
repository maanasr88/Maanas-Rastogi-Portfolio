import { Link } from 'react-router-dom'
import DetailPage from '../../components/DetailPage'
import ScrollReveal from '../../components/ScrollReveal'
import StatRow from '../../components/StatRow'
import { IconRacing } from '../../components/Icons'
import img from '../../img'
import { bajaSubprojects } from '../../data/projects'
import BajaSensorMap from '../../components/BajaSensorMap'
import BajaSubGrid from '../../components/BajaSubGrid'

const toc = [
  { id: 'overview',    label: 'Overview' },
  { id: 'suite',       label: 'Sensor Suite Research' },
  { id: 'control',     label: 'Control Algorithms' },
  { id: 'leadership',  label: 'Leadership' },
]


const comp1 = bajaSubprojects.filter(s => s.season === 'comp1')

const specs = [
  { value: '10+',    label: 'Members Led' },
  { value: '7+',     label: 'Onboard Sensors' },
  { value: '<50 ms', label: 'Processing Delay' },
  { value: String(comp1.length), label: 'Research Projects' },
]


export default function BajaRacing() {
  return (
    <DetailPage
        toc={toc}
        backTo="/baja"
        backLabel="All Baja work"
        tag="Longhorn Baja Racing · Competition 1 · Aug – Sep"
        status="research"
        title="Competition 1: Electronics Research"
        summary="The first-year car: researching, scoring and prototyping the sensor suite and control approach that the next car is built on."
        icon={<IconRacing />}
        heroImage={img('/images/baja-racing/competition/side-sunset.jpg')}
        heroStyle={{ backgroundPosition: 'center 62%' }}
        software={['Altium Designer', 'Circuit Theory', 'PCB Design', 'Sensor Integration']}
        roles={['Racing Team Electronics Lead']}
      >
        <ScrollReveal>
          <div id="overview" className="project-section">
            <h3>Overview</h3>
            <p>
              As Electronics Lead for Longhorn Baja Racing, I direct vehicle electrical integration for
              the team's Baja SAE off-road competition car. For the first-year car, everything on the
              electronics side was research: studying sensors and control approaches, scoring them
              against the rulebook and our requirements, and prototyping on the bench. That research is
              what <Link to="/team/baja-racing/competition-2">Competition 2</Link> turns into hardware.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <StatRow stats={specs} />
        </ScrollReveal>

        <ScrollReveal>
          <div id="suite" className="project-section">
            <h3>Sensor Suite Research</h3>
            <p>
              Alongside the vehicle electronics scope, I lead the team&rsquo;s electronics research
              initiative, researching and prototyping the 2025&ndash;26 sensor suite. Each subsystem below
              went through the same process: research existing approaches, score candidate designs
              against the Baja SAE rulebook and our own requirements, then prototype and test before
              committing to vehicle hardware.
            </p>
            <BajaSensorMap />
            <BajaSubGrid items={comp1} />
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div id="control" className="project-section">
            <h3>Control Algorithms</h3>
            <p>
              I'm developing control algorithms that translate 3D spatial mapping data into automated
              steering and throttle inputs, with a processing delay under 50 ms. That latency budget is
              what keeps an automated input responsive enough to be useful on rough off-road terrain
              rather than lagging behind the vehicle's actual position.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div id="leadership" className="project-section">
            <h3>Leadership</h3>
            <p>
              I lead a team of 10+ members, organizing technical workshops on Altium Designer, circuit
              theory, and PCB design so the broader team can contribute to the electrical scope rather
              than bottlenecking on a single person. I also drive design reviews and handle race-day
              telemetry validation, making sure the electronics are actually trustworthy before the car
              goes on course.
            </p>
            <figure className="project-image-single-fig">
              <img
                src={img('/images/baja-racing/team-photo.jpg')}
                alt="Longhorn Baja Racing team posing with the car after a competition run"
                className="project-image-single"
              />
              <figcaption>The Longhorn Baja Racing team after a competition run.</figcaption>
            </figure>
          </div>
        </ScrollReveal>

      </DetailPage>
  )
}
