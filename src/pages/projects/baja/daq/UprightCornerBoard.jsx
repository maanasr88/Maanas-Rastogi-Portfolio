import { Link } from 'react-router-dom'
import DetailPage from '../../../../components/DetailPage'
import ScrollReveal from '../../../../components/ScrollReveal'
import StatRow from '../../../../components/StatRow'
import DataTable from '../../../../components/DataTable'
import { IconCircuitBoard } from '../../../../components/Icons'
import { Render, RenderPair } from './Render'

const toc = [
  { id: 'overview',  label: 'Overview' },
  { id: 'blocks',    label: 'Circuit Blocks' },
  { id: 'builds',    label: 'SMD vs THT' },
  { id: 'sensors',   label: 'Sensors Off the Board' },
  { id: 'review',    label: 'Peer Review' },
  { id: 'revisions', label: 'Revisions' },
]

const specs = [
  { value: '4',       label: 'One per upright' },
  { value: 'ESP32-C5', label: 'Microcontroller' },
  { value: '6 g',     label: '6-axis IMU range' },
  { value: 'Rev C2',  label: 'Board revision' },
]

export default function UprightCornerBoard() {
  return (
    <DetailPage
      toc={toc}
      backTo="/baja"
      backLabel="All Baja work"
      tag="Longhorn Baja Racing · Competition 2 · Data System"
      status="in-progress"
      title="Upright Corner Board"
      icon={<IconCircuitBoard />}
      software={['KiCad 10', 'ESP32-C5', 'CAN Bus', 'TCAN1042', 'LSM6DSV IMU', 'Hall Sensor', 'MLX90614', 'PCB Design']}
      roles={['Electronics Lead', 'PCB Design']}
    >
      <ScrollReveal>
        <div id="overview" className="project-section">
          <h3>Overview</h3>
          <p>
            Each wheel gets a 4-layer board with an ESP32-C5 module, a 6-axis IMU measuring up to
            6 g, and connectors for two sensors mounted at the wheel: a Hall-effect
            wheel-speed sensor and an MLX90614 infrared thermometer aimed at the brake rotor or tyre. It
            reports over CAN through one DT13-4P header that carries both power and data, as set out in
            the <Link to="/team/baja-racing/data-system-architecture">data system architecture</Link>.
          </p>
          <p>
            The current revision, C2, is 108 &times; 36 mm on 4 layers, survives a full 18 V pack on
            its input and passes every schematic and layout check. Four boards are ready to order with
            the first batch.
          </p>
          <Render file="up_revC2_iso.jpg" caption="Upright rev C2 in 3D, with the Deutsch DT13-4P harness connector on the left end and the ESP32-C5 module on the right." alt="Upright board rev C2 in 3D, long and narrow with a grey Deutsch connector on one end" />
          <Render file="up_smt_labeled.jpg" caption="Upright rev C, SMD build. The Deutsch and Micro-Fit connectors show as bare holes because they have no 3D model." alt="Labeled top view of the surface-mount upright board with callouts for the harness connector, terminator jumper, protection, 5 V module, 3.3 V regulator, IR and Hall plugs, ESP32-C5, CAN transceiver, LEDs, input capacitor, IMU, buttons and USB-C" />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <StatRow stats={specs} />
      </ScrollReveal>

      <ScrollReveal>
        <div id="blocks" className="project-section">
          <h3>Circuit Blocks</h3>
          <ul>
            <li><strong>Input protection:</strong> reverse-battery P-FET with gate zener (SMD) or a 1N5819 series diode (THT), a TVS, and a 10 &micro;F bulk capacitor.</li>
            <li><strong>5 V:</strong> RECOM R-78E5.0-1.0 switching module, 1 A, needs at least 8 V in. It feeds the CAN transceiver directly, ahead of the Schottky that shares 5 V with USB, so the transceiver always sees a full 5 V.</li>
            <li><strong>3.3 V:</strong> TLV75733 LDO (SMD) or LD1117V33 (THT) for the ESP32, IMU and IR sensor. The IR supply passes through 100 &Omega; so a shorted sensor cable can&rsquo;t pull the rail down.</li>
            <li><strong>CAN:</strong> TCAN1042 (SMD) or MCP2562FD in DIP-8 (THT), ESD2CAN24 protection at the connector, and an optional 120 &Omega; terminator on jumper JP1, left open on every upright.</li>
            <li><strong>Hall input:</strong> open-collector, 10 k pull-up to 3.3 V only (so the ESP32 pin is safe), 1 k series and 10 nF filter. JP4 selects 5 V or battery voltage for the sensor.</li>
            <li><strong>IR input:</strong> I&sup2;C at 100 kHz with 100 &Omega; series resistors and a USBLC6 ESD array on the cable side.</li>
            <li><strong>Bench use:</strong> USB-C with ESD protection, BOOT and RESET buttons, power and CAN-activity LEDs.</li>
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="builds" className="project-section">
          <h3>Surface-Mount and Through-Hole Builds</h3>
          <DataTable
            columns={['', 'SMD', 'THT']}
            rows={[
              { cells: ['Size', '102 × 36 mm', '128 × 46 mm'] },
              { cells: ['Layers', '4 (inner GND plane)', '4'] },
              { cells: ['Board house places', 'All small parts', 'IMU, USB-C, ESD parts only'] },
              { cells: ['Team solders', 'ESP32 module, 5 V module, connectors', 'Everything else'] },
              { cells: ['Cost, 5 boards', '≈ $285', '≈ $254'], strong: true },
            ]}
            note="Board-house quotes with assembly, before shipping, Dec 2026. Every part held to a $5 cap."
          />
          <Render file="up_tht_labeled.jpg" caption="Upright rev C, through-hole build, front and back. Values are printed beside every part for hand assembly." alt="Labeled top and bottom views of the through-hole upright board with the same sections in larger through-hole packages" />
          <RenderPair items={[
            { file: 'up_smt_iso.jpg', caption: 'SMD build, 3D view.', alt: '3D render of the surface-mount upright board' },
            { file: 'up_tht_iso.jpg', caption: 'THT build, 3D view.', alt: '3D render of the through-hole upright board' },
          ]} />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="sensors" className="project-section">
          <h3>Why the Sensors Moved Off the Board</h3>
          <p>
            Rev B put the Hall sensor and IR can on the board itself, but the board mounts on the upright
            while the sensors must sit at the wheel. Rev C replaces them with locking Micro-Fit connectors
            (3-pin Hall, 4-pin IR) and recommends a sealed, threaded automotive gear-tooth sensor that
            reads steel bolt heads directly, so no magnets are needed. The pinouts match the powertrain
            board: J3 Hall is 1 = 5 V, 2 = GND, 3 = signal, and J4 infrared is 1 = 3.3 V, 2 = GND,
            3 = SDA, 4 = SCL. Every value was also moved to common
            stock values (100 &Omega;, 1 k, 10 k, 10 nF, 100 nF, 10 &micro;F) so spares are interchangeable.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="review" className="project-section">
          <h3>Peer Review and Board-House Checks</h3>
          <ul>
            <li>A teammate&rsquo;s review caught the CAN transceiver&rsquo;s supply passing through a diode (sagging to about 4.6 V) and an under-rated 0.5 A regulator for Wi-Fi bursts. Both were fixed by moving the transceiver ahead of the diode and changing to a 1 A module.</li>
            <li>In the assembly preview, six parts (FET, regulators, transceiver and others) were drawn rotated against their pads. Each was checked against its pin-1 mark and corrected, and the fab script now writes the corrections automatically.</li>
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="revisions" className="project-section">
          <h3>Revisions</h3>
          <DataTable
            columns={['Rev', 'What changed', 'Why']}
            rows={[
              { cells: ['A (inherited)', 'Altium design: ESP32 dev board, isolated transceiver, older IMU, XT30 power connectors', 'Classic ESP32 can’t join a CAN FD bus; XT30 isn’t sealed'] },
              { cells: ['B', 'New KiCad board: ESP32-C5 module with external antenna, TCAN1042, LSM6DSV IMU, 1 A 5 V module, 4 layers', 'Modern MCU, sealed connector plan, room on 84 × 36 mm'] },
              { cells: ['C', 'One DT13-4P header, sensors moved to Micro-Fit plugs, standard values only, SMD and THT builds', 'Trunk-and-stub harness, sensors live at the wheel, easier spares and hand assembly'] },
              { cells: ['C1', 'Not to be ordered', 'The Deutsch connector doesn’t fit the board'] },
              { cells: ['C2', '108 × 36 mm, connector fit corrected, input rated for a full 18 V pack', 'Current revision, ready to order'], strong: true },
            ]}
          />
        </div>
      </ScrollReveal>
    </DetailPage>
  )
}
