import { profile, hero, nav } from '../data.js'
import Scene from './Scene.jsx'

export default function Hero() {
  return (
    <header className="hero relative grid overflow-hidden bg-rose lg:h-[calc(100svh-var(--head))] lg:min-h-[34rem] lg:grid-cols-[minmax(0,1fr)_auto] lg:grid-rows-[minmax(0,1fr)]">
      <div className="relative z-10 flex items-center justify-center px-[var(--pad)] py-10">
        <div className="w-full max-w-[34rem]">
          <h1 className="text-[clamp(2.6rem,8vw,4.25rem)] leading-[1.02] font-semibold tracking-tight lg:text-[clamp(2.75rem,4.6vw,6.5rem)]">{hero.title}</h1>
          <p className="mt-5 max-w-[34ch] text-lg leading-relaxed lg:text-xl">
            {hero.lead} {profile.motto}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={`#${nav[0].id}`} className="btn btn-primary">
              {hero.play}
            </a>
            <a href="#aloqa" className="link py-2 font-semibold">
              {hero.write}
            </a>
          </div>
        </div>
      </div>

      {profile.photo ? (
        <img src={profile.photo} alt={profile.name} className="h-full min-h-0 w-full object-cover lg:w-[44vw]" />
      ) : (
        <Scene label={hero.art} className="aspect-[1000/892] w-full self-end lg:h-full lg:w-auto lg:max-w-[64vw]" />
      )}
    </header>
  )
}
