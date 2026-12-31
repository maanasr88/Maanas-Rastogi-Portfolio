import { Link } from 'react-router-dom'
import DetailPage from '../../components/DetailPage'
import ScrollReveal from '../../components/ScrollReveal'
import StatRow from '../../components/StatRow'
import BajaSubGrid from '../../components/BajaSubGrid'
import DataTable from '../../components/DataTable'
import { RenderPair } from './baja/daq/Render'
import { IconPower } from '../../components/Icons'
import img from '../../img'
import { bajaSubprojects } from '../../data/projects'

const comp2 = bajaSubprojects.filter(s => s.season === 'comp2')

const toc = [
  { id: 'overview',  label: 'Overview' },
  { id: 'power',     label: 'Power Distribution' },
  { id: 'data',      label: 'Data System' },
  { id: 'sensing',   label: 'New Sensing Boards' },
  { id: 'status',    label: 'Where Every Board Stands' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'breakdown', label: 'Breakdown' },
]

const specs = [
  { value: '11',    label: 'Boards to build for the car' },
  { value: '0',     label: 'Schematic and layout errors' },
  { value: '32',    label: 'Strain gauge bridges' },
  { value: '500k',  label: 'CAN bit rate (bit/s)' },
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
      summary="Now turning research into physical components: a CAN data system, a regulated power board, sensor boards at every corner, a powertrain board and strain nodes for car 144."
      icon={<IconPower />}
      heroImage={img('/images/baja-racing/car-144/car-144-collage.webp')}
      heroStyle={{ backgroundPosition: 'left center' }}
      software={['KiCad 10', 'Altium Designer', 'CAN Bus', 'Power Distribution', 'Harness Design', 'ESP32-C5', 'Strain Gauges', 'PCB Design']}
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
            other onboard electronic subsystem draws from. The 18 V battery (9 to 21 V) feeds
            the <Link to="/team/baja-racing/power-distribution-board">power distribution board</Link>,
            rev D1, which protects the input (reverse-battery MOSFET and surge clamp), regulates it to
            12 V at up to 5 A and sends it out on fused front and rear outputs that carry CAN too. Its
            own ESP32-C5 reports battery voltage and current over CAN, and the 12 V keeps flowing even
            with no firmware loaded.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="data" className="project-section">
          <h3>Data System</h3>
          <p>
            Every car board follows the same rules: classic CAN at 500 kbit/s on one trunk with stubs of
            about 1 m or less, 120 &Omega; at the two ends of the bus only, an ESP32-C5 as the
            controller, and 12 V plus CAN on one sealed Deutsch DT13-4P (1 = +12 V, 2 = GND, 3 = CANH,
            4 = CANL). The <Link to="/team/baja-racing/wiring-harness">harness</Link> carries both to
            each board, including an <Link to="/team/baja-racing/upright-corner-board">upright
            corner board</Link> at every wheel that reads wheel speed, brake temperature and a 6-axis
            IMU. The full design is in the <Link to="/team/baja-racing/data-system-architecture">data
            system architecture</Link>.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="sensing" className="project-section">
          <h3>New Sensing Boards</h3>
          <p>
            Two boards added at the end of December extend the data system past the wheels. They share
            one 100 &times; 80 mm, 4-layer outline and the same power and CAN circuit: a resettable input
            fuse, reverse-battery transistor, 20 V surge clamp, 5 V module, 3.3 V regulator, TCAN1042
            transceiver and USB-C for programming.
          </p>
          <ul>
            <li>
              The <Link to="/team/baja-racing/powertrain-board">powertrain board</Link> (rev B, my
              redesign of the team&rsquo;s rev A) reads engine speed from a clamp-on spark plug pickup,
              CVT speed, CVT temperature and fuel flow.
            </li>
            <li>
              The <Link to="/team/baja-racing/strain-node">strain node</Link> (rev B) reads eight full
              strain gauge bridges on a simultaneous-sampling 24-bit ADC. Four boards give 32 bridges
              across the control arms, trailing arms and chassis, with a calculated noise floor of
              0.26 &micro;&epsilon; and a built-in self-test on every channel.
            </li>
          </ul>
          <RenderPair items={[
            { file: 'powertrain_revB_top.jpg', caption: 'Powertrain rev B: engine, CVT and fuel sensing.', alt: 'Powertrain rev B, top side, with a Deutsch connector at left and sensor plugs along the bottom and right edges' },
            { file: 'strain_revB_top.jpg', caption: 'Strain node rev B: eight bridges per board.', alt: 'Strain node rev B, top side, with a Deutsch connector at left and eight groups of gauge wire holes along the top and bottom edges' },
          ]} />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="status" className="project-section">
          <h3>Where Every Board Stands</h3>
          <DataTable
            columns={['Board', 'Rev', 'Qty', 'Size', 'Design', 'Next step']}
            rows={[
              { cells: [<Link key="pt" to="/team/baja-racing/powertrain-board">Powertrain</Link>, 'B', '1', '100 × 80 mm, 4 layers', 'Finished, 0 errors', 'Choose sensors, quote, firmware'] },
              { cells: [<Link key="sn" to="/team/baja-racing/strain-node">Strain node</Link>, 'B', '4', '100 × 80 mm, 4 layers', 'Finished, 0 errors', 'Tube sizes, quote, firmware'] },
              { cells: [<Link key="up" to="/team/baja-racing/upright-corner-board">Upright</Link>, 'C2', '4', '108 × 36 mm, 4 layers', 'Finished, 0 errors', 'Order, firmware'] },
              { cells: [<Link key="pdb" to="/team/baja-racing/power-distribution-board">Power board (PDB)</Link>, 'D1', '1', '100 × 100 mm, 2 layers', 'Finished, 0 errors', 'Order, firmware'] },
              { cells: ['Logger (teammate’s design)', 'A', '1', '116 × 88 mm, 4 layers', 'Finished, reviewed', 'Order'] },
              { cells: [<Link key="nfc" to="/team/baja-racing/nfc-tracker">Garage tracker</Link>, 'D', '1', '120 × 172 mm, 2 layers', 'Finished, not on the car', 'Order'] },
            ]}
            note="Status on 31 December 2026. Nothing has been built yet: the next steps are confirming pin 1 on a real Deutsch connector, placing the orders and writing firmware for every board."
          />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="dashboard" className="project-section">
          <h3>Dashboard</h3>
          <p>
            Custom <Link to="/team/baja-racing/steering-wheel-dashboard">dashboard hardware</Link> on the
            steering wheel puts vehicle telemetry directly in front of the driver. It runs from its own
            battery and talks to the car wirelessly, so no cable crosses the steering column. The car
            also carries a donated 12 V CAN display, whose current draw still needs measuring before it
            goes into the power budget.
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
