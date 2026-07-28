import {
  GAME_VERSION,
  LOADED_MODS,
  MAPS,
  chunksOf,
  footprintScale,
  heightOf,
  hoursOf,
  mosaic,
  totalHours,
  viewerUrl,
  widthOf,
  worldCount,
  type FactorioMap,
} from '~/data/maps'
import {
  MODS,
  MOD_URL,
  SCRAP,
  type DeltaBlock,
  type Mod,
  type ReadmeBlock,
  type RosterBlock,
  type SnippetBlock,
} from '~/data/mods'

const num = (n: number) => n.toLocaleString('en-US')

/** Maps sharing a seed are the same world captured twice. */
const seedTwins = new Set(
  MAPS.filter((m) => MAPS.some((o) => o !== m && o.seed === m.seed)).map((m) => m.slug)
)

function Conveyor() {
  return <div className="conveyor" aria-hidden="true" />
}

function SectionHead({
  id,
  index,
  title,
  children,
}: {
  id: string
  index: string
  title: string
  children: React.ReactNode
}) {
  return (
    <div id={id} className="scroll-mt-20">
      <div className="flex items-center gap-4">
        <span className="text-signal font-mono text-xs tracking-[0.2em]">{index}</span>
        <div className="bg-line h-px flex-1" />
      </div>
      <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      <p className="text-muted mt-4 max-w-2xl leading-relaxed">{children}</p>
    </div>
  )
}

/**
 * Every map drawn inside the same dashed square, which represents the largest
 * dimension in the whole set. So the filled rectangle is a true-to-scale
 * comparison: mew7 fills it, 100gold barely touches the middle.
 */
function Footprint({ map }: { map: FactorioMap }) {
  const box = 64
  const w = (widthOf(map) / footprintScale) * box
  const h = (heightOf(map) / footprintScale) * box
  return (
    <svg viewBox="0 0 72 72" className="h-14 w-14 shrink-0" role="img" aria-label="Map footprint">
      <rect
        x="4"
        y="4"
        width={box}
        height={box}
        fill="none"
        stroke="var(--color-line-2)"
        strokeWidth="1"
        strokeDasharray="2 3"
      />
      <rect
        x={4 + (box - w) / 2}
        y={4 + (box - h) / 2}
        width={w}
        height={h}
        fill="var(--color-signal)"
        fillOpacity="0.18"
        stroke="var(--color-signal)"
        strokeWidth="1"
      />
    </svg>
  )
}

/**
 * The map's zoom-0 tiles, laid out in their real grid and fit (not cropped)
 * inside the card window — a tall save should look tall. Tiles come straight
 * from the CDN that has always served them and are lazy-loaded, so nothing
 * below the fold costs anything until it is scrolled to.
 */
function Mosaic({ map, windowAspect }: { map: FactorioMap; windowAspect: number }) {
  const { cols, rows, tiles } = mosaic(map)
  const aspect = cols / rows
  // Both dimensions resolve to a definite percentage of the window, so the 1fr
  // tracks (and the images filling them) have something to size against.
  const fit =
    aspect >= windowAspect
      ? { width: '100%', height: `${(windowAspect / aspect) * 100}%` }
      : { height: '100%', width: `${(aspect / windowAspect) * 100}%` }

  return (
    <div className="mosaic-window h-full w-full" style={{ aspectRatio: windowAspect }}>
      <div
        className="mosaic"
        style={{
          ...fit,
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gridTemplateRows: `repeat(${rows}, 1fr)`,
        }}>
        {tiles.map((t) => (
          <img
            key={`${t.x}_${t.y}`}
            src={t.url}
            alt=""
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        ))}
      </div>
    </div>
  )
}

/** Card windows follow each map's own tile grid, clamped so no card gets absurd.
 *  Inside the clamp the render fills the window edge to edge; outside it, the
 *  leftover is black, which is what the unexplored parts of the map look like. */
function windowAspectFor(map: FactorioMap): number {
  const { cols, rows } = mosaic(map)
  return Math.min(1.9, Math.max(0.85, cols / rows))
}

function Readout({ map }: { map: FactorioMap }) {
  return (
    <dl>
      <div className="readout">
        <dt>Played</dt>
        <dd>{Math.round(hoursOf(map))} h</dd>
      </div>
      <div className="readout">
        <dt>Extent</dt>
        <dd>
          {num(widthOf(map))} × {num(heightOf(map))} tiles
        </dd>
      </div>
      <div className="readout">
        <dt>Chunks</dt>
        <dd>{num(chunksOf(map))}</dd>
      </div>
      <div className="readout">
        <dt>Stations</dt>
        <dd>{map.stations === 0 ? 'none — belts' : map.stations}</dd>
      </div>
      <div className="readout">
        <dt>Zoom</dt>
        <dd>0 – {map.maxZoom}</dd>
      </div>
      <div className="readout">
        <dt>Seed</dt>
        <dd>{map.seed}</dd>
      </div>
    </dl>
  )
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="h-3 w-3" aria-hidden="true">
      <path
        d="M2 8h11M9 4l4 4-4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
      />
    </svg>
  )
}

function OpenLabel() {
  return (
    <span className="text-signal inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase">
      Open viewer
      <Arrow />
    </span>
  )
}

function FeatureMap({ map }: { map: FactorioMap }) {
  return (
    <a
      href={viewerUrl(map)}
      className="map-card panel group mt-10 grid gap-0 lg:grid-cols-[minmax(0,1fr)_380px]">
      <div className="border-line border-b lg:border-r lg:border-b-0">
        <Mosaic map={map} windowAspect={windowAspectFor(map)} />
      </div>
      <div className="flex flex-col gap-5 p-6 sm:p-8">
        <div>
          <p className="label text-signal">Largest build</p>
          <h3 className="mt-2 font-mono text-2xl font-semibold tracking-tight">{map.title}</h3>
        </div>
        <p className="text-muted text-sm leading-relaxed">{map.blurb}</p>
        <Readout map={map} />
        <div className="mt-auto flex items-end justify-between gap-4 pt-2">
          <Footprint map={map} />
          <OpenLabel />
        </div>
      </div>
    </a>
  )
}

function MapCard({ map }: { map: FactorioMap }) {
  return (
    <a href={viewerUrl(map)} className="map-card panel group flex flex-col">
      <div className="border-line border-b">
        <Mosaic map={map} windowAspect={windowAspectFor(map)} />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-mono text-lg font-semibold tracking-tight">{map.title}</h3>
          {map.saveName && (
            <span className="label mt-1.5 shrink-0 normal-case">save: {map.saveName}</span>
          )}
        </div>
        <p className="text-muted text-sm leading-relaxed">{map.blurb}</p>
        <Readout map={map} />
        <div className="mt-auto flex items-end justify-between gap-4 pt-2">
          <Footprint map={map} />
          <div className="flex flex-col items-end gap-2">
            {seedTwins.has(map.slug) && <span className="label">Shared world</span>}
            <OpenLabel />
          </div>
        </div>
      </div>
    </a>
  )
}

/** Label-and-meaning pairs lifted out of a README table or bullet list. */
function Roster({ block }: { block: RosterBlock }) {
  return (
    <div>
      <p className="label">{block.caption}</p>
      <dl className="border-line mt-4 border-t">
        <div className="spec-head">
          <dt>{block.head[0]}</dt>
          <dd>{block.head[1]}</dd>
        </div>
        {block.rows.map(([term, meaning]) => (
          <div key={term} className="spec">
            <dt>{term}</dt>
            <dd>{meaning}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function Snippet({ block }: { block: SnippetBlock }) {
  return (
    <div>
      <p className="label">{block.caption}</p>
      <pre className="snippet mt-4">
        <code>
          {block.lines.map((line, i) => (
            <span key={i} className={i === block.mark ? 'is-mark' : undefined}>
              {line || ' '}
            </span>
          ))}
        </code>
      </pre>
      <p className="text-muted mt-3 font-mono text-xs">{block.file}</p>
    </div>
  )
}

/** Two measured numbers drawn against the larger of the pair, so the gap is the point. */
function Delta({ block }: { block: DeltaBlock }) {
  const max = Math.max(block.before.value, block.after.value)
  const bars = [
    { ...block.before, tone: 'is-before' },
    { ...block.after, tone: 'is-after' },
  ]
  return (
    <div>
      <p className="label">{block.caption}</p>
      <div className="mt-4 flex flex-col gap-4">
        {bars.map((bar) => (
          <div key={bar.label}>
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-muted font-mono text-xs">{bar.label}</span>
              <span className="font-mono text-sm">{bar.value}</span>
            </div>
            <div className={`bar mt-2 ${bar.tone}`}>
              <span style={{ width: `${(bar.value / max) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
      <p className="text-muted mt-3 font-mono text-xs">{block.unit}</p>
      <p className="text-muted mt-4 text-sm leading-relaxed">{block.note}</p>
    </div>
  )
}

function Extract({ block }: { block: ReadmeBlock }) {
  if (block.kind === 'roster') return <Roster block={block} />
  if (block.kind === 'snippet') return <Snippet block={block} />
  return <Delta block={block} />
}

/**
 * One mod, full width: a masthead, the pitch beside the README's own words, then
 * the extracts from that README laid out side by side. The mods are the thing
 * Sal actually built, so they get the page's whole measure rather than a card.
 */
function ModRecord({ mod }: { mod: Mod }) {
  return (
    <article className="panel">
      <header className="border-line flex flex-wrap items-end justify-between gap-x-10 gap-y-6 border-b p-6 sm:p-8">
        <div className="min-w-0">
          <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">{mod.name}</h3>
          <p className="text-signal mt-3 font-mono text-sm sm:text-base">{mod.kicker}</p>
        </div>
        <div className="flex flex-col items-start gap-3 sm:items-end">
          <span className="label">{mod.built}</span>
          <ul className="flex flex-wrap gap-2 sm:justify-end">
            {mod.facts.map((f) => (
              <li
                key={f}
                className="border-line bg-panel-2 text-muted border px-2.5 py-1 font-mono text-xs">
                {f}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="border-line grid border-b lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="border-line flex flex-col gap-6 border-b p-6 sm:p-8 lg:border-r lg:border-b-0">
          <p className="text-lg leading-relaxed">{mod.body}</p>
          <div className="border-signal-dim border-l-2 pl-5">
            <p className="label">The idea</p>
            <p className="text-muted mt-2 leading-relaxed">{mod.note}</p>
          </div>
          {mod.lineage && <p className="label mt-auto normal-case">{mod.lineage}</p>}
        </div>
        <figure className="bg-panel-2 flex flex-col justify-center gap-5 p-6 sm:p-8">
          <blockquote className="text-data text-base leading-relaxed sm:text-lg">
            “{mod.quote}”
          </blockquote>
          <figcaption className="label">From the README</figcaption>
        </figure>
      </div>

      <div className="border-line grid lg:grid-cols-2">
        {mod.blocks.map((block, i) => (
          <div
            key={i}
            className={`border-line p-6 sm:p-8 ${i === 0 ? 'border-b lg:border-r lg:border-b-0' : ''}`}>
            <Extract block={block} />
          </div>
        ))}
      </div>

      <footer className="border-line flex flex-wrap items-center justify-between gap-4 border-t px-6 py-4 sm:px-8">
        <span className="text-muted font-mono text-xs">dested/{mod.repo}</span>
        <a
          href={MOD_URL(mod.repo)}
          className="text-signal hover:text-ink inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase transition-colors">
          Source
          <Arrow />
        </a>
      </footer>
    </article>
  )
}

export function HomePage() {
  const [feature, ...rest] = MAPS
  // Order follows the page: mods first, then the maps numbers, then the engine.
  const stats = [
    { value: MODS.length.toString(), unit: '', label: 'Mods built' },
    { value: Math.round(totalHours(MAPS)).toString(), unit: 'h', label: 'In-game time' },
    { value: MAPS.length.toString(), unit: '', label: 'Renders' },
    { value: worldCount(MAPS).toString(), unit: '', label: 'Distinct worlds' },
    { value: GAME_VERSION, unit: '', label: 'Engine' },
  ]

  return (
    <div id="top">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-16 pb-14 sm:px-8 sm:pt-24">
        <p className="label">Lua mods · mapshot renders · one dead experiment</p>
        <h1 className="mt-6 max-w-3xl text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-6xl">
          Everything I have built in Factorio.
        </h1>
        <p className="text-muted mt-6 max-w-2xl text-lg leading-relaxed">
          Four mods that turn the game into something else, seven rendered factories you can pan and
          zoom at full resolution, and one experiment whose README is an apology. Every number about
          the maps was read out of the save's own metadata, not estimated.
        </p>

        <dl className="border-line mt-12 grid grid-cols-2 border-t border-l sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((s) => (
            <div key={s.label} className="border-line border-r border-b px-5 py-5">
              {/* "2.0.66" at text-3xl is wider than a two-up cell on a 320px
                  screen, so the value steps down with the grid. */}
              <dd className="font-mono text-2xl leading-none font-semibold tracking-tight sm:text-3xl">
                {s.value}
                {s.unit && <span className="text-muted ml-1 text-base sm:text-lg">{s.unit}</span>}
              </dd>
              <dt className="label mt-3 block">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <Conveyor />

      {/* Mods */}
      <section className="mx-auto max-w-6xl px-5 pt-16 sm:px-8 sm:pt-20">
        <SectionHead id="mods" index="01" title="Mods and scenarios">
          Factorio ships a Lua API good enough to build a different game on top of it. Four attempts
          in two lineages — a tower defense and a Bed Wars — each built once, then rebuilt from
          scratch when the first version made it obvious what the design was actually about. The
          quotes and the tables below are lifted from each repo's own README, which is where the
          design arguments are written down.
        </SectionHead>

        <div className="mt-10 flex flex-col gap-12 sm:gap-16">
          {MODS.map((m) => (
            <ModRecord key={m.repo} mod={m} />
          ))}
        </div>
      </section>

      {/* Maps */}
      <section className="mx-auto max-w-6xl px-5 pt-24 sm:px-8">
        <SectionHead id="maps" index="02" title="The maps">
          Rendered with the mapshot mod, which walks a save and writes out a Leaflet tile pyramid —
          up to seven zoom levels of 1024px JPEGs per factory. They have been served from the
          dested.com CDN for years and still are; these cards are only the front door. Each preview
          is the real map at its most zoomed-out level, uncropped, so a tall save looks tall.
        </SectionHead>

        <FeatureMap map={feature} />

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {rest.map((m) => (
            <MapCard key={m.slug} map={m} />
          ))}
        </div>
      </section>

      {/* The rig */}
      <section className="mx-auto max-w-6xl px-5 pt-24 sm:px-8">
        <SectionHead id="rig" index="03" title="The rig">
          Every save above was running the same nine mods on the same engine build. All of them are
          quality-of-life or tooling — none change a recipe, so the factories are vanilla in every
          way that counts.
        </SectionHead>

        <div className="panel mt-10 flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:gap-10 sm:p-8">
          <div className="shrink-0">
            <p className="label">Engine</p>
            <p className="mt-2 font-mono text-2xl font-semibold tracking-tight">{GAME_VERSION}</p>
          </div>
          <div className="bg-line hidden w-px self-stretch sm:block" />
          <ul className="flex flex-wrap gap-2">
            {LOADED_MODS.map((m) => (
              <li
                key={m}
                className="border-line bg-panel-2 text-data border px-2.5 py-1 font-mono text-xs">
                {m}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Scrap */}
      <section className="mx-auto max-w-6xl px-5 pt-24 sm:px-8">
        <SectionHead id="scrap" index="04" title="Scrap heap">
          Not everything survives contact with the idea. This one gets a card because the README is
          the most honest thing in the whole inventory.
        </SectionHead>

        <div className="panel mt-10 overflow-hidden">
          <div className="hazard" />
          <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-10 sm:p-8">
            <div className="max-w-xl">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="font-mono text-xl font-semibold tracking-tight">{SCRAP.name}</h3>
                <span className="label">{SCRAP.built}</span>
              </div>
              <p className="text-muted mt-4 text-sm leading-relaxed">{SCRAP.body}</p>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-4 sm:items-end">
              <blockquote className="border-signal-dim border-l-2 pl-4 font-mono text-sm">
                “{SCRAP.quote}”
              </blockquote>
              <a
                href={SCRAP.url}
                className="text-signal hover:text-ink font-mono text-xs tracking-[0.14em] uppercase transition-colors">
                Source →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
