// Har bir texnologiya uchun kichik chizma. group-hover / group-focus orqali harakatlanadi.
const W = '#47122f'
const B = '#a1285a'
const R = '#e8a9b3'
const Y = '#ffd36e'
const P = '#fcebec'

const demos = {
  // ikki ekran va ular orasidagi yo‘l: tugma bosiladi, keyingi ekran ochiladi
  'UX/UI dizayn': (
    <>
      <g fill={P} stroke={W} strokeWidth="3">
        <rect x="14" y="6" width="50" height="86" rx="9" />
        <rect x="96" y="6" width="50" height="86" rx="9" />
      </g>
      <rect x="22" y="16" width="34" height="26" rx="5" fill={R} />
      <path d="M24 52h30M24 60h18" stroke={W} strokeWidth="3" strokeLinecap="round" />
      <rect x="22" y="70" width="34" height="13" rx="6.5" fill={B} />
      <path d="M68 76h10V40h12M85 35l5 5-5 5" fill="none" stroke={W} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="121" cy="32" r="13" fill={Y} className="group-hover:scale-125 group-focus:scale-125" />
      <path d="M107 58h28M112 67h18" stroke={W} strokeWidth="3" strokeLinecap="round" />
      <path d="M46 75l4 17 4-6 7-1z" fill={W} stroke={P} strokeWidth="2" strokeLinejoin="round" className="group-hover:-translate-y-1 group-focus:-translate-y-1" />
    </>
  ),
  // ichma-ich bloklar
  HTML: (
    <>
      <rect x="14" y="8" width="132" height="84" rx="10" fill="none" stroke={W} strokeWidth="3" />
      <rect x="24" y="18" width="112" height="16" rx="5" fill={B} className="group-hover:-translate-y-1 group-focus:-translate-y-1" />
      <rect x="24" y="40" width="52" height="42" rx="5" fill={R} className="group-hover:-translate-x-1.5 group-focus:-translate-x-1.5" />
      <rect x="84" y="40" width="52" height="42" rx="5" fill={R} className="group-hover:translate-x-1.5 group-focus:translate-x-1.5" />
    </>
  ),
  // bitta shaklga uslub berish: rang, burchak, burilish
  CSS: (
    <>
      <rect x="52" y="8" width="56" height="56" rx="6" fill={B} className="group-hover:rotate-45 group-hover:[rx:28px] group-hover:fill-[#47122f] group-focus:rotate-45 group-focus:[rx:28px] group-focus:fill-[#47122f]" />
      <g stroke={W} strokeWidth="2.5">
        <circle cx="56" cy="86" r="8" fill={B} />
        <circle cx="80" cy="86" r="8" fill={Y} />
        <circle cx="104" cy="86" r="8" fill={R} />
      </g>
    </>
  ),
  Flexbox: (
    <>
      <rect x="6" y="24" width="148" height="52" rx="10" fill="none" stroke={W} strokeWidth="2.5" strokeDasharray="6 5" />
      <rect x="14" y="32" width="30" height="36" rx="7" fill={B} />
      <rect x="50" y="32" width="30" height="36" rx="7" fill={W} className="group-hover:translate-x-[15px] group-focus:translate-x-[15px]" />
      <rect x="86" y="32" width="30" height="36" rx="7" fill={R} className="group-hover:translate-x-[30px] group-focus:translate-x-[30px]" />
    </>
  ),
  'CSS Grid': (
    <>
      <rect x="22" y="10" width="54" height="38" rx="7" fill={B} className="group-hover:[width:116px] group-focus:[width:116px]" />
      <rect x="84" y="10" width="54" height="38" rx="7" fill={R} className="group-hover:translate-y-[44px] group-focus:translate-y-[44px]" />
      <rect x="22" y="54" width="54" height="38" rx="7" fill={W} />
      <rect x="84" y="54" width="54" height="38" rx="7" fill={R} className="group-hover:opacity-0 group-focus:opacity-0" />
    </>
  ),
  'Responsive dizayn': (
    <g fill={P} stroke={W} strokeWidth="3">
      <rect x="8" y="14" width="92" height="64" rx="7" />
      <path d="M40 90h28M54 78v12" />
      <rect x="92" y="34" width="38" height="56" rx="6" />
      <rect x="128" y="50" width="24" height="42" rx="5" />
      <path d="M18 26h50M100 45h22M133 59h14" stroke={B} strokeWidth="6" strokeLinecap="round" />
    </g>
  ),
  'CSS animatsiya': (
    <>
      <path d="M44 50h72" stroke={W} strokeWidth="3" strokeLinecap="round" strokeDasharray="2 9" />
      <circle cx="44" cy="50" r="17" fill={B} className="moving" />
    </>
  ),
  // komponentlar daraxti: bitta ota, uchta bola
  'React.js': (
    <>
      <path d="M80 34v16M30 66V50h100v16M80 50v16" fill="none" stroke={W} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="54" y="8" width="52" height="28" rx="8" fill={B} />
      <path d="M72 16l-6 6 6 6M88 16l6 6-6 6" fill="none" stroke={P} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="10" y="64" width="40" height="28" rx="8" fill={R} className="group-hover:translate-y-1.5 group-focus:translate-y-1.5" />
      <rect x="60" y="64" width="40" height="28" rx="8" fill={W} className="group-hover:translate-y-1.5 group-focus:translate-y-1.5" />
      <rect x="110" y="64" width="40" height="28" rx="8" fill={Y} className="group-hover:translate-y-1.5 group-focus:translate-y-1.5" />
    </>
  ),
  // klasslar tugmaga aylanadi
  'Tailwind CSS': (
    <>
      <g fill="none" stroke={W} strokeWidth="2.5">
        <rect x="6" y="8" width="62" height="22" rx="11" />
        <rect x="74" y="8" width="80" height="22" rx="11" />
      </g>
      <path d="M22 19h30M90 19h18M118 19h20" stroke={W} strokeWidth="6" strokeLinecap="round" />
      <path d="M80 38v10M75 44l5 5 5-5" fill="none" stroke={W} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="36" y="58" width="88" height="34" rx="6" fill={B} className="group-hover:[rx:17px] group-focus:[rx:17px]" />
      <path d="M62 75h36" stroke={P} strokeWidth="6" strokeLinecap="round" />
    </>
  ),
}

const other = (
  <>
    <circle cx="80" cy="50" r="34" fill={R} />
    <path d="M68 38L56 50l12 12M92 38l12 12-12 12" fill="none" stroke={W} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-125 group-focus:scale-125" />
  </>
)

export default function Demo({ name }) {
  return (
    <svg viewBox="0 0 160 100" aria-hidden="true" className="demo w-full overflow-visible">
      {demos[name] ?? other}
    </svg>
  )
}
