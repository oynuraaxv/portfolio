// Bosh sahna, qo‘lda chizilgan. Yorug‘lik chapdagi chiroqdan tushadi, soyalar o‘ngda.
const C = {
  wine: '#47122f',
  night: '#2b0a1d',
  berry: '#a1285a',
  berryDark: '#7c1a44',
  butter: '#ffd36e',
  blush: '#fcebec',
  knit: '#fff4ef',
  knitShade: '#efc9cc',
  leaf: '#4f7560',
  leafDark: '#37584a',
}

// monitordagi kod: [matn, rang, chekinish]
const code = [
  ['.sahifa {', C.butter, 0],
  ['display: grid;', C.blush, 1],
  ['gap: 24px;', C.blush, 1],
  ['}', C.butter, 0],
  ['.karta {', C.butter, 0],
  ['border-radius: 28px;', '#f4a6c0', 1],
  ['background: #ffd36e;', '#f4a6c0', 1],
  ['}', C.butter, 0],
]

const later = (s) => ({ animationDelay: `${s}s` })

export default function Scene({ label, className }) {
  return (
    <svg viewBox="0 8 1000 892" preserveAspectRatio="xMaxYMax meet" role="img" aria-label={label} className={`overflow-visible ${className}`}>
      {/* devordagi soyalar */}
      <g fill={C.wine} opacity=".09">
        <path d="M494 604V316a235 235 0 0 1 468-6v294z" />
        <rect x="134" y="244" width="440" height="296" rx="24" />
        <path d="M208 162h250v18H208z" />
      </g>

      {/* kamar shaklidagi deraza */}
      <g>
        <path d="M470 640V300a235 235 0 0 1 470 0v340z" fill={C.blush} />
        <path d="M492 640V300a213 213 0 0 1 426 0v340z" fill="#ffdf9c" />
        <circle cx="822" cy="262" r="54" fill="#fff0c2" />
        <path d="M492 470c70-62 130-58 196-14 66-58 150-66 230-10v194H492z" fill="#ff9e8a" />
        <path d="M492 540c96-52 180-30 250 10 56-34 116-36 176-12v102H492z" fill="#d9657f" />
        <path d="M705 87v553M492 318h426" stroke={C.blush} strokeWidth="13" />
      </g>

      {/* stol (o‘ngda ekran chetigacha) */}
      <path d="M0 604h2400v30H0z" fill={C.berry} />
      <path d="M0 634h2400v18H0z" fill={C.berryDark} />
      <path d="M46 652h34l-8 260H56z" fill={C.berryDark} />

      {/* stol ustidagi soyalar */}
      <g fill={C.wine} opacity=".25">
        <ellipse cx="354" cy="607" rx="96" ry="7" />
        <ellipse cx="190" cy="607" rx="40" ry="5" />
        <ellipse cx="964" cy="606" rx="46" ry="5" />
      </g>

      {/* chiroq nuri */}
      <path d="M86 196l62-42 250 450H16z" fill={C.butter} opacity=".22" />

      {/* devordagi tokcha: kitoblar va osilgan o‘simlik */}
      <g>
        <path d="M196 148h250v14H196z" fill={C.berry} />
        <path d="M222 162v22l26-22zM420 162v22l-26-22z" fill={C.berryDark} />
        <path d="M214 80h24v68h-24z" fill={C.wine} />
        <path d="M242 94h18v54h-18z" fill={C.blush} />
        <path d="M264 74h28v74h-28z" fill="#d9657f" />
        <path d="M300 92l20-6 17 60-20 6z" fill={C.butter} />
        <path d="M370 112h52l-7 36h-38z" fill="#ff9e8a" />
        <g fill={C.leaf}>
          <path d="M392 112c-26-4-38-20-36-40 22 2 36 16 36 40z" />
          <path d="M396 112c-2-30 10-46 30-52 6 22-4 44-30 52z" fill={C.leafDark} />
        </g>
        <path d="M416 118c30 4 22 44 36 70" fill="none" stroke={C.leafDark} strokeWidth="4" strokeLinecap="round" />
        <g fill={C.leaf}>
          <ellipse cx="438" cy="137" rx="12" ry="7" transform="rotate(35 438 137)" />
          <ellipse cx="434" cy="165" rx="12" ry="7" transform="rotate(-30 434 165)" />
          <ellipse cx="460" cy="180" rx="12" ry="7" transform="rotate(40 460 180)" />
        </g>
      </g>

      {/* monitor */}
      <path d="M305 514h50l10 84h-70z" fill={C.wine} />
      <ellipse cx="330" cy="603" rx="92" ry="11" fill={C.wine} />
      <rect x="112" y="226" width="440" height="296" rx="24" fill={C.wine} />
      <rect x="126" y="240" width="412" height="264" rx="12" fill={C.night} />
      <g fontFamily="'Fira Code', monospace" fontSize="14.5">
        {code.map(([text, fill, indent], i) => (
          <text key={i} x={144 + indent * 17} y={278 + i * 27} fill={fill} className="typed" style={later(0.4 + i * 0.32)}>
            {text}
          </text>
        ))}
      </g>
      {/* paydo bo‘layotgan sahifa */}
      <rect x="350" y="254" width="174" height="236" rx="10" fill={C.blush} />
      <g className="built" style={later(1.1)}>
        <circle cx="368" cy="272" r="7" fill={C.berry} />
        <path d="M448 272h20M478 272h28" stroke={C.wine} strokeWidth="5" strokeLinecap="round" />
      </g>
      <g className="built" style={later(1.8)}>
        <rect x="364" y="294" width="102" height="13" rx="6" fill={C.wine} />
        <rect x="364" y="313" width="74" height="13" rx="6" fill={C.wine} />
        <rect x="364" y="336" width="48" height="18" rx="9" fill={C.berry} />
      </g>
      <g className="built" style={later(2.5)}>
        <rect x="364" y="368" width="146" height="66" rx="20" fill={C.butter} />
        <path d="M376 434c18-44 44-46 62-14 16-26 42-28 62 14z" fill="#d9657f" />
      </g>
      <g className="built" style={later(3.1)}>
        <rect x="364" y="444" width="68" height="34" rx="12" fill="#e8a9b3" />
        <rect x="442" y="444" width="68" height="34" rx="12" fill="#e8a9b3" />
      </g>

      {/* chiroq: monitor ustidan yoritadi */}
      <ellipse cx="50" cy="603" rx="44" ry="10" fill={C.night} />
      <path d="M50 600L22 384l52-200" fill="none" stroke={C.night} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="22" cy="384" r="11" fill={C.berry} />
      <path d="M62 160c30-30 78-22 86 14l-86 56c-22-18-22-48 0-70z" fill={C.butter} />
      <path d="M112 147c20 2 33 11 36 27l-40 26c10-18 12-36 4-53z" fill="#eab14a" />

      {/* finjon */}
      <path d="M186 558c26-4 30 30 2 30" fill="none" stroke={C.blush} strokeWidth="9" />
      <path d="M140 546h52v42a16 16 0 0 1-16 16h-20a16 16 0 0 1-16-16z" fill={C.blush} />
      <path d="M176 546h16v42a16 16 0 0 1-16 16h-8c6-4 8-10 8-16z" fill={C.knitShade} />
      <path d="M154 534c-7-8 7-13 0-22M174 534c-7-8 7-13 0-22" fill="none" stroke={C.blush} strokeWidth="5" strokeLinecap="round" />

      {/* o‘simlik */}
      <g>
        <path d="M938 548c-6-80-40-120-84-132 8 54 36 96 84 132z" fill={C.leaf} />
        <path d="M942 548c-22-96 0-154 30-184 24 52 14 122-30 184z" fill={C.leafDark} />
        <path d="M946 550c14-74 50-104 94-108-10 52-44 92-94 108z" fill={C.leaf} />
        <path d="M904 542h82l-12 62h-58z" fill="#ff9e8a" />
        <path d="M958 542h28l-12 62h-22z" fill="#d9657f" />
      </g>

      {/* klaviatura */}
      <path d="M252 586h206l20 20H238z" fill={C.blush} />
      <path d="M238 606h240v8H238z" fill={C.knitShade} />
      <path d="M262 592h188M254 600h208" stroke="#d99aa8" strokeWidth="4" strokeDasharray="11 4" />

      {/* sichqoncha */}
      <ellipse cx="528" cy="607" rx="34" ry="5" fill={C.wine} opacity=".25" />
      <path d="M500 606c0-20 14-28 30-28s28 10 28 28z" fill={C.blush} />
      <path d="M536 578c14 2 22 12 22 28h-16c2-12 0-20-6-28z" fill={C.knitShade} />

      {/* kitoblar ustidagi quloqchin */}
      <ellipse cx="730" cy="607" rx="122" ry="6" fill={C.wine} opacity=".25" />
      <rect x="622" y="574" width="214" height="30" rx="5" fill={C.wine} />
      <path d="M640 580h196v18H640z" fill={C.blush} />
      <rect x="636" y="546" width="186" height="28" rx="5" fill="#ff9e8a" />
      <path d="M636 552h170v16H636z" fill={C.knit} />
      <rect x="628" y="520" width="196" height="26" rx="5" fill={C.berryDark} />
      <path d="M650 526v14M660 526v14" stroke={C.butter} strokeWidth="4" strokeLinecap="round" />
      <path d="M666 470c-8-92 22-128 62-128s70 36 62 128" fill="none" stroke={C.berry} strokeWidth="17" strokeLinecap="round" />
      <path d="M676 398c8-28 24-42 48-44" fill="none" stroke="#cf4c80" strokeWidth="6" strokeLinecap="round" />
      <rect x="640" y="436" width="44" height="84" rx="21" fill={C.berryDark} />
      <rect x="662" y="442" width="26" height="72" rx="13" fill="#cf4c80" />
      <rect x="772" y="436" width="44" height="84" rx="21" fill={C.berryDark} />
      <rect x="768" y="442" width="26" height="72" rx="13" fill={C.berry} />

      {/* stol tortmalari */}
      <path d="M676 652h250v260H676z" fill={C.berryDark} />
      <path d="M676 652h250v14H676z" fill={C.wine} opacity=".35" />
      <g fill={C.berry}>
        <rect x="692" y="680" width="218" height="88" rx="8" />
        <rect x="692" y="782" width="218" height="140" rx="8" />
      </g>
      <path d="M776 722h50M776 828h50" stroke={C.butter} strokeWidth="9" strokeLinecap="round" />

      {/* stul: orqadan */}
      <path d="M352 820h36v92h-36z" fill={C.night} />
      <rect x="244" y="672" width="252" height="168" rx="46" fill={C.knitShade} />
      <path d="M290 672h160a46 46 0 0 1 46 46v76a46 46 0 0 1-46 46h-34c30-50 34-116 14-168z" fill="#d99aa8" />
      <path d="M272 742c2-26 14-40 40-42" fill="none" stroke={C.knit} strokeWidth="8" strokeLinecap="round" />
      <path d="M226 878c0-14 10-22 24-22h240c14 0 24 8 24 22v34H226z" fill={C.knitShade} />
      <path d="M430 856h60c14 0 24 8 24 22v34h-90z" fill="#d99aa8" />
    </svg>
  )
}
