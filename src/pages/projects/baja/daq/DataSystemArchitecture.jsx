import { Link } from 'react-router-dom'
import DetailPage from '../../../../components/DetailPage'
import ScrollReveal from '../../../../components/ScrollReveal'
import StatRow from '../../../../components/StatRow'
import DataTable from '../../../../components/DataTable'
import { IconCircuitBoard } from '../../../../components/Icons'
import { daqImg, DAQ_PAGES } from './Render'

const toc = [
  { id: 'overview',     label: 'Overview' },
  { id: 'architecture', label: 'Power & Data' },
  { id: 'nodes',        label: 'Nodes on the Bus' },
  { id: 'budget',       label: 'Power Budget' },
  { id: 'process',      label: 'Design Process' },
  { id: 'evolution',    label: 'How It Evolved' },
  { id: 'rules',        label: 'Rulebook Checks' },
  { id: 'open',         label: 'Open Items' },
]

const specs = [
  { value: '11',    label: 'CAN nodes on one bus' },
  { value: '500k',  label: 'CAN bit rate (bit/s)' },
  { value: '10',    label: 'Fused power outputs' },
  { value: '~16 W', label: 'Typical load at 12 V' },
]

export default function DataSystemArchitecture() {
  return (
    <DetailPage
      toc={toc}
      backTo="/baja"
      backLabel="All Baja work"
      tag="Longhorn Baja Racing · Competition 2 · Data System"
      status="in-progress"
      title="Data System Architecture"
      icon={<IconCircuitBoard />}
      software={['CAN Bus', 'SPICE', 'System Architecture', 'Power Distribution', 'KiCad 10', 'Python (pcbnew API)', 'Baja SAE Rules']}
      roles={['Electronics Lead', 'System Architecture']}
    >
      <ScrollReveal>
        <div id="overview" className="project-section">
          <h3>Overview</h3>
          <p>
            The electrical architecture for the next car&rsquo;s data acquisition: how power and data
            reach every board on the car. Power leaves a central power distribution board as a fused
            star; data runs on one CAN trunk past every corner. This page covers the system as a whole.
            Each board and the harness has its own page:
          </p>
          <ul>
            {DAQ_PAGES.slice(1).map(p => <li key={p.to}><Link to={p.to}>{p.title}</Link></li>)}
          </ul>
          <figure className="project-image-single-fig">
            <img
              src={daqImg('system-diagram.svg')}
              alt="Top view of the car. The battery feeds the PDB near the centre of gravity through a main fuse and master switch. The PDB sends separately fused power to each board. A single CAN trunk runs from the logger to the front corners and back to the rear corners, with a 120 ohm terminator at each end. Each corner has an upright board and a strain node on short stubs. The steering-wheel dashboard is wireless."
              className="project-image-single"
              style={{ maxHeight: 'none', background: '#fff' }}
            />
            <figcaption>System layout, front of car to the left. Orange: fused 12 V star from the PDB. Blue: CAN trunk. Not to scale.</figcaption>
          </figure>
          <p className="project-subheading-note" style={{ marginTop: 16 }}>
            Status, Dec 2026: every board has a complete KiCad schematic and layout with fabrication
            files. None has been built or tested on the car yet.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <StatRow stats={specs} />
      </ScrollReveal>

      <ScrollReveal>
        <div id="architecture" className="project-section">
          <h3>Power Runs as a Fused Star, Data Runs as One Trunk</h3>
          <p>
            The system separates two jobs that early drafts had combined. <strong>Power</strong> leaves
            the PDB on its own fuse for every board, so a short in one corner blows one fuse and nothing
            else goes dark. <strong>Data</strong> travels on a single CAN bus: one twisted pair runs past
            every corner, and each board taps in with a short stub. At each corner a tee in the harness
            joins the two into one 4-wire Deutsch cable, so every board has exactly one connector.
          </p>
          <ul>
            <li><strong>One connector standard.</strong> Every board-to-harness joint is a sealed Deutsch DT: 2-pin for power, 4-pin for power plus data, always pin 1 VBAT, 2 GND, 3 CAN_H, 4 CAN_L.</li>
            <li><strong>Fault isolation.</strong> A crushed cable at one corner trips that corner&rsquo;s fuse and drops that board only. The rest of the car keeps logging.</li>
            <li><strong>Classic CAN at 500 kbit/s.</strong> Branches up to 1 m reach across the suspension; SPICE simulation verified signal integrity across a 5 m main line with 1 m branches. CAN FD&rsquo;s fast data phase would limit stubs to a few centimetres.</li>
            <li><strong>Termination in the harness.</strong> A 120 &Omega; plug at each end of the trunk, so pulling a board never leaves the bus unterminated.</li>
            <li><strong>Every board regulates locally.</strong> The PDB passes battery voltage straight through; each board makes its own 5 V and 3.3 V, so cable drop only costs margin.</li>
            <li><strong>Measured, not guessed.</strong> The PDB&rsquo;s current monitor reports bus voltage, current and power to the logger.</li>
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="nodes" className="project-section">
          <h3>Nodes on the Bus</h3>
          <DataTable
            columns={['Node', 'Count', 'What it does']}
            rows={[
              { cells: ['Upright corner board', '4', 'Wheel speed, brake/tyre temperature and a 6-axis IMU at each corner'], strong: true },
              { cells: ['Strain node', '5', 'One per corner plus one on the chassis near the CG: bridge ADCs on an ESP32-S3, about 1.6 W each'] },
              { cells: ['Logger', '1', 'Central IMU and SD card (2–2.5 GB per 4-hour race); reads the PDB current monitor over I²C'] },
              { cells: ['Powertrain board', '1', 'Planned for the engine bay; will reuse the upright’s interface blocks'] },
              { cells: ['Steering-wheel dashboard', '—', 'Off the bus: own LiPo and a wireless link, so no cable crosses the steering column'] },
            ]}
          />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="budget" className="project-section">
          <h3>Power Budget</h3>
          <p>
            Each board draws roughly constant power because it regulates its own rails, so current rises
            as the battery discharges and fuses are sized at cutoff voltage, not nominal.
          </p>
          <DataTable
            columns={['Load', 'Typical power']}
            rows={[
              { cells: ['5 strain nodes', '8.0 W'] },
              { cells: ['Logger + IMU', '3.0 W'] },
              { cells: ['4 uprights', '2.4 W'] },
              { cells: ['Powertrain (placeholder)', '2.4 W'] },
              { cells: ['Total', '15.8 W · 1.3 A at 12 V · 1.8 A at 9 V cutoff'], strong: true },
            ]}
            note="A 4-hour endurance race at 16 W needs about 64 Wh before margin. Peak with every radio transmitting, which only happens in the pits, is about 37 W."
          />
          <ul>
            <li><strong>PDB headroom:</strong> 1.3 A typical against a 10–13 A board limit, so the spare outputs have room for fans or lights.</li>
            <li><strong>Upright margin:</strong> the uprights&rsquo; 5 V module needs 8 V in; a long front cable at cutoff can leave about 8.5 V, so every power wire stays 20 AWG.</li>
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="process" className="project-section">
          <h3>Design Process</h3>
          <ul>
            <li><strong>Scripted generation.</strong> Schematics and placements are written by Python scripts against KiCad 10&rsquo;s pcbnew API, so one netlist builds both the surface-mount and through-hole boards, and a part swap regenerates everything consistently.</li>
            <li><strong>Checks on every revision:</strong> ERC, DRC with zones refilled, and schematic-to-board parity from the KiCad CLI. No board ships with an error.</li>
            <li><strong>Two builds of every board:</strong> a compact surface-mount version the board house assembles, and a through-hole version the team can solder by hand.</li>
            <li><strong>Cost and sourcing rules:</strong> a $5 cap on any board-house part, with expensive and through-hole parts bought separately.</li>
            <li><strong>Renders and labeled overlays</strong> are generated from the board files, so they stay in step with the layout.</li>
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="evolution" className="project-section">
          <h3>How It Evolved</h3>
          <DataTable
            columns={['Stage', 'What changed', 'Why']}
            rows={[
              { cells: ['Rev 0.2–0.5', 'Daisy chain: CAN FD at 5 Mbit/s, power passed through every board, two M12 packs', 'First plan'] },
              { cells: ['Problem found', 'Stubs limited to centimetres; one failed board cuts power to everything downstream', 'Fault isolation'] },
              { cells: ['Trunk and stubs', 'Classic CAN at 500 kbit/s, one connector per board, separate fused feed each', '1 m stubs, ~$12 saved per upright'], strong: true },
              { cells: ['Single-battery PDB', 'One 9–21 V input, ten 2-pin outputs; CAN joins power in the harness tees', 'Battery choice left open'] },
              { cells: ['Two builds', 'SMD and THT version of every board', 'Team can assemble its own if needed'] },
            ]}
          />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="rules" className="project-section">
          <h3>Rulebook Checks</h3>
          <DataTable
            columns={['Rule', 'Requirement (paraphrased)', 'How the design meets it']}
            rows={[
              { cells: ['B.10 intro', 'Brake light, reverse light and alarm work regardless of the kill switch', 'They stay on their own loop, never through the DAQ master switch'] },
              { cells: ['B.10.1', 'Under 60 VDC; every power circuit protected', '12 V system; main fuse at the battery plus a fuse on every PDB output'] },
              { cells: ['B.10.1.1.3', 'Safety appliances get at least 11 V for the whole endurance event', 'If the DAQ battery can fall below 11 V, the brake loop gets its own battery'] },
              { cells: ['B.10.1.1.4–5', 'Lithium packs OEM-built in a rigid case, charged off the car', 'No team-built packs; the PDB has no charging path'] },
              { cells: ['B.10.2', 'Clean routing, no bare wire under screws, connectors keyed', 'Sealed, keyed Deutsch and Micro-Fit connectors; no screw terminals'] },
            ]}
            note="From the Baja SAE 2025 Rules, Rev C, Article B.10. To be confirmed against the 2026 edition."
          />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="open" className="project-section">
          <h3>Open Items Before Ordering</h3>
          <ol>
            <li>Battery choice; the PDB takes 9–21 V, so any common 12 V chemistry works.</li>
            <li>Measure the logger and spare loads, then set final fuse ratings.</li>
            <li>Bench test the far upright at battery cutoff: at least 8 V at its connector.</li>
            <li>Scope the CAN bus at 500 kbit/s with all 11 nodes and both terminators fitted.</li>
            <li>Design the powertrain board, reusing the upright&rsquo;s interface blocks.</li>
            <li>Confirm the brake-light supply is separate from the DAQ battery if needed for the 11 V rule.</li>
          </ol>
        </div>
      </ScrollReveal>
    </DetailPage>
  )
}
