import { Link } from 'react-router-dom'
import { FiArrowUpRight, FiDownload } from 'react-icons/fi'
import ExperienceList from '../components/ExperienceList'
import EmailButton from '../components/EmailButton'
import { DOMAINS, projectsInDomain } from '../data/projects'
import img from '../img'

export default function About() {
  return (
    <div className="page">
      <header className="wrap page-head">
        <p className="eyebrow">About</p>
        <h1 className="page-title">Hardware, from <span className="serif">the transistor</span> up.</h1>
      </header>

      <section className="wrap about-intro" aria-label="Introduction">
        <img
          src={img('/images/profile/maanas-photo.jpg')}
          alt="Maanas Rastogi"
          className="about-photo"
          width="800"
          height="1200"
          decoding="async"
        />
        <div className="about-copy">
          <p className="about-lead">
            I&rsquo;m Maanas Rastogi, an Electrical and Computer Engineering student at UT Austin
            focused on semiconductor devices, integrated circuits, and chip design.
          </p>
          <p>
            My work spans from atomic-scale device physics to physical hardware systems. At
            IronLattice, I apply ferroelectric device physics and gate-stack scaling analysis to a
            capacitor-free 1-FeFET memory, while in the cleanroom at UT&rsquo;s Microelectronics Research
            Center, I process and characterize arsenic-doped Ge and SiGe thin films on the way to
            ferroelectric devices. On the digital side, my independent study in CMOS and VLSI design
            takes a custom RISC-V core from RTL through physical layout.
          </p>
          <p>
            Outside the lab, I lead the electronics team for Longhorn Baja Racing&mdash;designing custom
            PCBs in KiCad and Altium, architecting the car&rsquo;s CAN bus and wiring harness, and running
            hardware workshops for 10+ teammates. Previously, I led electronics and drivetrain integration for Longhorn
            Neurotech&rsquo;s motorized wheelchair project. Whether I&rsquo;m debugging a CAN bus in the
            pits or analyzing transistor failure modes, knowing how the silicon behaves makes me a
            better architect.
          </p>

          <dl className="about-facts">
            <div>
              <dt>Studying</dt>
              <dd>B.S. Electrical &amp; Computer Engineering, UT Austin &bull; May 2028 &bull; GPA 3.7</dd>
            </div>
            <div>
              <dt>Track</dt>
              <dd>Integrated Circuits and Systems</dd>
            </div>
            <div>
              <dt>Coursework</dt>
              <dd>Digital Logic Design &bull; Circuit Theory &bull; Data Structures &bull; Solid State Devices &bull; Electromagnetism &bull; Embedded Systems &bull; Linear Systems and Signals</dd>
            </div>
            <div>
              <dt>Now</dt>
              <dd>Validation/Design Intern at IronLattice &bull; Thin-Film Research at UT MRC</dd>
            </div>
          </dl>

          <div className="about-actions">
            <EmailButton label="Email me" />
            <a href={img('/Resume_Maanas_Rastogi.pdf')} download="Resume_Maanas_Rastogi.pdf" className="btn btn-outline">
              <FiDownload size={14} aria-hidden="true" /> Resume
            </a>
            <a href="https://www.linkedin.com/in/maanas-rastogi" target="_blank" rel="noopener noreferrer" className="text-link">
              LinkedIn <FiArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="interests-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Interests</p>
              <h2 id="interests-title" className="section-title">What I want to keep building.</h2>
            </div>
          </div>
          <ul className="interest-list" role="list">
            {DOMAINS.map((d, i) => {
              const items = projectsInDomain(d.id)
              return (
                <li key={d.id} className="interest-row">
                  <span className="interest-index mono">0{i + 1}</span>
                  <div>
                    <h3 className="interest-title">{d.label}</h3>
                    <p className="interest-blurb">{d.blurb}</p>
                  </div>
                  <ul className="interest-projects" role="list">
                    {items.map(p => (
                      <li key={p.id}>
                        <Link to={p.to} className="text-link">{p.title} <span className="arrow" aria-hidden="true">→</span></Link>
                      </li>
                    ))}
                  </ul>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="timeline-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Experience</p>
              <h2 id="timeline-title" className="section-title">Where I&rsquo;ve worked.</h2>
            </div>
          </div>
          <ExperienceList />
        </div>
      </section>
    </div>
  )
}
