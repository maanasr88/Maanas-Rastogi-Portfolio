import DetailPage from '../../../components/DetailPage'
import ScrollReveal from '../../../components/ScrollReveal'
import StatRow from '../../../components/StatRow'
import DataTable from '../../../components/DataTable'
import { IconPower } from '../../../components/Icons'
import img from '../../../img'

const dir = '/images/baja-racing/daq-harness'

const toc = [
  { id: 'overview',     label: 'Overview' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'pdb',          label: 'Power Distribution Board' },
  { id: 'pdb-builds',   label: 'PDB: SMD vs THT' },
  { id: 'upright',      label: 'Upright Corner Board' },
  { id: 'harness',      label: 'Harness' },
  { id: 'budget',       label: 'Power Budget' },
  { id: 'process',      label: 'Design Process' },
  { id: 'evolution',    label: 'How It Evolved' },
  { id: 'open',         label: 'Open Items' },
]

const specs = [
  { value: '11',    label: 'CAN nodes on one bus' },
  { value: '10',    label: 'Fused PDB outputs' },
  { value: '4',     label: 'Boards laid out' },
  { value: '0',     label: 'DRC errors' },
  { value: '~16 W', label: 'Typical load at 12 V' },
]

// A labeled render that opens full size in a new tab
function Render({ file, alt, caption, maxHeight }) {
  const src = img(`${dir}/${file}`)
  return (
    <figure className="project-image-single-fig">
      <a href={src} target="_blank" rel="noreferrer">
        <img src={src} alt={alt} className="project-image-single" loading="lazy" decoding="async" style={maxHeight ? { maxHeight } : { maxHeight: 'none' }} />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

export default function DaqHarnessPdb() {
  return (
    <DetailPage
      toc={toc}
      backTo="/baja"
      backLabel="All Baja work"
      tag="Longhorn Baja Racing · Competition 2 · DAQ Electrical System"
      status="in-progress"
      title="DAQ Harness, Power Distribution and Corner Boards"
      icon={<IconPower />}
      software={['KiCad 10', 'Python (pcbnew API)', 'CAN Bus', 'INA226', 'ESP32-C5', 'Deutsch DT', 'Harness Design', 'PCB Design', 'Power Distribution']}
      roles={['Electronics Lead', 'System Architecture & PCB']}
    >
      <ScrollReveal>
        <div id="overview" className="project-section">
          <h3>Overview</h3>
          <p>
            The electrical architecture for the car&rsquo;s data acquisition: how power and data reach
            every board, and the two boards designed for it so far, the <strong>power distribution
            board (PDB)</strong> and the <strong>upright corner board</strong>. Each was laid out in KiCad
            in two versions: a compact surface-mount build that the board house assembles, and a
            through-hole build the team can solder by hand.
          </p>
          <figure className="project-image-single-fig">
            <img
              src={img(`${dir}/system-diagram.svg`)}
              alt="Top view of the car. The battery feeds the PDB near the centre of gravity through a main fuse and master switch. The PDB sends separately fused power to each board. A single CAN trunk runs from the logger to the front corners and back to the rear corners, with a 120 ohm terminator at each end. Each corner has an upright board and a strain node on short stubs. The steering-wheel dashboard is wireless."
              className="project-image-single"
              style={{ maxHeight: 'none', background: '#fff' }}
            />
            <figcaption>System layout, front of car to the left. Orange: fused 12 V star from the PDB. Blue: CAN trunk, 500 kbit/s. Not to scale.</figcaption>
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
            <li><strong>One connector standard.</strong> Every board-to-harness joint is a sealed Deutsch DT. Power is 2-pin (DT13-2P); power plus data is 4-pin (DT13-4P), always pin 1 VBAT, 2 GND, 3 CAN_H, 4 CAN_L.</li>
            <li><strong>Fault isolation.</strong> A crushed cable at one corner trips that corner&rsquo;s MINI blade fuse and drops that board only. The rest of the car keeps logging.</li>
            <li><strong>Classic CAN at 500 kbit/s.</strong> Stubs up to about 1 m reach across the suspension. CAN FD&rsquo;s fast data phase would limit stubs to a few centimetres.</li>
            <li><strong>Termination in the harness.</strong> A 120 &Omega; plug sits at each end of the trunk, so pulling a board never leaves the bus unterminated. Power off, CAN_H to CAN_L reads about 60 &Omega; anywhere.</li>
            <li><strong>Every board regulates locally.</strong> The PDB passes battery voltage straight through; each board makes its own 5 V and 3.3 V.</li>
            <li><strong>Measured, not guessed.</strong> An INA226 on the PDB reports bus voltage, current and power to the logger over I&sup2;C.</li>
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="pdb" className="project-section">
          <h3>Power Distribution Board</h3>
          <p>
            The PDB takes one 12 V battery feed (9 to 14.6 V, covering lithium, LiFePO4 and lead-acid
            packs) and splits it into ten individually fused outputs. Four are assigned (FRONT, REAR,
            LOGGER, DASH) and six are spares, all on DT13-2P connectors, so any spare can feed a future
            board, fan or light without a board revision.
          </p>
          <h4>Signal path, input to outputs</h4>
          <ol>
            <li><strong>Input J1</strong> (DT13-2P). Main fuse and master switch sit in the harness at the battery.</li>
            <li><strong>TVS D1</strong>, bidirectional, 18 V standoff. It sits ahead of reverse-polarity protection, so a one-way TVS would conduct straight through a backwards battery.</li>
            <li><strong>Reverse-battery P-FET Q1</strong> with gate zener D2 and pull-down R1: fully on when wired correctly, off when reversed.</li>
            <li><strong>5 m&Omega; Kelvin shunt + INA226.</strong> A net-tie footprint keeps copper resistance out of the measurement.</li>
            <li><strong>Bulk capacitance</strong>, 2 &times; 220 &micro;F + 2 &times; 10 &micro;F + 100 nF, absorbs hot-plug inrush.</li>
            <li><strong>VBAT pour</strong> feeds ten MINI blade fuses; a green LED per output lights while its fuse is intact.</li>
          </ol>
          <DataTable
            columns={['Quantity', 'Value', 'Basis']}
            rows={[
              { cells: ['Total output current', '10–13 A', 'Input DT contacts (13 A) and FET/shunt heating'], strong: true },
              { cells: ['Current resolution', '0.5 mA', 'INA226 LSB 2.5 µV ÷ 5 mΩ'] },
              { cells: ['Current full scale', '16.4 A', '81.92 mV ÷ 5 mΩ'] },
              { cells: ['Shunt loss at 13 A', '0.85 W', '1 W 2512 (SMD) / 3 W axial (THT)'] },
              { cells: ['Q1 loss at 13 A (THT)', '≈3.4 W', 'IRF4905, ~20 mΩ: needs a clip-on heatsink'] },
              { cells: ['Default fuses', '5 / 5 / 2 / 3 A', 'FRONT / REAR / LOGGER / DASH; spares 5 A'] },
              { cells: ['Board', '176 × 120 mm', '2 layers, 2 oz copper, bottom layer solid GND'] },
            ]}
          />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="pdb-builds" className="project-section">
          <h3>Two Builds of the Same PDB</h3>
          <p>
            Both builds share one schematic, one outline and one connector layout, so the harness plugs
            into either. The through-hole build swaps every power part for a leaded equivalent and keeps
            one surface-mount part, the INA226, which has no through-hole version.
          </p>
          <Render file="pdb_smd_labeled.jpg" caption="Surface-mount build. Red: power path, blue: measurement and data, orange: outputs. Click for full size." alt="Labeled top view of the surface-mount PDB with callouts for the 12 V input, TVS diode, reverse-battery FET, current monitor, bulk capacitors, logger link, VBAT copper, named and spare outputs, and mounting holes" />
          <Render file="pdb_tht_labeled.jpg" caption="Through-hole build. Same outline and connectors; TO-220 FET and 3 W axial shunt on a Kelvin footprint." alt="Labeled top view of the through-hole PDB with the same sections, plus the TO-220 FET, axial shunt and the single surface-mount INA226" />
          <div className="project-image-grid">
            <figure>
              <img src={img(`${dir}/pdb_smd_iso.jpg`)} alt="3D render of the surface-mount PDB showing the eleven Deutsch connectors around the edge" loading="lazy" />
              <figcaption>SMD build, 3D view.</figcaption>
            </figure>
            <figure>
              <img src={img(`${dir}/pdb_tht_iso.jpg`)} alt="3D render of the through-hole PDB with the TO-220 FET and radial capacitors visible" loading="lazy" />
              <figcaption>THT build, 3D view.</figcaption>
            </figure>
          </div>
          <DataTable
            columns={['Block', 'SMD build', 'THT build']}
            rows={[
              { cells: ['Input TVS', 'SMCJ18CA (SMC)', '1.5KE18CA (axial)'] },
              { cells: ['Reverse-battery FET', 'AOD4185 (DPAK)', 'IRF4905 (TO-220) + heatsink'] },
              { cells: ['Gate zener', 'BZT52C12 (SOD-123)', '1N4742A (DO-41)'] },
              { cells: ['Shunt', '5 mΩ 1 W 2512, Kelvin', 'Ohmite 13FR005E, 5 mΩ 3 W axial'] },
              { cells: ['Current monitor', 'INA226 (MSOP-10)', 'INA226 (MSOP-10)'] },
              { cells: ['Checks', 'ERC 0 · DRC 0 · 0 unconnected', 'ERC 0 · DRC 0 · 0 unconnected'], strong: true },
            ]}
          />
          <h4>Connector footprint built from the manufacturer drawing</h4>
          <p>
            KiCad has no footprint for the Deutsch DT13-2P right-angle header, so I drew it by hand from
            the Deutsch drawing (rev B): two 1.9 mm plated holes 5.46 mm apart, #4-20 screw holes, and
            the board edge 9.6 mm from the pin row so the flange overhangs. A first version from the
            application spec put the screw holes on the wrong side; the drawing corrected it, and all
            eleven connectors were moved to suit.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="upright" className="project-section">
          <h3>Upright Corner Board</h3>
          <p>
            Each of the four uprights carries a board with an ESP32-C5 module, a &plusmn;32 g
            accelerometer and gyro, and plugs for a Hall-effect wheel-speed sensor and an MLX90614 IR
            thermometer aimed at the brake rotor or tyre. It reports over CAN through one DT13-4P header.
          </p>
          <ul>
            <li><strong>Input protection:</strong> reverse-battery P-FET (SMD) or 1N5819 (THT), TVS, 10 &micro;F bulk.</li>
            <li><strong>5 V:</strong> RECOM R-78E5.0-1.0 switching module, 1 A, feeding the CAN transceiver directly so it always sees a full 5 V.</li>
            <li><strong>3.3 V:</strong> TLV75733 (SMD) or LD1117V33 (THT) for the ESP32, IMU and IR sensor.</li>
            <li><strong>CAN:</strong> TCAN1042 (SMD) or MCP2562FD DIP-8 (THT), ESD protection, optional 120 &Omega; on a jumper left open.</li>
            <li><strong>Sensors off-board (rev C):</strong> locking Micro-Fit plugs, because the sensors must sit at the wheel, not on the upright.</li>
          </ul>
          <DataTable
            columns={['', 'SMD', 'THT']}
            rows={[
              { cells: ['Size', '102 × 36 mm', '128 × 46 mm'] },
              { cells: ['Layers', '4 (inner GND plane)', '4'] },
              { cells: ['Board house places', 'All small parts', 'IMU, USB-C, ESD parts only'] },
              { cells: ['Cost, 5 boards', '≈ $285', '≈ $254'], strong: true },
            ]}
            note="Board-house quotes with assembly, before shipping, Dec 2026. Every part held to a $5 cap."
          />
          <Render file="up_smt_labeled.jpg" caption="Upright rev C, SMD build. Deutsch and Micro-Fit connectors show as bare holes (no 3D model)." alt="Labeled top view of the surface-mount upright board with callouts for the harness connector, terminator jumper, protection, 5 V module, 3.3 V regulator, IR and Hall plugs, ESP32-C5, CAN transceiver, LEDs, IMU, buttons and USB-C" />
          <Render file="up_tht_labeled.jpg" caption="Upright rev C, through-hole build, front and back. Values are printed beside every part for hand assembly." alt="Labeled top and bottom views of the through-hole upright board with the same sections in larger through-hole packages" />
          <div className="project-image-grid">
            <figure>
              <img src={img(`${dir}/up_smt_iso.jpg`)} alt="3D render of the surface-mount upright board" loading="lazy" />
              <figcaption>SMD build, 3D view.</figcaption>
            </figure>
            <figure>
              <img src={img(`${dir}/up_tht_iso.jpg`)} alt="3D render of the through-hole upright board" loading="lazy" />
              <figcaption>THT build, 3D view.</figcaption>
            </figure>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="harness" className="project-section">
          <h3>Harness</h3>
          <ul>
            <li><strong>Wire:</strong> 20 AWG throughout; size 16 Deutsch contacts only take 16&ndash;20 AWG.</li>
            <li><strong>CAN pair:</strong> twisted at 30&ndash;40 turns/m, no more than 25 mm untwisted at any splice.</li>
            <li><strong>Tees on the frame</strong> near each corner, so only the stub moves with the suspension.</li>
            <li><strong>Routing:</strong> clip to the A-arm every 10&ndash;15 cm, a service loop at the pivot sized for full bump, droop and lock, and a drip loop below every connector.</li>
          </ul>
          <h4>Bring-up checks</h4>
          <ol>
            <li>Power off: CAN_H to CAN_L reads about 60 &Omega; at any connector.</li>
            <li>Each PDB output LED lights with its board unplugged.</li>
            <li>VBAT at the farthest upright stays above 8 V at battery cutoff with every board running.</li>
          </ol>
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
              { cells: ['Total', '15.8 W · 1.3 A at 12 V'], strong: true },
            ]}
            note="A 4-hour endurance race at 16 W needs about 64 Wh before margin. Peak with every radio transmitting is about 37 W."
          />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="process" className="project-section">
          <h3>Design Process</h3>
          <ul>
            <li><strong>Scripted generation.</strong> Schematics and placements are written by Python scripts against KiCad 10&rsquo;s pcbnew API, so one netlist builds both the SMD and THT boards and a part swap regenerates everything consistently.</li>
            <li><strong>Checks on every revision:</strong> ERC, DRC with zones refilled, and schematic-to-board parity from the KiCad CLI. No board ships with an error.</li>
            <li><strong>Hand-routed PDB.</strong> Freerouting couldn&rsquo;t escape the INA226&rsquo;s 0.5 mm pitch cleanly, so the PDB was routed by hand.</li>
            <li><strong>Board-house review:</strong> six parts drawn rotated against their pads in the assembly preview were corrected, and the fab script now writes the fixes automatically.</li>
            <li><strong>Peer review</strong> caught the CAN transceiver&rsquo;s supply sagging through a diode and an under-rated 0.5 A regulator; both fixed.</li>
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="evolution" className="project-section">
          <h3>How It Evolved</h3>
          <DataTable
            columns={['Stage', 'What changed', 'Why']}
            rows={[
              { cells: ['Rev 0.2–0.5', 'Daisy chain: CAN FD at 5 Mbit/s, power passed through every board', 'First plan'] },
              { cells: ['Problem found', 'Stubs limited to centimetres; one failed board cuts everything downstream', 'Fault isolation'] },
              { cells: ['Trunk and stubs', 'Classic CAN at 500 kbit/s, one connector per board, separate fused feed each', '1 m stubs, ~$12 saved per upright'], strong: true },
              { cells: ['Single-battery PDB', 'One 9–14.6 V input, TVS, reverse FET, current monitor, ten 2-pin outputs', 'Battery choice left open'] },
              { cells: ['Two builds', 'SMD and THT version of every board', 'Team can assemble its own if needed'] },
            ]}
          />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="open" className="project-section">
          <h3>Open Items Before Ordering</h3>
          <ol>
            <li>Battery choice; drop the TVS to a 15 V standoff if it&rsquo;s a 12 V lithium pack.</li>
            <li>Measure the logger and spare loads, then set final fuse ratings.</li>
            <li>Print both Deutsch footprints at 1:1 and check them against real DT13-2P and DT13-4P parts.</li>
            <li>Bench test the far upright at battery cutoff: at least 8 V at its connector.</li>
            <li>Scope the CAN bus at 500 kbit/s with all 11 nodes and both terminators fitted.</li>
            <li>Design the powertrain board, reusing the upright&rsquo;s interface blocks.</li>
          </ol>
        </div>
      </ScrollReveal>
    </DetailPage>
  )
}
