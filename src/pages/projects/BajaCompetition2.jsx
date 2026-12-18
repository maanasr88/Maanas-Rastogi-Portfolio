import { Link } from 'react-router-dom'
import DetailPage from '../../components/DetailPage'
import ScrollReveal from '../../components/ScrollReveal'
import StatRow from '../../components/StatRow'
import BajaSubGrid from '../../components/BajaSubGrid'
import { IconPower } from '../../components/Icons'
import img from '../../img'
import { bajaSubprojects } from '../../data/projects'

const comp2 = bajaSubprojects.filter(s => s.season === 'comp2')

const toc = [
  { id: 'overview',  label: 'Overview' },
  { id: 'power',     label: 'Power Distribution' },
  { id: 'data',      label: 'Data System' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'breakdown', label: 'Breakdown' },
]

const specs = [
  { value: '11',     label: 'CAN nodes on one bus' },
  { value: '10',     label: 'Fused power outputs' },
  { value: '20 AWG', label: 'Power distribution' },
  { value: '~16 W',  label: 'Typical system load' },
]

export default function BajaCompetition2() {
  return (
    <DetailPage
      toc={toc}
      backTo="/baja"
      backLabel="All Baja work"
      tag="Longhorn Baja Racing · Competition 2 · Oct – Mar · Car 144"
      status="in-progress"
      title="Competition 2: A Data System for the Whole Car"
      summary="Now turning research into physical components: a CAN data system, a fused power distribution board and sensor boards at every corner of car 144."
      icon={<IconPower />}
      heroImage={img('/images/baja-racing/car-144/car-144-collage.webp')}
      heroStyle={{ backgroundPosition: 'left center' }}
      software={['KiCad 10', 'Altium Designer', 'CAN Bus', 'Power Distribution', 'Harness Design', 'ESP32', 'PCB Design']}
      roles={['Electronics Lead']}
    >
      <ScrollReveal>
        <div id="overview" className="project-section">
          <h3>Overview</h3>
          <p>
            Now turning research into physical components. The first-year
            car&rsquo;s <Link to="/team/baja-racing">Competition 1 research</Link> studied which sensors
            to fit and how to read them. For car 144, that becomes real hardware: boards laid out in
            KiCad with fabrication files, a harness designed around the suspension, and one power and
            data architecture that every subteam can plug into, so the car gives them real data from
            testing instead of guesses.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <StatRow stats={specs} />
      </ScrollReveal>

      <ScrollReveal>
        <div id="power" className="project-section">
          <h3>Power Distribution</h3>
          <p>
            I designed the car&rsquo;s 20-gauge power distribution system, the wiring backbone that every
            other onboard electronic subsystem draws from. One 12 V battery feed enters
            the <Link to="/team/baja-racing/power-distribution-board">power distribution board</Link>,
            which protects the input once (TVS, reverse-battery FET and a current monitor) and then splits
            it into ten individually fused Deutsch outputs. A short in one corner blows one fuse, and the
            rest of the car keeps running.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="data" className="project-section">
          <h3>Data System</h3>
          <p>
            Power runs as a fused star from the PDB; data runs on one CAN trunk past every corner. At each
            corner the <Link to="/team/baja-racing/wiring-harness">harness</Link> joins the two into a
            single sealed 4-wire cable to an <Link to="/team/baja-racing/upright-corner-board">upright
            corner board</Link> that reads wheel speed, brake temperature and a 6-axis IMU. The
            full design is in the <Link to="/team/baja-racing/data-system-architecture">data system
            architecture</Link>.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="dashboard" className="project-section">
          <h3>Dashboard</h3>
          <p>
            Custom <Link to="/team/baja-racing/steering-wheel-dashboard">dashboard hardware</Link> on the
            steering wheel puts vehicle telemetry directly in front of the driver. It runs from its own
            battery and talks to the car wirelessly, so no cable crosses the steering column.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="breakdown" className="project-section">
          <h3>Breakdown</h3>
          <p>Every board, harness and tool designed for car 144.</p>
          <BajaSubGrid items={comp2} cta="View Project" />
        </div>
      </ScrollReveal>
    </DetailPage>
  )
}
