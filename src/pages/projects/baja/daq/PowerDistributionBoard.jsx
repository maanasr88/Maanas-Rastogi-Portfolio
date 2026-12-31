import { Link } from 'react-router-dom'
import DetailPage from '../../../../components/DetailPage'
import ScrollReveal from '../../../../components/ScrollReveal'
import StatRow from '../../../../components/StatRow'
import DataTable from '../../../../components/DataTable'
import { IconPower } from '../../../../components/Icons'
import { Render, RenderPair } from './Render'

const toc = [
  { id: 'overview', label: 'Overview' },
  { id: 'revd1',    label: 'Rev D1 Design' },
  { id: 'c2',       label: 'Rev C2: Fuse Star' },
  { id: 'numbers',  label: 'Rev C2 Numbers' },
  { id: 'builds',   label: 'Rev C2 SMD vs THT' },
  { id: 'footprint', label: 'Connector Footprint' },
  { id: 'open',     label: 'Open Items' },
]

const specs = [
  { value: '9–21 V',  label: 'Battery input (18 V pack)' },
  { value: '12 V',    label: 'Regulated output, 5 A total' },
  { value: '3 A',     label: 'Fuse per output' },
  { value: '100 × 100', label: 'mm, 2 layers' },
]

export default function PowerDistributionBoard() {
  return (
    <DetailPage
      toc={toc}
      backTo="/baja"
      backLabel="All Baja work"
      tag="Longhorn Baja Racing · Competition 2 · Data System"
      status="in-progress"
      title="Power Distribution Board"
      icon={<IconPower />}
      software={['KiCad 10', 'ESP32-C5', 'CAN Bus', 'INA226', 'DC-DC Conversion', 'Reverse-Battery Protection', 'Deutsch DT', 'PCB Design']}
      roles={['Electronics Lead', 'PCB Design']}
    >
      <ScrollReveal>
        <div id="overview" className="project-section">
          <h3>Overview</h3>
          <p>
            The PDB powers every board in the car&rsquo;s data system. The current design, rev D1, turns
            the 18 V battery (anything from 9 to 21 V) into a regulated 12 V for the car, and its own
            ESP32-C5 reports battery voltage and current over CAN. It is the power half of
            the <Link to="/team/baja-racing/data-system-architecture">data system architecture</Link>.
          </p>
          <p>
            Rev D1 replaces rev C2, a ten-output fuse star that passed battery voltage straight through.
            Both are documented below. Rev D1 passes every schematic and layout check and is ready to
            order; it has not been built or tested yet.
          </p>
          <Render file="pdb_revD1_iso.jpg" caption="PDB rev D1 in 3D: battery input and USB-C at left, the 12 V converter module in the middle, and the front and rear outputs. Connectors are drawn as simple blocks." alt="Power board rev D1 in 3D, square, with the converter module, fuse holders and grey Deutsch connector bodies" />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <StatRow stats={specs} />
      </ScrollReveal>

      <ScrollReveal>
        <div id="revd1" className="project-section">
          <h3>Rev D1: Regulated 12 V With Its Own CAN Node</h3>
          <ul>
            <li><strong>Battery in:</strong> a 2-pin Deutsch DT13-2P. A 10 A fuse goes in the battery wire, close to the battery.</li>
            <li><strong>Protection:</strong> MOSFET reverse-battery protection and surge protection on the input, sized to survive a full 18 V pack.</li>
            <li><strong>12 V conversion:</strong> a MEAN WELL RSDW60F-12 DC-DC module delivers 5 A in total, derated above 50 &deg;C air.</li>
            <li><strong>Outputs:</strong> front and rear outputs on DT13-4P plugs carrying 12 V and CAN together, each behind a 3 A fuse, using the car-wide pinout 1 = +12 V, 2 = GND, 3 = CANH, 4 = CANL.</li>
            <li><strong>Monitoring:</strong> an INA226 current sensor on a 10 m&Omega; shunt, read by the board&rsquo;s ESP32-C5 and sent over CAN.</li>
            <li><strong>Fails safe:</strong> the board delivers 12 V even without firmware; the microcontroller only reports.</li>
          </ul>
          <DataTable
            columns={['', 'Rev C2', 'Rev D1']}
            rows={[
              { cells: ['Output voltage', 'Battery voltage, passed through', 'Regulated 12 V'] },
              { cells: ['Outputs', 'Ten DT13-2P, blade fuse each', 'Front and rear DT13-4P (12 V + CAN), 3 A fuse each'] },
              { cells: ['Monitoring', 'INA226, read by the logger over I²C', 'INA226 on its own ESP32-C5, reported over CAN'] },
              { cells: ['Board', '176 × 120 mm, 2 layers', '100 × 100 mm, 2 layers'], strong: true },
            ]}
          />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="c2" className="project-section">
          <h3>Rev C2: Protect the Input Once, Then Fuse Every Output</h3>
          <p>
            The earlier design took one battery feed and split it into ten individually fused outputs.
            Four were assigned (FRONT, REAR, LOGGER, DASH) and six were spares, every one on a Deutsch
            DT13-2P.
          </p>
          <Render file="pdb_smd_labeled.jpg" caption="Rev C2, surface-mount build. Red: power path, blue: measurement and data, orange: outputs, grey: mechanical. Click for full size." alt="Labeled top view of the surface-mount rev C2 PDB with callouts for the 12 V input, TVS diode, reverse-battery FET, current monitor, bulk capacitors, logger link, VBAT copper, named and spare outputs, and mounting holes" />
          <ol>
            <li><strong>Input J1</strong> (DT13-2P). The main fuse and master switch sit in the harness at the battery, so the cable to the PDB is protected too.</li>
            <li><strong>Surge protection D1</strong>, a bidirectional TVS. It sits ahead of the reverse-polarity stage, so it must be bidirectional: a one-way TVS would conduct straight through a backwards battery.</li>
            <li><strong>Reverse-battery P-FET Q1</strong> with zener D2 and pull-down R1. Wired correctly, the body diode conducts first, the gate drops about 12 V below the source and the FET turns fully on. Wired backwards, it stays off. D2 keeps the gate inside its &plusmn;20 V rating.</li>
            <li><strong>5 m&Omega; Kelvin shunt R2 and INA226 U1.</strong> Separate sense traces from the shunt&rsquo;s inner pads (a net-tie footprint) keep copper resistance out of the measurement.</li>
            <li><strong>Bulk capacitance</strong>, 2 &times; 220 &micro;F + 2 &times; 10 &micro;F + 100 nF, absorbs inrush when a board is hot-plugged.</li>
            <li><strong>VBAT pour</strong> on the top layer feeds ten MINI blade fuses. Each output has a green LED that lights while its fuse is intact, so a blown fuse is visible at a glance.</li>
          </ol>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="numbers" className="project-section">
          <h3>Rev C2 Key Numbers</h3>
          <DataTable
            columns={['Quantity', 'Value', 'Basis']}
            rows={[
              { cells: ['Total output current', '10–13 A', 'Input DT contacts (13 A) and FET/shunt heating'], strong: true },
              { cells: ['Current resolution', '0.5 mA', 'INA226 LSB 2.5 µV ÷ 5 mΩ'] },
              { cells: ['Current full scale', '16.4 A', '81.92 mV ÷ 5 mΩ, above the 13 A board limit'] },
              { cells: ['Bus-voltage resolution', '1.25 mV', 'INA226 bus LSB'] },
              { cells: ['Shunt loss at 13 A', '0.85 W', '1 W 2512 (SMD) / 3 W axial (THT)'] },
              { cells: ['Q1 loss at 13 A (THT)', '≈3.4 W', 'IRF4905, ~20 mΩ: needs a clip-on heatsink'] },
              { cells: ['LED current per output', '≈3 mA', '12 V across 3.3 kΩ and a green LED'] },
              { cells: ['Board', '176 × 120 mm', '2 layers, 2 oz copper, bottom layer solid GND'] },
            ]}
          />
          <DataTable
            columns={['Output', 'Default fuse']}
            rows={[
              { cells: ['OUT1 FRONT', '5 A'] },
              { cells: ['OUT2 REAR', '5 A'] },
              { cells: ['OUT3 LOGGER', '2 A'] },
              { cells: ['OUT4 DASH', '3 A'] },
              { cells: ['OUT5–10 spare', '5 A each'] },
            ]}
            note="Ratings are printed on the silkscreen and change by swapping the blade. Placeholders sized to protect 20 AWG wire until the loads are measured."
          />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="builds" className="project-section">
          <h3>Rev C2 Surface-Mount and Through-Hole Builds</h3>
          <p>
            Both builds share one schematic, one outline and one connector layout, so the harness plugs
            into either. The through-hole build swaps every power part for a leaded equivalent and keeps
            one surface-mount part, the INA226, which has no through-hole version.
          </p>
          <Render file="pdb_tht_labeled.jpg" caption="Through-hole build. Same outline and connectors; TO-220 FET and 3 W axial shunt on a Kelvin footprint." alt="Labeled top view of the through-hole PDB with the same sections, plus the TO-220 FET, axial shunt and the single surface-mount INA226" />
          <RenderPair items={[
            { file: 'pdb_smd_iso.jpg', caption: 'SMD build, 3D view.', alt: '3D render of the surface-mount PDB showing the eleven Deutsch connectors around the edge' },
            { file: 'pdb_tht_iso.jpg', caption: 'THT build, 3D view.', alt: '3D render of the through-hole PDB with the TO-220 FET and radial capacitors visible' },
          ]} />
          <DataTable
            columns={['Block', 'SMD build', 'THT build', 'Why it differs']}
            rows={[
              { cells: ['Reverse-battery FET', 'AOD4185 (DPAK)', 'IRF4905 (TO-220) + heatsink', 'TO-220 takes a clip-on heatsink, needed at 10 A+'] },
              { cells: ['Gate zener', 'BZT52C12 (SOD-123)', '1N4742A (DO-41)', 'Both 12 V'] },
              { cells: ['Shunt', '5 mΩ 1 W 2512, Kelvin', 'Ohmite 13FR005E, 5 mΩ 3 W axial', 'Axial needs a custom Kelvin footprint'] },
              { cells: ['Current monitor', 'INA226 (MSOP-10)', 'INA226 (MSOP-10)', 'No leaded version exists'] },
              { cells: ['Checks', 'ERC 0 · DRC 0 · 0 unconnected', 'ERC 0 · DRC 0 · 0 unconnected', 'Both pass schematic-to-board parity'], strong: true },
            ]}
          />
          <p>
            Freerouting couldn&rsquo;t escape the INA226&rsquo;s 0.5 mm pitch under the clearance rules, so
            the PDB was hand-routed. The logger connector&rsquo;s pin order (ALERT, SDA, SCL) was chosen so
            the I&sup2;C traces don&rsquo;t cross.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="footprint" className="project-section">
          <h3>Connector Footprint From the Manufacturer Drawing</h3>
          <p>
            KiCad has no footprint for the Deutsch DT13-2P right-angle header, so I drew it by hand: two
            1.9 mm plated holes 5.46 mm apart, one #4-20 screw hole 6.10 mm toward the mating face and two
            more 18.31 mm apart behind the pins, with the board edge 9.6 mm from the pin row so the flange
            overhangs. A first version from the application spec put the screw holes on the wrong side;
            the Deutsch drawing (rev B) corrected it, and all eleven connectors and the parts beside the
            input were moved to suit. A simple 3D body built from the drawing makes the renders show true
            connector size.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="open" className="project-section">
          <h3>Open Items</h3>
          <ol>
            <li>Order rev D1 with the first batch of boards.</li>
            <li>Check pin 1 on a real Deutsch connector against the footprint; the manufacturer&rsquo;s two drawings disagree.</li>
            <li>Write the firmware that reads the INA226 and reports battery voltage and current over CAN.</li>
          </ol>
        </div>
      </ScrollReveal>
    </DetailPage>
  )
}
