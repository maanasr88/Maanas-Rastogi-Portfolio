import img from '../../../../img'

export const DAQ_DIR = '/images/baja-racing/daq-harness'
export const daqImg = file => img(`${DAQ_DIR}/${file}`)

// A labeled render that opens full size in a new tab
export function Render({ file, alt, caption, maxHeight }) {
  const src = daqImg(file)
  return (
    <figure className="project-image-single-fig">
      <a href={src} target="_blank" rel="noreferrer">
        <img src={src} alt={alt} className="project-image-single" loading="lazy" decoding="async" style={{ maxHeight: maxHeight ?? 'none' }} />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

// Two 3D views side by side
export function RenderPair({ items }) {
  return (
    <div className="project-image-grid">
      {items.map(it => (
        <figure key={it.file}>
          <img src={daqImg(it.file)} alt={it.alt} loading="lazy" decoding="async" />
          <figcaption>{it.caption}</figcaption>
        </figure>
      ))}
    </div>
  )
}

// Links between the Competition 2 data-system pages
export const DAQ_PAGES = [
  { to: '/team/baja-racing/data-system-architecture', title: 'Data System Architecture' },
  { to: '/team/baja-racing/power-distribution-board', title: 'Power Distribution Board' },
  { to: '/team/baja-racing/upright-corner-board',     title: 'Upright Corner Board' },
  { to: '/team/baja-racing/powertrain-board',         title: 'Powertrain Board' },
  { to: '/team/baja-racing/strain-node',              title: 'Strain Node' },
  { to: '/team/baja-racing/wiring-harness',           title: 'Wiring Harness' },
]
