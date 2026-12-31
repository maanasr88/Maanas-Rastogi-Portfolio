import { Link } from 'react-router-dom'
import DetailPage from '../../../../components/DetailPage'
import ScrollReveal from '../../../../components/ScrollReveal'
import StatRow from '../../../../components/StatRow'
import DataTable from '../../../../components/DataTable'
import { IconCircuitBoard } from '../../../../components/Icons'
import { Render } from './Render'

const toc = [
  { id: 'overview', label: 'Overview' },
  { id: 'inputs',   label: 'How Each Input Works' },
  { id: 'plugs',    label: 'Plugs & Jumpers' },
  { id: 'changes',  label: 'Changes From Rev A' },
  { id: 'schematic', label: 'Schematic' },
  { id: 'next',     label: 'Next Steps' },
]

const specs = [
  { value: '4',       label: 'Sensors: engine, CVT speed & temp, fuel' },
  { value: '1',       label: 'Bus plug: 12 V + CAN on a DT13-4P' },
  { value: '78',      label: 'Parts on 44 order lines' },
  { value: '0',       label: 'Schematic and layout errors' },
]

export default function PowertrainBoard() {
  return (
    <DetailPage
      toc={toc}
      backTo="/baja"
      backLabel="All Baja work"
      tag="Longhorn Baja Racing · Competition 2 · Data System"
      status="in-progress"
      title="Powertrain Board"
      summary="Rev B reads engine speed, CVT speed and temperature and fuel flow around the engine and sends them over CAN."
      icon={<IconCircuitBoard />}
      software={['KiCad 10', 'ESP32-C5', 'CAN Bus', 'TCAN1042', 'MLX90614', 'Signal Conditioning', 'PCB Design']}
      roles={['Electronics Lead', 'PCB Design']}
    >
      <ScrollReveal>
        <div id="overview" className="project-section">
          <h3>Overview</h3>
          <p>
            The powertrain board sits near the engine and CVT and reads four sensors: engine speed from
            the spark plug lead, CVT speed, CVT temperature and fuel flow. It reports over CAN through
            the same 4-pin Deutsch plug as every other board, as set out in
            the <Link to="/team/baja-racing/data-system-architecture">data system architecture</Link>.
          </p>
          <p>
            Rev B is my redesign of the team&rsquo;s rev A, which stays unchanged on the team&rsquo;s
            repository. The board is 100 &times; 80 mm on 4 layers and passes every schematic and layout
            check. It has not been ordered, tested on hardware or given firmware yet.
          </p>
          <Render file="powertrain_revB_top.jpg" caption="Powertrain rev B, top side. The 12 V + CAN plug is at left, the engine pickup at right and the CVT speed, fuel flow and CVT temperature plugs along the bottom. Plugs and the ESP32 module show as bare pads because KiCad has no 3D models for them." alt="Powertrain rev B, top side: green board with a Deutsch connector at left, three sensor plugs along the bottom edge and the engine pickup plug at right" />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <StatRow stats={specs} />
      </ScrollReveal>

      <ScrollReveal>
        <div id="inputs" className="project-section">
          <h3>How Each Input Works</h3>
          <DataTable
            columns={['Input', 'Circuit', 'What the firmware sees']}
            rows={[
              { cells: ['Engine speed, J8', 'A clamp-on pickup goes around the spark plug lead. D60 limits its spikes, R60 and R61 set the trigger level, and Q2 discharges C61 on every spark. R63 refills C61, and a Schmitt trigger squares up the edge.', 'One LOW pulse of about 1.5 ms per spark. Count falling edges and ignore periods under 10 ms.'], strong: true },
              { cells: ['CVT speed, J5', 'Hall sensor supply from a jumper and a 0.2 A resettable fuse. The signal gets a 4.7 kΩ pull-up to 3.3 V, a 10 kΩ and 1 nF filter, clamp diodes and a Schmitt trigger.', 'A clean 3.3 V square wave'] },
              { cells: ['Fuel flow, J6', 'The same circuit as CVT speed', 'A clean 3.3 V square wave'] },
              { cells: ['CVT temperature, J7', 'An MLX90614 infrared sensor on a shielded cable of 1 m or less, with 100 Ω in each data line, 2.2 kΩ pull-ups and surge protection.', 'I²C readings'] },
              { cells: ['Supply voltage', '100 kΩ over 10 kΩ divider', '12 V reads as 1.09 V: multiply by 11'] },
            ]}
          />
          <p>
            The sensor circuits keep rev A&rsquo;s connections and values, which rev A had already
            simulated with good results. The spark pickup&rsquo;s trigger is tuned with R61 and C61 once
            the real signal has been measured on the engine.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="plugs" className="project-section">
          <h3>Sensor Plugs and Jumpers</h3>
          <DataTable
            columns={['Plug', 'Pins']}
            rows={[
              { cells: ['J5 CVT speed, J6 fuel flow', '1 = supply, 2 = GND, 3 = signal'] },
              { cells: ['J7 CVT temperature', '1 = 3.3 V, 2 = GND, 3 = SDA, 4 = SCL'] },
              { cells: ['J8 engine pickup', '1 = pickup +, 2 = pickup −, 3 = shield'] },
            ]}
            note="Molex Micro-Fit 3.0, the same plugs and pin order as the uprights. Each cable shield connects at the board end only."
          />
          <DataTable
            columns={['Jumper', 'As built', 'Change it when']}
            rows={[
              { cells: ['JP1 TERM', 'Open', 'This board is at the very end of the bus'] },
              { cells: ['JP2, JP4 supply', '5 V', 'The sensor needs 12 V: cut, then bridge 2–3'] },
              { cells: ['JP3, JP5 pull-up', 'On', 'The sensor drives its own output high: cut'] },
            ]}
          />
          <Render file="powertrain_revB_bottom.jpg" caption="Back side, with the plug pins and jumper rules printed on the board so they can be checked on the car." alt="Powertrain rev B, back side, with the plug pins and jumper rules printed in white" maxHeight={560} />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="changes" className="project-section">
          <h3>What Changed From Rev A</h3>
          <DataTable
            columns={['Part', 'Rev A', 'Rev B', 'Why']}
            rows={[
              { cells: ['Bus plug', 'Micro-Fit 2×2', 'Deutsch DT13-4P', 'Same as the other CAN boards'] },
              { cells: ['Sensor plugs', 'JST GH', 'Micro-Fit 3.0, vertical', 'Same as the uprights'] },
              { cells: ['Wheel ports', 'Two, with their own CAN chips', 'Removed', 'Uprights connect straight to the main bus'] },
              { cells: ['120 Ω end resistor', 'Always on', 'Jumper, open', 'Only the two bus ends may have one'] },
              { cells: ['5 V supply', 'TPS62933, 0.5 mm pitch', 'R-78E5.0-1.0 module', 'Easier to solder, used on other boards'] },
              { cells: ['3.3 V supply', 'TLV76733, pads underneath', 'LDL1117S33R', 'Easier to solder, used on other boards'] },
              { cells: ['Surge clamp', 'SMAJ16A', 'SMBJ20A', 'Tolerates a full 18 V pack (21 V)'] },
              { cells: ['ESP32 module', 'N8R8, antenna past the edge', 'ESP32-C5 N16R8, all on the board', 'Same as the other boards; radio unused'] },
            ]}
          />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="schematic" className="project-section">
          <h3>Schematic</h3>
          <p>
            Ten blocks: 12 V input protection, 5 V and 3.3 V supplies, CAN, the ESP32-C5 controller,
            USB-C, supply voltage reading, and the four sensor inputs. The power, CAN and controller
            blocks are shared with the <Link to="/team/baja-racing/strain-node">strain node</Link>.
          </p>
          <Render file="powertrain_revB_schematic.png" caption="Powertrain rev B schematic. Click for full size." alt="Powertrain rev B schematic in ten blocks: power, supplies, CAN, controller, USB, voltage reading, CVT speed, fuel flow, CVT temperature and engine speed" />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="next" className="project-section">
          <h3>Next Steps</h3>
          <ol>
            <li>Choose the CVT speed and fuel flow sensors. The fuel sensor must be rated for gasoline.</li>
            <li>Check pin 1 on a real Deutsch connector against the footprint.</li>
            <li>Get a board-house quote and a stencil for this board.</li>
            <li>Measure the real spark pickup signal and tune R61 and C61.</li>
            <li>Write the firmware and add its CAN messages to the logger.</li>
          </ol>
        </div>
      </ScrollReveal>
    </DetailPage>
  )
}
