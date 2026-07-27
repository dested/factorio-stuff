// Every value here was read out of each render's own `mapshot.json` — the
// metadata file the mapshot mod writes next to the tile pyramid. Nothing is
// estimated. The maps themselves stay where they have always lived, on the
// dested.com CDN; this site only points at them.

const CDN = 'https://dested.com/factoriomaps'

export type FactorioMap = {
  /** directory name on the CDN — also the human name unless `title` overrides it */
  slug: string
  title: string
  /** the `savename` inside mapshot.json, when it disagrees with the folder */
  saveName?: string
  /** mapshot's content-addressed data directory (`d-xxxxxxxx`) */
  dataDir: string
  /** in-game ticks played; 60 ticks = 1 second */
  ticks: number
  /** map-generation seed. Two renders sharing a seed are the same world. */
  seed: number
  /** rendered world bounds, in tiles */
  world: { minX: number; minY: number; maxX: number; maxY: number }
  /** deepest zoom level in the pyramid */
  maxZoom: number
  /** train stations found at render time */
  stations: number
  /** zoom-0 tile grid — the whole map, as a handful of 1024px JPEGs */
  tiles: { x: [number, number]; y: [number, number] }
  blurb: string
}

export const GAME_VERSION = '2.0.66'

/** Mods that were loaded in every one of these saves. Quality-of-life only. */
export const LOADED_MODS = [
  'mapshot',
  'Bottleneck',
  'AutoGhostBuilder',
  'factoryplanner',
  'factory_organizer',
  'even-pickier-dollies',
  'TimeTools',
  'EditorExtensions',
  'flib',
]

export const MAPS: FactorioMap[] = [
  {
    slug: 'mew7',
    title: 'mew7',
    dataDir: 'd-401cb202',
    ticks: 23621792,
    seed: 471325796,
    world: { minX: -640, minY: -2112, maxX: 2464, maxY: 352 },
    maxZoom: 6,
    stations: 13,
    tiles: { x: [-1, 2], y: [-3, 0] },
    blurb:
      'The long one. Thirteen train stations across a rendered area three kilometres wide — the only save here with a rail network rather than a couple of ore runs.',
  },
  {
    slug: 'full112',
    title: 'full112',
    saveName: 'horse2',
    dataDir: 'd-da52ef23',
    ticks: 16284180,
    seed: 1102551206,
    world: { minX: -1248, minY: -1088, maxX: 1376, maxY: 1888 },
    maxZoom: 6,
    stations: 5,
    tiles: { x: [-2, 1], y: [-2, 1] },
    blurb:
      'The same run as horse, ten in-game minutes later, captured across the whole explored area instead of just the built-up column. Seven times the ground, the same factory.',
  },
  {
    slug: 'horse',
    title: 'horse',
    dataDir: 'd-50a32463',
    ticks: 16248102,
    seed: 1102551206,
    world: { minX: -384, minY: -128, maxX: 544, maxY: 1056 },
    maxZoom: 4,
    stations: 5,
    tiles: { x: [-1, 0], y: [-1, 1] },
    blurb:
      'The same world as full112, rendered ten in-game minutes earlier and cropped tight to the factory itself. A tall north-south spine rather than a sprawl.',
  },
  {
    slug: 'uranium from trains 5',
    title: 'uranium from trains 5',
    dataDir: 'd-55d1d1e9',
    ticks: 11995976,
    seed: 62498890,
    world: { minX: -608, minY: -352, maxX: 576, maxY: 544 },
    maxZoom: 6,
    stations: 2,
    tiles: { x: [-1, 0], y: [-1, 0] },
    blurb:
      'Fifth attempt at the same idea, and the name is the whole design brief: everything nuclear arrives by rail. Compact, dense, and the reason there were four earlier ones.',
  },
  {
    slug: 'mew15',
    title: 'mew15',
    dataDir: 'd-493e713a',
    ticks: 5763395,
    seed: 1119055526,
    world: { minX: -2208, minY: -704, maxX: -1248, maxY: 704 },
    maxZoom: 6,
    stations: 0,
    tiles: { x: [-3, -2], y: [-1, 0] },
    blurb:
      'Built a long way from spawn: the nearest corner of the render is still 1,248 tiles west of the origin. No train stations at all — everything here moves on belts.',
  },
  {
    slug: '33',
    title: '33',
    dataDir: 'd-882506d5',
    ticks: 5472910,
    seed: 2158851347,
    world: { minX: -1312, minY: -448, maxX: 480, maxY: 320 },
    maxZoom: 6,
    stations: 0,
    tiles: { x: [-2, 0], y: [-1, 0] },
    blurb:
      'Wide and shallow — 1,792 tiles across and only 768 deep, so it grew sideways rather than outward from a core. Same seed as 100gold, twice as far in.',
  },
  {
    slug: '100gold',
    title: '100gold',
    dataDir: 'd-708c6bb6',
    ticks: 2577669,
    seed: 2158851347,
    world: { minX: -1312, minY: -448, maxX: 320, maxY: 320 },
    maxZoom: 6,
    stations: 0,
    tiles: { x: [-2, 0], y: [-1, 0] },
    blurb:
      'The shortest run in the set at twelve hours, on the same seed as 33 — which makes it a fairly good before picture.',
  },
]

const TICKS_PER_HOUR = 60 * 60 * 60

export const hoursOf = (m: FactorioMap) => m.ticks / TICKS_PER_HOUR
export const widthOf = (m: FactorioMap) => m.world.maxX - m.world.minX
export const heightOf = (m: FactorioMap) => m.world.maxY - m.world.minY
/** Factorio's world unit is the chunk: 32×32 tiles. */
export const chunksOf = (m: FactorioMap) => Math.round((widthOf(m) / 32) * (heightOf(m) / 32))

export const viewerUrl = (m: FactorioMap) => `${CDN}/${encodeURIComponent(m.slug)}/`

export const tileUrl = (m: FactorioMap, x: number, y: number) =>
  `${CDN}/${encodeURIComponent(m.slug)}/${m.dataDir}/s1zoom_0/tile_${x}_${y}.jpg`

/** zoom-0 tiles in reading order, with the grid shape needed to lay them out. */
export function mosaic(m: FactorioMap) {
  const cols: number[] = []
  const rows: number[] = []
  for (let x = m.tiles.x[0]; x <= m.tiles.x[1]; x++) cols.push(x)
  for (let y = m.tiles.y[0]; y <= m.tiles.y[1]; y++) rows.push(y)
  return {
    cols: cols.length,
    rows: rows.length,
    tiles: rows.flatMap((y) => cols.map((x) => ({ x, y, url: tileUrl(m, x, y) }))),
  }
}

/** Renders sharing a seed are the same world, so hours must not be double-counted. */
export function totalHours(maps: FactorioMap[]): number {
  const longestPerWorld = new Map<number, number>()
  for (const m of maps) {
    longestPerWorld.set(m.seed, Math.max(longestPerWorld.get(m.seed) ?? 0, m.ticks))
  }
  const ticks = [...longestPerWorld.values()].reduce((a, b) => a + b, 0)
  return ticks / TICKS_PER_HOUR
}

export const worldCount = (maps: FactorioMap[]) => new Set(maps.map((m) => m.seed)).size

/** Largest single dimension in the set — the scale every footprint is drawn to. */
export const footprintScale = Math.max(...MAPS.flatMap((m) => [widthOf(m), heightOf(m)]))
