import { Link } from 'react-router-dom'
import DetailPage from '../../../../components/DetailPage'
import ScrollReveal from '../../../../components/ScrollReveal'
import StatRow from '../../../../components/StatRow'
import DataTable from '../../../../components/DataTable'
import { IconCircuitBoard } from '../../../../components/Icons'
import { Render } from './Render'

const toc = [
  { id: 'overview',  label: 'Overview' },
  { id: 'chain',     label: 'Gauge to CAN Message' },
  { id: 'wiring',    label: 'Gauge Wiring' },
  { id: 'revision',  label: 'Why Rev B' },
  { id: 'schematic', label: 'Schematic' },
  { id: 'next',      label: 'Next Steps' },
]

const specs = [
  { value: '8',          label: 'Bridges per board, four 350 Ω gauges each' },
  { value: '0.26 µε',    label: 'Calculated noise at 500 samples/s' },
  { value: '±17,000 µε', label: 'Range' },
  { value: '$286',       label: 'Parts for four boards' },
]

export default function StrainNode() {
  return (
    <DetailPage
      toc={toc}
      backTo="/baja"
      backLabel="All Baja work"
      tag="Longhorn Baja Racing · Competition 2 · Data System"
      status="in-progress"
      title="Strain Node"
      summary="Rev B measures load in the control arms, trailing arms and chassis: eight full strain gauge bridges per board, four boards, 32 bridges on CAN."
      icon={<IconCircuitBoard />}
      software={['KiCad 10', 'ADS131M08', 'ESP32-C5', 'CAN Bus', 'Wheatstone Bridges', 'Low-Noise Analog', 'PCB Design']}
      roles={['Electronics Lead', 'PCB Design']}
    >
      <ScrollReveal>
        <div id="overview" className="project-section">
          <h3>Overview</h3>
          <p>
            The strain nodes measure how much load the suspension and frame actually carry, so the
            other subteams can design from real data instead of estimates. Each board reads eight full
            Wheatstone bridges of 350 &Omega; gauges. Four boards give 32 bridges across the lower
            control arms, trailing arms and the chassis tubes near the shock and arm mounts, all
            reporting over the car&rsquo;s CAN bus.
          </p>
          <p>
            The board is 100 &times; 80 mm on 4 layers, with the same outline, mounting holes and power
            and CAN layout as the <Link to="/team/baja-racing/powertrain-board">powertrain board</Link>.
            It passes every schematic and layout check and has not been ordered or tested yet.
          </p>
          <Render file="strain_revB_top.jpg" caption="Strain node rev B, top side. The 12 V + CAN plug is at left; channels 1–4 run along the bottom edge and 5–8 along the top, each with five solder holes and a cable-tie slot." alt="Strain node rev B, top side: green board with a Deutsch connector at left and eight groups of gauge wire holes along the top and bottom edges" />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <StatRow stats={specs} />
      </ScrollReveal>

      <ScrollReveal>
        <div id="chain" className="project-section">
          <h3>From Gauge to CAN Message</h3>
          <DataTable
            columns={['Stage', 'Circuit', 'Why it matters']}
            rows={[
              { cells: ['Bridge power', 'A TLV75525 makes 2.5 V. 100 Ω on each side of every bridge leaves about 1.6 V across the gauges.', 'A shorted gauge cable can’t pull down the other channels'] },
              { cells: ['Input filter', '1 kΩ in each signal wire with 10 nF and 1 nF C0G capacitors, plus surge protection', 'Keeps out radio and ignition noise'] },
              { cells: ['Converter', 'ADS131M08: eight 24-bit channels sampled at the same moment, with an 8.192 MHz clock and its own quiet 3.3 V supply', 'All loads line up in time'], strong: true },
              { cells: ['Reference', 'Half of the bridge supply, buffered by an OPA2376', 'Drift in the 2.5 V supply cancels out'] },
              { cells: ['Self-test', 'One signal switches a 200 kΩ resistor across a gauge in every bridge', 'Each reading should step by about 323 µε, which proves the channel works'] },
              { cells: ['Output', 'ESP32-C5 and CAN', 'All 32 channels at 100 readings per second use about 21% of the bus'] },
            ]}
          />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="wiring" className="project-section">
          <h3>Gauge Wiring and Channel Plan</h3>
          <DataTable
            columns={['Hole', 'Wire']}
            rows={[
              { cells: ['EX+ (square)', 'Bridge power'] },
              { cells: ['S+, S−', 'Signal'] },
              { cells: ['EX−', 'Bridge return'] },
              { cells: ['SH', 'Shield, connected at the board end only'] },
            ]}
            note="Wires solder in, 2.54 mm apart, with slots for a cable tie. The order reverses on the top row, so the silkscreen labels are the reference."
          />
          <DataTable
            columns={['Board', 'Channels']}
            rows={[
              { cells: ['Front left, front right', 'CH1–4 lower arm: push/pull and bending on both tubes'] },
              { cells: ['Rear left, rear right', 'CH1–4 trailing arm: push/pull, up-down bending, side bending, twist'] },
              { cells: ['All four', 'CH5–8 chassis tubes near the shock and arm mounts'] },
            ]}
            note="BF350-3AA gauges: 64 for the arms, 128 for all 32 bridges. Jumpers ID1 and ID2 set each board's address."
          />
          <Render file="strain_revB_bottom.jpg" caption="Back side, with the plug pinout and gauge wire order printed on the board." alt="Strain node rev B, back side, with connector pins and gauge wire order printed in white" maxHeight={560} />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="revision" className="project-section">
          <h3>Why There Is a Rev B</h3>
          <p>
            Rev A had 16 channels per board. Its ground layer shorted the 3.3 V supply and five other
            signals, so it must not be built. Rev B halves the channel count per board, moves to one
            simultaneous-sampling converter, and takes the power, CAN and controller blocks straight
            from the powertrain board so both share one proven layout.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="schematic" className="project-section">
          <h3>Schematic</h3>
          <Render file="strain_revB_schematic.png" caption="Strain node rev B schematic: power, supplies, CAN, controller, USB, the converter, the reference and eight identical bridge channels. Click for full size." alt="Strain node rev B schematic: power, supplies, CAN, controller, USB, converter, reference and eight identical bridge channels" />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="next" className="project-section">
          <h3>Next Steps</h3>
          <ol>
            <li>Get the arm tube sizes and material, and where the shock mounts on the trailing arm.</li>
            <li>Check pin 1 on a real Deutsch connector against the footprint.</li>
            <li>Get board-house quotes and a stencil for the four boards.</li>
            <li>Write the firmware: converter readout, self-test and CAN messages.</li>
          </ol>
        </div>
      </ScrollReveal>
    </DetailPage>
  )
}
