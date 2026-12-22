import { Link } from 'react-router-dom'
import DetailPage from '../../../../components/DetailPage'
import ScrollReveal from '../../../../components/ScrollReveal'
import StatRow from '../../../../components/StatRow'
import DataTable from '../../../../components/DataTable'
import { IconRacing } from '../../../../components/Icons'
import { daqImg } from './Render'

const toc = [
  { id: 'overview',     label: 'Overview' },
  { id: 'connectors',   label: 'Connectors & Pinout' },
  { id: 'construction', label: 'Construction' },
  { id: 'routing',      label: 'Routing on Moving Parts' },
  { id: 'termination',  label: 'CAN Termination' },
  { id: 'bringup',      label: 'Bring-Up Checks' },
]

const specs = [
  { value: '20 AWG', label: 'Every conductor' },
  { value: '4-wire', label: 'One cable per board' },
  { value: '5 m',    label: 'CAN main line' },
  { value: '1 m',    label: 'CAN branches' },
  { value: '60 Ω',   label: 'Bus check, power off' },
]

export default function WiringHarness() {
  return (
    <DetailPage
      toc={toc}
      backTo="/baja"
      backLabel="All Baja work"
      tag="Longhorn Baja Racing · Competition 2 · Data System"
      status="in-progress"
      title="Wiring Harness"
      icon={<IconRacing />}
      software={['Harness Design', 'Deutsch DT', 'CAN Bus', 'SPICE', 'Molex Micro-Fit', 'Baja SAE Rules']}
      roles={['Electronics Lead', 'Harness Design']}
    >
      <ScrollReveal>
        <div id="overview" className="project-section">
          <h3>Overview</h3>
          <p>
            The harness carries two things around the car: a fused power feed from
            the <Link to="/team/baja-racing/power-distribution-board">power distribution board</Link> to
            every board, and one CAN trunk that runs past every corner. At each corner, a tee joins a
            board&rsquo;s power feed and its CAN stub into one sealed 4-wire Deutsch cable, so
            every <Link to="/team/baja-racing/upright-corner-board">upright board</Link> has exactly one
            connector.
          </p>
          <figure className="project-image-single-fig">
            <img
              src={daqImg('system-diagram.svg')}
              alt="Top view of the car showing the fused power star from the PDB in orange and the CAN trunk in blue, with tees at each corner joining power and CAN into one cable per board, and a 120 ohm end plug at each end of the trunk."
              className="project-image-single"
              style={{ maxHeight: 'none', background: '#fff' }}
            />
            <figcaption>Harness layout. Orange: fused 12 V feeds. Blue: CAN trunk with stubs to each board. Not to scale.</figcaption>
          </figure>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <StatRow stats={specs} />
      </ScrollReveal>

      <ScrollReveal>
        <div id="connectors" className="project-section">
          <h3>Connectors and Pinout</h3>
          <DataTable
            columns={['Joint', 'Connector', 'Pins']}
            rows={[
              { cells: ['Battery to PDB', 'Deutsch DT13-2P', '1 VBAT · 2 GND'] },
              { cells: ['PDB outputs', 'Deutsch DT13-2P ×10', '1 VBAT · 2 GND'] },
              { cells: ['Corner tee to board', 'Deutsch DT13-4P', '1 VBAT · 2 GND · 3 CAN_H · 4 CAN_L'], strong: true },
              { cells: ['Trunk ends', 'Sealed DT plug with 120 Ω', 'CAN_H to CAN_L'] },
              { cells: ['Sensors at the wheel', 'Molex Micro-Fit, locking', '3-pin Hall · 4-pin IR'] },
              { cells: ['PDB to logger', 'Molex Micro-Fit 1×5', '+3V3 · GND · ALERT · SDA · SCL'] },
            ]}
            note="The live side always carries the socket plug (DT06), so an unplugged live end is shrouded."
          />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="construction" className="project-section">
          <h3>Construction</h3>
          <ul>
            <li><strong>Wire:</strong> 20 AWG for every conductor. Size 16 Deutsch contacts only take 16&ndash;20 AWG, so typical 22&ndash;24 AWG CAN cable won&rsquo;t crimp reliably.</li>
            <li><strong>CAN pair:</strong> twisted at about 30&ndash;40 turns per metre, with no more than 25 mm untwisted at any splice.</li>
            <li><strong>Tees:</strong> on the frame near each corner, so only the stub moves with the suspension. Solder-sleeve or crimp splices under adhesive-lined heat-shrink, clamped both sides; or a small DT tee so a damaged stub unplugs and swaps.</li>
            <li><strong>Fuses:</strong> one per board, in the PDB. Each board&rsquo;s feed is a separate wire, so one short never takes down a neighbour.</li>
            <li><strong>Battery lead:</strong> main fuse and DAQ master switch at the battery, ahead of the PDB cable.</li>
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="routing" className="project-section">
          <h3>Routing on Moving Parts</h3>
          <ul>
            <li>Clip upright cables to the A-arm every 10&ndash;15 cm, with a P-clip within 5 cm of every connector.</li>
            <li>Leave a loop at the chassis pivot sized for full bump, droop and steering lock, and keep the DT joint on the chassis side so the connector doesn&rsquo;t take the flex.</li>
            <li>Cycle each corner by hand through its full travel before running.</li>
            <li>Abrasion sleeve over every run, and a drip loop below each connector so water runs away from the seal.</li>
            <li>Keep sensor I&sup2;C cables at 0.5 m or less, twisting SDA with GND and SCL with 3.3 V.</li>
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="termination" className="project-section">
          <h3>CAN Termination Lives in the Harness</h3>
          <p>
            A 120 &Omega; resistor sits at each end of the trunk, in a sealed DT plug. No sensor board has
            a fitted terminator, so pulling a board never leaves the bus unterminated. Classic CAN at
            500 kbit/s allows stubs of about 1 m, enough to reach from the frame to an upright across the
            suspension. I used SPICE to verify signal integrity across a 5 m main line with 1 m
            branches before committing to the layout. If the logger ends up at one end of the trunk instead of mid-bus, its on-board
            120 &Omega; replaces that end plug.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="bringup" className="project-section">
          <h3>Bring-Up Checks</h3>
          <ol>
            <li>Power off: CAN_H to CAN_L reads about 60 &Omega; at any connector.</li>
            <li>Each output LED on the PDB lights with its board unplugged.</li>
            <li>VBAT at the farthest upright stays above 8 V with the battery at its cutoff and every board running.</li>
            <li>Scope the bus at 500 kbit/s with all 11 nodes and both terminators fitted.</li>
          </ol>
        </div>
      </ScrollReveal>
    </DetailPage>
  )
}
