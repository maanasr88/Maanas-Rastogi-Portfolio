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
  { value: '500k',  label: 'CAN bit rate (bit/s)' },
  { value: '1',     label: 'Plug standard: 12 V + CAN on a DT13-4P' },
  { value: '12 V',  label: 'Regulated by the PDB, 5 A total' },
  { value: '32',    label: 'Strain gauge bridges' },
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
            reach every board on the car. The power distribution board regulates the battery to 12 V
            and sends it out with the CAN bus on the same sealed connectors; data runs on one CAN trunk
            past every corner. This page covers the system as a whole.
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
            <figcaption>System layout, front of car to the left, drawn for the rev C2 power plan with five strain nodes. Orange: fused 12 V star from the PDB. Blue: CAN trunk. Not to scale.</figcaption>
          </figure>
          <p className="project-subheading-note" style={{ marginTop: 16 }}>
            Status, 31 Dec 2026: every board has a complete KiCad schematic and layout with fabrication
            files and passes its checks with zero errors. None has been built or tested on the car yet.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <StatRow stats={specs} />
      </ScrollReveal>

      <ScrollReveal>
        <div id="architecture" className="project-section">
          <h3>Rules Every Car Board Follows</h3>
          <p>
            <strong>Power</strong> leaves the PDB as a regulated 12 V on fused front and rear outputs.
            <strong> Data</strong> travels on a single CAN bus: one twisted pair runs past every corner,
            and each board taps in with a short stub. Power and CAN share one 4-wire Deutsch cable, so
            every board has exactly one connector.
          </p>
          <ul>
            <li><strong>One connector standard.</strong> 12 V and CAN share one sealed Deutsch DT13-4P: pin 1 +12 V, 2 GND, 3 CANH, 4 CANL. Only the battery input uses a 2-pin DT13-2P.</li>
            <li><strong>CAN only.</strong> Every car board talks over classic CAN; the logger&rsquo;s LoRa radio to the pits is the one wireless exception.</li>
            <li><strong>One microcontroller.</strong> Every board uses the ESP32-C5-WROOM-1-N16R8, so firmware, footprints and spares are shared.</li>
            <li><strong>Shared power and CAN block.</strong> The newest boards copy the same input fuse, reverse-battery FET, 20 V surge clamp, 5 V module, 3.3 V regulator and TCAN1042 transceiver, with USB-C and BOOT/RESET for bench work.</li>
            <li><strong>Classic CAN at 500 kbit/s.</strong> Branches up to 1 m reach across the suspension; SPICE simulation verified signal integrity across a 5 m main line with 1 m branches. CAN FD&rsquo;s fast data phase would limit stubs to a few centimetres.</li>
            <li><strong>Termination at the two ends only.</strong> 120 &Omega; at each end of the trunk; every board has its terminator on a jumper that ships open.</li>
            <li><strong>Every board regulates locally.</strong> Each board makes its own 5 V and 3.3 V from the 12 V feed, so cable drop only costs margin.</li>
            <li><strong>Measured, not guessed.</strong> The PDB&rsquo;s current monitor reports battery voltage and current over CAN.</li>
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="nodes" className="project-section">
          <h3>Nodes on the Bus</h3>
          <DataTable
            columns={['Node', 'Count', 'What it does']}
            rows={[
              { cells: ['Upright corner board, rev C2', '4', 'Wheel speed, brake/tyre temperature and a 6-axis IMU at each corner'], strong: true },
              { cells: ['Strain node, rev B', '4', 'Eight strain gauge bridges each on an ADS131M08: arms and chassis, 32 bridges in all'] },
              { cells: ['Powertrain board, rev B', '1', 'Engine speed, CVT speed and temperature, fuel flow'] },
              { cells: ['Power board (PDB), rev D1', '1', 'Regulated 12 V for the car; reports battery voltage and current'] },
              { cells: ['Logger, rev A', '1', 'A teammate’s design: records all CAN data to microSD, with an IMU, GPS and a 915 MHz LoRa link to the pits'] },
              { cells: ['Dashboard', '1', 'A donated 12 V CAN display; its current still needs measuring'] },
            ]}
          />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="budget" className="project-section">
          <h3>Power Budget</h3>
          <p>
            This budget was worked out for the rev C2 plan, which had five strain nodes and passed battery
            voltage straight through. With rev D1 regulating to 12 V, the loads sit behind a 5 A
            converter instead, and the budget is to be redone once the new boards are measured.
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
              { cells: ['PDB rev D1', 'Battery regulated to 12 V; front and rear outputs carry 12 V and CAN together; its own ESP32-C5 reports over CAN', 'Takes an 18 V pack; one board less to read over I²C'], strong: true },
              { cells: ['New sensing boards', 'Powertrain rev B and strain node rev B share one outline and power/CAN block', 'One proven layout reused'] },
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
              { cells: ['B.10.1', 'Under 60 VDC; every power circuit protected', '18 V battery, 12 V system; a 10 A fuse at the battery plus a fuse on every PDB output'] },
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
            <li>Check pin 1 on a real Deutsch DT13-4P; the manufacturer&rsquo;s two drawings disagree.</li>
            <li>Settle which two boards end the CAN bus and carry the terminators.</li>
            <li>Choose the CVT speed and fuel flow sensors, and get the arm tube sizes for the strain gauges.</li>
            <li>Write firmware for the powertrain board, strain nodes, uprights and PDB, and add their messages to the logger.</li>
            <li>Scope the CAN bus at 500 kbit/s with every node and both terminators fitted.</li>
            <li>Confirm the brake-light supply is separate from the DAQ battery if needed for the 11 V rule.</li>
          </ol>
        </div>
      </ScrollReveal>
    </DetailPage>
  )
}
