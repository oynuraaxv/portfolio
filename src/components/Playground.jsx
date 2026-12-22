import { useState } from 'react'
import { playground as t } from '../data.js'
import { useCopy } from '../useCopy.js'

const same = (a, b) => Object.keys(a).every((k) => a[k] === b[k])

// Ko‘rsatiladigan matn va qo‘llanadigan uslub bitta manbadan: shu satrlar <style> ichiga yoziladi.
function rules(v) {
  const color = t.colors[v.color]
  return [
    {
      selector: '.namuna',
      lines: [
        ['display', 'flex'],
        ['flex-direction', 'column'],
        ['gap', `${v.gap}px`],
        ['padding', `${v.padding}px`],
        ['border-radius', `${v.radius}px`],
        ['background', color.bg],
        ['color', color.fg],
      ],
    },
    { selector: '.namuna h3', lines: [['font-weight', `${v.weight}`]] },
  ]
}

const toCss = (list) => list.map((r) => `${r.selector} {\n${r.lines.map(([k, val]) => `  ${k}: ${val};`).join('\n')}\n}`).join('\n\n')

export default function Playground() {
  const [value, setValue] = useState(t.start)
  const [status, copy] = useCopy()
  const list = rules(value)
  const css = toCss(list)
  const set = (key, v) => setValue((old) => ({ ...old, [key]: v }))

  return (
    <section id="sinov" className="section">
      <style>{css}</style>
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-3">
        <h2 className="title">{t.title}</h2>
        <p className="max-w-[52ch] text-muted">{t.text}</p>
      </div>

      {/* bitta asbob oynasi: yuqorida amallar, pastda kod, boshqaruv va natija */}
      <div className="mt-8 overflow-hidden rounded-3xl border border-line bg-white">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line bg-petal px-5 py-3">
          <span className="font-code text-sm">{t.file}</span>
          <p role="status" className="mr-auto text-sm font-semibold text-berry">
            {status === 'ok' ? t.copied : status === 'fail' ? t.copyFail : ''}
          </p>
          <button type="button" disabled={same(value, t.start)} onClick={() => setValue(t.start)} className="btn btn-line no-print">
            {t.reset}
          </button>
          <button type="button" data-copy onClick={() => copy(css)} className="btn btn-primary no-print">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
              <path d={status === 'ok' ? 'M5 12.5l4.5 4.5L19 7' : 'M9 9h11v11H9zM5 15H4V4h11v1'} />
            </svg>
            {t.copy}
          </button>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-[minmax(0,6fr)_minmax(0,6fr)_minmax(0,7fr)]">
          <pre data-css tabIndex="0" aria-label={t.file} className="on-dark overflow-x-auto bg-wine p-6 font-code text-[0.9rem] leading-[1.75] text-blush select-all focus-visible:-outline-offset-4">
            <code>
              {list.map((r, i) => (
                <span key={r.selector}>
                  {i > 0 && '\n\n'}
                  <span className="text-butter">{r.selector}</span>
                  {' {\n'}
                  {r.lines.map(([k, v]) => (
                    <span key={k}>
                      {'  '}
                      <span className="text-rose">{k}</span>: {v};{'\n'}
                    </span>
                  ))}
                  {'}'}
                </span>
              ))}
            </code>
          </pre>

          <form className="flex flex-col justify-between gap-5 p-6" onSubmit={(e) => e.preventDefault()}>
            <fieldset>
              <legend className="mb-3 font-semibold">{t.colorLabel}</legend>
              <div className="flex flex-wrap gap-4">
                {t.colors.map((c, i) => (
                  <label key={c.name} className="cursor-pointer text-center text-sm">
                    <input type="radio" name="color" checked={value.color === i} onChange={() => set('color', i)} className="peer sr-only" />
                    <span style={{ background: c.bg }} className="mx-auto block size-11 rounded-full border border-wine/30 ring-wine ring-offset-2 peer-checked:ring-2 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-berry" />
                    <span className="mt-2 block peer-checked:font-bold">{c.name}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {t.sliders.map((s) => (
              <label key={s.key} className="block">
                <span className="flex justify-between gap-3 text-[0.95rem] font-semibold">
                  {s.label}
                  <output className="font-code font-normal">
                    {value[s.key]}
                    {s.unit}
                  </output>
                </span>
                <input type="range" name={s.key} min={s.min} max={s.max} step={s.step} value={value[s.key]} onChange={(e) => set(s.key, Number(e.target.value))} className="mt-1 h-7 w-full cursor-pointer [accent-color:var(--color-berry)]" />
              </label>
            ))}

            <div role="group" aria-label={t.presetsLabel} className="flex flex-wrap items-center gap-3">
              <span aria-hidden="true" className="mr-1 text-[0.95rem] font-semibold">{t.presetsLabel}</span>
              {t.presets.map((p) => (
                <button key={p.name} type="button" data-preset aria-pressed={same(value, p.values)} onClick={() => setValue(p.values)} className="btn btn-line">
                  {p.name}
                </button>
              ))}
            </div>
          </form>

          <div className="grid min-h-80 place-items-center border-line p-6 [background-image:radial-gradient(var(--color-line)_1.2px,transparent_1.2px)] [background-size:20px_20px] max-xl:border-t lg:col-span-2 xl:col-span-1 xl:border-l">
            <div className="namuna w-full max-w-72 shadow-[0_18px_40px_-20px_rgba(71,18,47,0.5)]">
              <svg viewBox="0 0 64 64" aria-hidden="true" className="size-16">
                <circle cx="32" cy="32" r="32" fill="#9c2556" />
                <path d="M25 21L14 32l11 11M39 21l11 11-11 11" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <h3 className="text-4xl leading-none">{t.card.title}</h3>
              <p className="text-lg">{t.card.text}</p>
              <ul className="flex gap-2">
                {t.card.chips.map((c) => (
                  <li key={c} className="rounded-full border-[1.5px] border-current px-4 py-0.5 text-sm font-semibold">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
