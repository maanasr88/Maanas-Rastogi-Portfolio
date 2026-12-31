import { Link } from 'react-router-dom'

// Card list of Baja sub-projects, used on each competition's case study
export default function BajaSubGrid({ items, cta = 'View Research' }) {
  return (
    <div className="baja-subprojects-grid">
      {items.map(s => (
        <Link key={s.to} to={s.to} className="baja-sub-card">
          <div className={`baja-sub-card-img-wrap${s.screen ? ' is-screen' : ''}`}>
            <img src={s.image} alt="" loading="lazy" className="baja-sub-card-img" style={s.imageStyle} />
          </div>
          <div className="baja-sub-card-body">
            <div className="baja-sub-card-title-row">
              <span className="baja-sub-card-title">{s.title}</span>
            </div>
            <p className="baja-sub-card-desc">{s.desc}</p>
            <span className="baja-sub-card-cta">{cta} →</span>
          </div>
        </Link>
      ))}
    </div>
  )
}
