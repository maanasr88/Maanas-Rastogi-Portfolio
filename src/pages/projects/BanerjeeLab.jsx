import DetailPage from '../../components/DetailPage'
import ScrollReveal from '../../components/ScrollReveal'
import StatRow from '../../components/StatRow'
import DataTable from '../../components/DataTable'
import img from '../../img'

const toc = [
  { id: 'overview',   label: 'Overview' },
  { id: 'facility',   label: 'The MRC Facility' },
  { id: 'objectives', label: 'Research Objectives' },
  { id: 'approach',   label: 'Technical Approach' },
  { id: 'materials',  label: 'Substrates & Materials' },
  { id: 'directions', label: 'Directions I’m Studying' },
  { id: 'next',       label: 'What’s Next' },
]

const specs = [
  { value: '10–20 hrs',  label: 'Lab Time / Week' },
  { value: 'Weekly',          label: 'MRC Usage' },
  { value: '3',               label: 'Researchers on Project' },
  { value: 'Electronics',     label: 'UT-MRC Category' },
]


// Group research directions I'm reading into and starting to help with. Links are published work only.
const directions = [
  {
    topic: 'Carbon-doped germanium (Ge:C) on silicon',
    body: 'A smoother, thinner route to relaxed Ge on Si substrates, grown by UHVCVD. Films can be checked electrically through MOS capacitors, where I-V and C-V data give carrier mobility and leakage without a full transistor or Hall-bar flow. I’m also looking at ethylene (C₂H₄) as the carbon precursor for Ge:C and SiGeC.',
    links: [
      { label: 'MOSCAPs on grown Ge films', href: 'https://pubs.aip.org/aip/apl/article/88/15/152101/908000' },
      { label: 'Ultra-smooth epitaxial Ge on Si(001)', href: 'https://pubs.aip.org/aip/apl/article/102/19/192111/26719/Ultra-smooth-epitaxial-Ge-grown-on-Si-001' },
      { label: 'Carbon from ethylene', href: 'https://www.sciencedirect.com/science/article/pii/S1369800104001118' },
    ],
  },
  {
    topic: 'SiGe superlattices for memory',
    body: 'SiGe is well studied but easy to grow in our UHVCVD chamber. SiGe/Si superlattice stacks have been proposed for DRAM, and carbon doping could be a lever for tuning strain in them.',
    links: [{ label: 'SiGe/Si superlattice for DRAM', href: 'https://iopscience.iop.org/article/10.1088/1674-4926/44/12/124101' }],
  },
  {
    topic: 'Germanium spin qubits',
    body: 'SiGe/Ge/SiGe heterostructures for quieter, more scalable spin qubits. The open question is what the ideal device stack looks like and whether it can be grown here.',
    links: [
      { label: 'QuTech: engineering quieter Ge qubits', href: 'https://qutech.nl/2025/07/09/quantum-engineering-of-germanium-for-scaling-quieter-qubits/' },
      { label: 'Ge spin qubit stack theory', href: 'https://www.nature.com/articles/s41534-024-00897-8' },
    ],
  },
  {
    topic: 'HZO ferroelectrics and FeFETs',
    body: 'Hafnium zirconium oxide, including rapid cooling to favor the ferroelectric orthorhombic phase, polarization mapping by AFM, and what a FeFET device stack built on these films would need.',
    links: [
      { label: 'Rapid cooling and the orthorhombic phase', href: 'https://www.sciencedirect.com/science/article/pii/S2666523925000364' },
      { label: 'HZO FeFET devices', href: 'https://advanced.onlinelibrary.wiley.com/doi/10.1002/aelm.202500402' },
    ],
  },
  {
    topic: 'RRAM with 2D switching layers',
    body: 'Metal-insulator-metal memristors with MoS₂ transferred onto bottom gates, and whether MBE-grown chalcogenides or HZO could serve as the switching layer.',
    links: [{ label: 'Recent RRAM devices from the group', href: 'https://pubs.aip.org/aip/jap/article/139/17/174502/3388597' }],
  },
  {
    topic: 'Spintronics and 2D magnetism',
    body: 'Magnetic tunnel junctions, spin FETs and spin valves built on MBE-grown magnetic thin films, characterized with the group’s SQUID.',
    links: [{ label: 'Spintronic devices on 2D magnets', href: 'https://pubs.acs.org/ancac3/article/19/10/9452/3754437/Spintronic-Devices-upon-2D-Magnetic-Materials-and' }],
  },
  {
    topic: 'Superconducting FeSe and NbSe₂',
    body: 'MBE-grown films where the goal is to tune the superconducting transition temperature, measured in the PPMS. Integrating films onto PPMS pucks is a good first place to help.',
    links: [{ label: 'Tuning Tc in grown films', href: 'https://pubs.aip.org/aip/jap/article/139/18/183902/3389283' }],
  },
]

export default function BanerjeeLab() {
  return (
    <DetailPage
      toc={toc}
      backTo="/work"
      backLabel="All work"
      tag="Banerjee Lab (Nanoelectronics & Novel Devices Lab) · UT Austin · Oct 2026 – Present"
      status="in-progress"
      title="Thin Film Growth, Dopant Phase Stabilization, and Device Characterization"
      heroImage={img('/images/banerjee-lab/wafer-characterization-cover.jpg')}
      heroStyle={{ backgroundPosition: 'center 38%' }}
      software={['Atomic Layer Deposition', 'Rapid Thermal Annealing', 'X-ray Diffraction', 'Atomic Force Microscopy', 'Electrical Characterization', 'Cleanroom Processing']}
      roles={['Undergraduate Researcher']}
    >
      <ScrollReveal>
        <div id="overview" className="project-section">
          <h3>Overview</h3>
          <p>
            I recently joined the Banerjee Lab (the Nanoelectronics and Novel Devices Lab) at UT
            Austin, led by Prof. Sanjay Banerjee, as an undergraduate researcher on a project proposed
            through the UT Microelectronics Research Center (UT-MRC): <em>Thin Film Growth, Dopant
            Phase Stabilization, and Device Characterization</em>. I'm working alongside graduate
            researchers John Komoll and Luke Sloan in the MRC&rsquo;s class 100/1000 cleanroom.
          </p>
          <p>
            Right now I work on arsenic-doped germanium and silicon-germanium thin films, processed
            with atomic layer deposition and rapid thermal annealing. I characterize them with X-ray
            diffraction for crystal structure, atomic force microscopy for surface morphology, and
            electrical testing, to relate processing conditions to film structure and electrical
            behavior. That groundwork leads toward ferroelectric thin films on Ge/Si and the test
            devices built on them.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <StatRow stats={specs} />
      </ScrollReveal>

      <ScrollReveal>
        <div id="facility" className="project-section">
          <h3>The MRC Facility</h3>
          <p>
            BanerjeeLab is housed at the Microelectronics Research Center in the J. J. Pickle Research
            Campus in North Austin &mdash; home to a class-100/1000 nanofabrication cleanroom and
            extensive support facilities, funded by the NSF through the National Nanotechnology
            Coordinated Infrastructure (NNCI). Photos below are real equipment from the lab's own site
            and the shared UT-MRC equipment list, organized by where each tool fits in the process flow.
          </p>
          <figure className="project-image-single-fig">
            <img
              src={img('/images/banerjee-lab/mrc-building-campus.jpg')}
              alt="The Microelectronics Research Center building on the J.J. Pickle Research Campus"
              className="project-image-single"
              loading="lazy"
              style={{ maxHeight: 320, objectFit: 'cover' }}
            />
            <figcaption>The Microelectronics Research Center, home of BanerjeeLab.</figcaption>
          </figure>

          <h4 className="project-subheading">Deposition</h4>
          <p className="project-subheading-note">
            Every device starts as a stack of ultra-thin films built up one layer at a time. These
            tools are the different ways we grow or deposit those layers onto a wafer.
          </p>
          <div className="project-image-grid equipment-grid">
            <figure>
              <img src={img('/images/banerjee-lab/molecular-beam-epitaxy.jpg')} alt="Molecular Beam Epitaxy system" loading="lazy" />
              <figcaption><strong>Molecular Beam Epitaxy</strong>Grows ultra-pure crystal films one atomic layer at a time in a vacuum chamber &mdash; the gold standard for near-flawless, precisely controlled thin films.</figcaption>
            </figure>
            <figure>
              <img src={img('/images/banerjee-lab/rpcvd-system.jpg')} alt="RPCVD system" loading="lazy" />
              <figcaption><strong>RPCVD</strong>Deposits silicon/germanium films from a reactive gas plasma at low temperature, growing crystalline layers without damaging what's already on the wafer.</figcaption>
            </figure>
            <figure>
              <img src={img('/images/banerjee-lab/rtcvd-system.jpg')} alt="RTCVD system" loading="lazy" />
              <figcaption><strong>RTCVD</strong>Flash-heats the wafer with a 14 kW lamp during growth, giving tight control over the thickness and purity of silicon/germanium films.</figcaption>
            </figure>
            <figure>
              <img src={img('/images/banerjee-lab/ald-savannah.jpg')} alt="ALD Cambridge NanoTech Savannah TM 200 system" loading="lazy" />
              <figcaption><strong>ALD &mdash; Cambridge NanoTech Savannah&trade; 200</strong>Builds films one atomic layer at a time by alternating gas pulses &mdash; one of the tools used for film processing, with atomic-scale thickness control.</figcaption>
            </figure>
            <figure>
              <img src={img('/images/banerjee-lab/ald-fiji.jpg')} alt="ALD Fiji system with remote plasma and ozone source" loading="lazy" />
              <figcaption><strong>ALD &mdash; Fiji</strong>A second atomic-layer-deposition system with plasma and ozone sources, used when a film needs an extra chemical push to fully react at each layer.</figcaption>
            </figure>
            <figure>
              <img src={img('/images/banerjee-lab/cha-ebeam-evaporator.jpg')} alt="CHA e-beam evaporator" loading="lazy" />
              <figcaption><strong>CHA #1 E-beam Evaporator</strong>Melts metal with an electron beam in vacuum and condenses it onto the wafer &mdash; how we deposit the metal electrodes above and below each device.</figcaption>
            </figure>
          </div>

          <h4 className="project-subheading">Thermal &amp; Patterning</h4>
          <p className="project-subheading-note">
            After a film is deposited, it needs heat to crystallize into a useful phase and precise
            etching to become an actual test structure instead of a blanket coating.
          </p>
          <div className="project-image-grid equipment-grid">
            <figure>
              <img src={img('/images/banerjee-lab/anneal-gate-oxide.jpg')} alt="MRL gate-oxide anneal furnace" loading="lazy" />
              <figcaption><strong>Anneal (Gate Oxide) &mdash; MRL</strong>Bakes the wafer at high temperature in a controlled gas atmosphere, which is what coaxes the deposited film into its ferroelectric crystal phase.</figcaption>
            </figure>
            <figure>
              <img src={img('/images/banerjee-lab/xactic-etcher.jpg')} alt="Xactic XF2 reactive ion etcher" loading="lazy" />
              <figcaption><strong>Xactic XF2 Etcher</strong>Uses a reactive plasma to remove material with high precision, carving blanket films down into individual test-device patterns.</figcaption>
            </figure>
          </div>

          <h4 className="project-subheading">Characterization</h4>
          <p className="project-subheading-note">
            Once a device exists, we still have to prove what it actually is: what crystal phase
            formed, how smooth the surface is, and how it behaves electrically.
          </p>
          <div className="project-image-grid equipment-grid">
            <figure>
              <img src={img('/images/banerjee-lab/xrd-rigaku.jpg')} alt="XRD Rigaku SmartLab system" loading="lazy" />
              <figcaption><strong>XRD &mdash; Rigaku SmartLab</strong>Fires X-rays at the film and reads the diffraction pattern to identify which crystal phase actually formed &mdash; our main check that the ferroelectric phase took.</figcaption>
            </figure>
            <figure>
              <img src={img('/images/banerjee-lab/afm-bruker-icon1.jpg')} alt="Atomic Force Microscope Bruker Icon" loading="lazy" />
              <figcaption><strong>AFM &mdash; Bruker Icon</strong>Drags a nanometer-scale tip across the surface to map it in 3D, showing how smooth or rough a film is down to atomic-scale bumps.</figcaption>
            </figure>
            <figure>
              <img src={img('/images/banerjee-lab/afm-bruker-icon2.jpg')} alt="Atomic Force Microscope Bruker Icon, second unit" loading="lazy" />
              <figcaption><strong>AFM &mdash; Bruker Icon #2</strong>A second unit for the same nanometer-scale surface mapping, used when the first is booked by another project.</figcaption>
            </figure>
            <figure>
              <img src={img('/images/banerjee-lab/cascade-probe-station.jpg')} alt="Cascade Summit 11000 AP probe station" loading="lazy" />
              <figcaption><strong>Cascade Summit 11000 AP</strong>Lands fine metal probes directly on a device's electrodes to run electrical tests, from everyday DC measurements up to 67 GHz RF.</figcaption>
            </figure>
            <figure>
              <img src={img('/images/banerjee-lab/cascade-attoguard-probestation.jpg')} alt="Summit 11000 AttoGuard Cascade probe station" loading="lazy" />
              <figcaption><strong>Summit 11000 AttoGuard</strong>A shielded, ultra-low-noise probe station for measuring very small currents and voltages without outside electrical interference.</figcaption>
            </figure>
          </div>

          <p style={{ marginTop: 16, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Photos of the facility and equipment, from BanerjeeLab's own site and the shared UT-MRC
            equipment list &mdash; these are tools available at the MRC, not necessarily the specific
            instrument used at every step of this particular project.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="objectives" className="project-section">
          <h3>Research Objectives</h3>
          <p>
            The work starts with doped group-IV films and builds toward ferroelectric devices:
          </p>
          <ul style={{ color: 'var(--text-secondary)', paddingLeft: 20, lineHeight: 1.9, fontSize: '0.95rem' }}>
            <li><strong>Now:</strong> process arsenic-doped germanium and silicon-germanium thin films with atomic layer deposition and rapid thermal annealing.</li>
            <li><strong>Now:</strong> characterize those films by X-ray diffraction (crystal structure), atomic force microscopy (surface morphology) and electrical testing, and relate processing conditions to film structure and electrical behavior.</li>
            <li><strong>Next:</strong> grow ferroelectric thin films on Ge/Si, with interface engineering on the germanium surface.</li>
            <li><strong>Planned:</strong> fabricate MFM capacitors, metal-ferroelectric-insulator-semiconductor (MFIS) stacks and FeFET test devices to evaluate polarization switching, interface trap density, gate leakage and endurance.</li>
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="approach" className="project-section">
          <h3>Technical Approach</h3>
          <p>
            The process flow moves from surface preparation through deposition, annealing, patterning,
            and finally electrical characterization:
          </p>
          <DataTable
            columns={['Stage', 'Equipment / Method']}
            rows={[
              { cells: ['Surface Preparation', 'Chemical cleaning of silicon, germanium and silicon-germanium substrates on wet chemical benches.'] },
              { cells: ['Film Processing', 'Atomic layer deposition for atomic-scale thickness control of the doped Ge and SiGe films, and later the ferroelectric layers; metal deposition for device electrodes.'] },
              { cells: ['Thermal Treatment', 'Rapid thermal annealing to activate dopants and crystallize films.'] },
              { cells: ['Patterning', 'Photolithography mask aligners with reactive ion etching or lift-off to define test pads.'] },
              { cells: ['Characterization', 'X-ray diffraction for crystal structure; atomic force microscopy for surface morphology; electrical testing on probe stations, extending to P-V hysteresis, C-V and leakage once ferroelectric devices are built.'] },
            ]}
          />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="materials" className="project-section">
          <h3>Substrates &amp; Materials</h3>
          <p>
            Because this work introduces non-standard substrates and chemistries into the shared MRC
            cleanroom, the proposal specifies exactly what's involved so it can clear facility
            contamination-control review before any processing starts:
          </p>
          <ul style={{ color: 'var(--text-secondary)', paddingLeft: 20, lineHeight: 1.9, fontSize: '0.95rem' }}>
            <li><strong>Films and substrates:</strong> arsenic-doped germanium and silicon-germanium films on Ge and Si wafers, processed in compliance with facility contamination-control guidelines.</li>
            <li><strong>Ferroelectric stage:</strong> hafnium-oxide-based precursors and electrode metals such as titanium nitride, tantalum nitride, tungsten and aluminum.</li>
            <li><strong>Chemicals:</strong> Standard hydrofluoric acid, buffered oxide etch, hydrogen peroxide, and mild deoxygenated rinses for surface cleaning and native-oxide removal on germanium.</li>
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="directions" className="project-section">
          <h3>Directions I&rsquo;m Studying</h3>
          <p>
            Alongside the doped Ge/SiGe work, I&rsquo;m reading into the group&rsquo;s other growth and
            device directions to find where I can start contributing.
          </p>
          <ol className="reading-list" role="list">
            {directions.map(d => (
              <li key={d.topic} className="reading-item">
                <h4 className="reading-topic">{d.topic}</h4>
                <p>{d.body}</p>
                <ul className="reading-links" role="list">
                  {d.links.map(l => (
                    <li key={l.href}>
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="prose-link">{l.label} <span aria-hidden="true">↗</span></a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div id="next" className="project-section">
          <h3>What&rsquo;s Next</h3>
          <p>
            With cleanroom time at 10&ndash;20 hours per week, the current focus is building a
            consistent processing and characterization loop for the arsenic-doped Ge and SiGe films:
            ALD and RTA conditions in, XRD, AFM and electrical results out. Once that loop is
            reliable, the work moves to ferroelectric films on Ge/Si and the planned MFM, MFIS and
            FeFET test devices, measuring polarization switching, interface trap density, gate leakage
            and endurance.
          </p>
        </div>
      </ScrollReveal>
    </DetailPage>
  )
}
