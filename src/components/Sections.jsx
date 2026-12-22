import { about, directions, skills, contact, profile } from '../data.js'
import { useCopy } from '../useCopy.js'
import Demo from './Demos.jsx'

export function About() {
  return (
    <section id="haqimda" className="section split bg-wine text-blush">
      <h2 className="title text-rose">{about.title}</h2>
      <div>
        <p className="max-w-[46ch] font-display text-[clamp(1.45rem,2vw,2.3rem)] leading-[1.4] [font-variation-settings:'SOFT'_100]">{about.text}</p>
        <p className="mt-7 max-w-[60ch] border-l-3 border-butter pl-5 text-lg leading-relaxed">{about.goal}</p>
      </div>
    </section>
  )
}

const drawings = {
  design: (
    <>
      <rect x="6" y="14" width="108" height="92" rx="12" fill="#fdf4f3" stroke="#47122f" strokeWidth="4" />
      <circle cx="40" cy="48" r="17" fill="#ffd36e" />
      <rect x="64" y="34" width="36" height="34" rx="6" fill="#e3adb4" />
      <path d="M20 92c22-28 50-28 80-4" fill="none" stroke="#9c2556" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  interface: (
    <>
      <rect x="28" y="4" width="64" height="112" rx="15" fill="#47122f" />
      <rect x="34" y="12" width="52" height="96" rx="9" fill="#fdf4f3" />
      <rect x="43" y="24" width="34" height="22" rx="7" fill="#e3adb4" />
      <rect x="43" y="56" width="34" height="16" rx="8" fill="#9c2556" />
      <circle cx="69" cy="64" r="6" fill="#fff" />
      <rect x="43" y="82" width="34" height="14" rx="7" fill="#ffd36e" />
    </>
  ),
  code: (
    <>
      <circle cx="60" cy="60" r="54" fill="#f6e4e5" />
      <path d="M42 40L22 60l20 20M78 40l20 20-20 20M68 32L52 88" fill="none" stroke="#47122f" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
}

export function Directions() {
  return (
    <section aria-labelledby="yonalish" className="section split bg-white">
      <h2 id="yonalish" className="title">
        {directions.title}
      </h2>
      <ul className="grid gap-x-10 gap-y-8 md:grid-cols-3">
        {directions.items.map((d) => (
          <li key={d.title} className="border-t border-wine pt-6">
            <svg viewBox="0 0 120 120" aria-hidden="true" className="size-16">
              {drawings[d.art]}
            </svg>
            <h3 className="mt-5 text-2xl font-semibold">{d.title}</h3>
            <p className="mt-2 max-w-[34ch] leading-relaxed text-muted">{d.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Skills() {
  return (
    <section id="texnologiya" className="section split">
      <div>
        <h2 className="title">{skills.title}</h2>
        <p className="mt-4 max-w-[34ch] text-muted">{skills.hint}</p>
      </div>
      <div className="border-t border-wine">
        {skills.groups.map((g) => (
          <div key={g.title} className="grid gap-x-8 border-b border-wine py-2 md:grid-cols-[10rem_minmax(0,1fr)]">
            <h3 className="pt-4 text-xl font-semibold md:pt-5">{g.title}</h3>
            <ul className="grid gap-x-8 sm:grid-cols-2 2xl:grid-cols-3">
              {g.items.map((s) => (
                <li key={s.name} tabIndex="0" className="group flex items-center gap-4 rounded-lg py-3">
                  <span className="w-20 shrink-0">
                    <Demo name={s.name} />
                  </span>
                  <p className="min-w-0 leading-snug">
                    <span className="block text-lg font-bold">{s.name}</span>
                    <span className="block text-[0.92rem] text-muted">{s.note}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Contact() {
  const [status, copy] = useCopy()
  const [email, telegram] = contact.items
  return (
    <footer id="aloqa" className="bg-petal">
      <div className="section split">
        <h2 className="title">{contact.title}</h2>
        <dl className="border-t border-wine">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-wine py-5">
            <dt className="w-28 font-semibold">{email.label}</dt>
            <dd className="mr-auto min-w-0 text-xl break-all lg:text-2xl">
              <a href={email.href} className="link">
                {email.value}
              </a>
            </dd>
            <dd className="no-print flex flex-wrap items-center gap-3">
              <p role="status" className="text-sm font-semibold text-berry">
                {status === 'ok' ? contact.copied : status === 'fail' ? contact.copyFail : ''}
              </p>
              <button type="button" data-copy onClick={() => copy(email.value)} className="btn btn-line">
                {contact.copy}
              </button>
            </dd>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-wine py-5">
            <dt className="w-28 font-semibold">{telegram.label}</dt>
            <dd className="mr-auto min-w-0 text-xl break-all lg:text-2xl">{telegram.value}</dd>
            <dd className="no-print">
              <a href={telegram.href} target="_blank" rel="noreferrer" className="btn btn-primary">
                {contact.open}
              </a>
            </dd>
          </div>
        </dl>
      </div>
      <div className="flex flex-wrap justify-between gap-4 border-t border-line px-[var(--pad)] py-6 text-sm font-medium">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#" className="link no-print">
          {contact.top}
        </a>
      </div>
    </footer>
  )
}
