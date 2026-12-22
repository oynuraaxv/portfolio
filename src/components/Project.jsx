import { useState } from 'react'
import { work, projects } from '../data.js'
import Modal from './Modal.jsx'

// Qorong‘i portfolio maketi (asl sayt surati emas)
function Mockup() {
  return (
    <svg viewBox="0 0 800 560" aria-hidden="true" className="block w-full rounded-2xl shadow-[0_30px_60px_-30px_rgba(71,18,47,0.6)]">
      <rect width="800" height="560" fill="#1d171f" />
      <rect width="800" height="44" fill="#2a222d" />
      <g fill="#6f6173">
        <circle cx="24" cy="22" r="6" />
        <circle cx="46" cy="22" r="6" />
        <circle cx="68" cy="22" r="6" />
      </g>
      <rect x="240" y="11" width="320" height="22" rx="11" fill="#1d171f" />

      {/* sayt menyusi */}
      <rect x="48" y="72" width="64" height="12" rx="6" fill="#f4eef2" />
      <path d="M556 78h40M620 78h40M684 78h68" stroke="#8d8190" strokeWidth="6" strokeLinecap="round" />

      {/* bosh qism */}
      <rect x="48" y="132" width="300" height="34" rx="8" fill="#f4eef2" />
      <rect x="48" y="178" width="220" height="34" rx="8" fill="#e3adb4" />
      <path d="M52 240h320M52 260h282M52 280h200" stroke="#6f6173" strokeWidth="8" strokeLinecap="round" />
      <rect x="48" y="306" width="128" height="40" rx="20" fill="#e3adb4" />
      <rect x="190" y="306" width="128" height="40" rx="20" fill="none" stroke="#8d8190" strokeWidth="2" />
      <path d="M492 350V224a130 130 0 01260 0v126z" fill="#322833" />
      <circle cx="668" cy="190" r="30" fill="#e3adb4" />
      <path d="M492 350l74-90 52 58 38-38 96 70z" fill="#4a3b4b" />

      {/* bo‘lim: uchta blok */}
      <path d="M48 392h704" stroke="#3a303d" strokeWidth="2" />
      <rect x="48" y="416" width="150" height="14" rx="7" fill="#f4eef2" />
      {[48, 288, 528].map((x) => (
        <g key={x}>
          <rect x={x} y="450" width="224" height="130" rx="16" fill="#2a222d" />
          <circle cx={x + 34} cy="486" r="14" fill="#e3adb4" />
          <path d={`M${x + 22} 520h160M${x + 22} 540h120`} stroke="#6f6173" strokeWidth="7" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  )
}

function Preview({ project }) {
  if (project.image) return <img src={project.image} alt={project.title} className="w-full rounded-2xl" />
  return (
    <figure>
      <Mockup />
      <figcaption className="pt-3 text-sm text-muted">{work.illustration}</figcaption>
    </figure>
  )
}

const tools = (list) => (
  <ul className="flex flex-wrap gap-2 font-semibold">
    {list.map((t) => (
      <li key={t} className="rounded-full bg-wine px-4 py-1 text-sm text-blush">
        {t}
      </li>
    ))}
  </ul>
)

const link = (href) =>
  href && (
    <a href={href} target="_blank" rel="noreferrer" className="btn btn-line">
      {work.linkLabel}
    </a>
  )

export default function Project() {
  const [open, setOpen] = useState(null)
  return (
    <section id="loyiha" className="section bg-white">
      <h2 className="title">{work.title}</h2>
      {projects.map((p) => (
        <article key={p.title} className="mt-8 grid items-center gap-x-[4vw] gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="rounded-3xl bg-petal p-4 sm:p-[2.5vw]">
            <Preview project={p} />
          </div>
          <div>
            <h3 className="text-3xl leading-tight font-semibold">{p.title}</h3>
            <p className="mt-4 max-w-[52ch] text-lg leading-relaxed">{p.text}</p>
            <dl className="mt-6 border-y border-line py-4">
              <dt className="mb-2 text-sm text-muted">{work.toolsLabel}</dt>
              <dd>{tools(p.tools)}</dd>
            </dl>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button type="button" aria-haspopup="dialog" onClick={() => setOpen(p)} className="btn btn-primary">
                {work.open}
              </button>
              {link(p.link)}
            </div>
          </div>
        </article>
      ))}

      {open && (
        <Modal title={open.title} onClose={() => setOpen(null)}>
          <Preview project={open} />
          <dl className="mt-5 divide-y divide-line border-y border-line">
            {open.details.map((d) => (
              <div key={d.title} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr]">
                <dt className="font-bold text-berry">{d.title}</dt>
                <dd>{d.text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            {tools(open.tools)}
            {link(open.link)}
          </div>
        </Modal>
      )}
    </section>
  )
}
