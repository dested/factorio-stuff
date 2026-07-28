// Mod copy. The `body`, `note` and `lineage` lines are written for this page;
// everything under `quote` and `blocks` is lifted from each repo's own README,
// which is where the design work is actually written down.

/** A two-column extract from a README: label on the left, what it means on the right. */
export type RosterBlock = {
  kind: 'roster'
  caption: string
  /** what the left column holds, e.g. 'Archetype' */
  head: [string, string]
  rows: [string, string][]
}

/** A code extract. `mark` highlights the one line the whole block is about. */
export type SnippetBlock = {
  kind: 'snippet'
  caption: string
  file: string
  lines: string[]
  mark: number
}

/** A measured before/after, drawn to scale against the larger value. */
export type DeltaBlock = {
  kind: 'delta'
  caption: string
  unit: string
  note: string
  before: { label: string; value: number }
  after: { label: string; value: number }
}

export type ReadmeBlock = RosterBlock | SnippetBlock | DeltaBlock

export type Mod = {
  name: string
  repo: string
  /** what it turns Factorio into, in one line */
  kicker: string
  body: string
  /** the one design idea worth stealing */
  note: string
  facts: string[]
  built: string
  /** second pass at an earlier idea */
  lineage?: string
  /** verbatim from the repo's README */
  quote: string
  blocks: ReadmeBlock[]
}

const gh = (repo: string) => `https://github.com/dested/${repo}`

export const MODS: Mod[] = [
  {
    name: 'Bulwark',
    repo: 'opus5-factorio-tower-defense',
    kicker: 'Tower defense for people who like belts',
    body: 'Thirty waves walk down four fixed lanes at a crashed ship. The towers are Factorio’s own turrets, which are cheap — so the difficulty curve is not what you can afford, it is whether you can keep four killboxes fed at once.',
    note: 'Ammunition is the health bar. Every wave announces its archetype, unit count and lanes before it lands, so you never lose to information you did not have.',
    facts: ['Factorio 2.1', '30 waves', '4 lanes', 'Lua'],
    built: 'July 2026',
    lineage: 'Second pass at the tower-defense idea, after Gauntlet TD.',
    quote:
      'What is actually scarce in Factorio is throughput. Two hundred rounds a minute arriving at four separate walls, forever, is not a purchase. It’s a base.',
    blocks: [
      {
        kind: 'roster',
        caption: 'Wave archetypes',
        head: ['Archetype', 'Character'],
        rows: [
          ['SWARM', 'Volume. Cheap chaff, wide frontage.'],
          ['HORDE', 'Everything at once, no specialty.'],
          ['VENOM', 'Spitters. They outrange walls and shoot the turrets rather than chew them.'],
          ['BLITZ', 'Shrikes — fast and thin — screening heavies behind them.'],
          ['IRONHIDE', 'Carapaces. 55% physical resistance and zero explosive resistance.'],
          ['TITAN', 'Every 5th wave. Boss units with 10× behemoth health.'],
        ],
      },
      {
        kind: 'delta',
        caption: 'The bug that made the whole game safe',
        unit: 'dps against the core',
        note: 'Flat damage reduction is subtracted before the percentage, so a 6-point flat reduction meant a small biter’s 7-damage bite landed for 0.75. An entire wave could chew on the hull for five minutes and lose. It reads like a balance opinion; it is arithmetic. Measured with an identical ten-biter harness either side of the fix.',
        before: { label: 'Flat + percent', value: 17.3 },
        after: { label: 'Percent only', value: 117.6 },
      },
    ],
  },
  {
    name: 'Bed Wars',
    repo: 'opus5-factorio-bedwars',
    kicker: 'Minecraft Bed Wars, with a void that actually kills you',
    body: 'Two islands float in a black starfield. Protect your bed, break theirs, and once a bed is gone that player stops respawning. Factorio’s water is impassable, so a normal water gap makes bridging a formality and falling impossible — which removes the two verbs the mode is built on.',
    note: 'The entire mod is one omission: take water’s collision mask and drop the `player` layer. Now you can walk into it, and knockback, bridging and falling all follow from the engine’s own rules.',
    facts: ['Factorio 2.1', 'Walkable void', '1v1', '~2,900 lines of Lua'],
    built: 'July 2026',
    lineage: 'Rebuild of the earlier Bed Wars scenario below.',
    quote:
      'Bed Wars is three verbs: farm, bridge, break the bed. Two of them only work because the void is lethal. So the whole port comes down to one question: can you make a hole in the floor?',
    blocks: [
      {
        kind: 'snippet',
        caption: 'The whole mod, in one omission',
        file: 'prototypes/tiles.lua',
        lines: [
          'collision_mask = {',
          '  layers = {',
          '    water_tile = true,',
          '    resource   = true,',
          '    item       = true,',
          '    doodad     = true,',
          '    floor      = true,',
          '    -- `player` deliberately absent: this is the entire mod',
          '  },',
          '}',
        ],
        mark: 7,
      },
      {
        kind: 'roster',
        caption: 'What the mask buys you, free, from the engine',
        head: ['Layer', 'Consequence'],
        rows: [
          ['no player', 'Characters walk straight out over it — you can fall.'],
          ['water_tile', 'Buildings still refuse to be placed there — no floating turrets.'],
          [
            'no ground_tile',
            'Wool is placeable on it, exactly the way landfill is placeable on water.',
          ],
          ['item', 'Dropped items cannot exist there, so loot never strands in the abyss.'],
        ],
      },
    ],
  },
  {
    name: 'Gauntlet TD',
    repo: 'factorio-tower-defense',
    kicker: 'Bloons-style co-op tower defense, inside Factorio',
    body: 'Biters pour out of a purple portal and march a serpentine stone path toward your rocket silo. They never fight back — every one that gets through costs the team a life. Seven tower families across three tiers, no ammo and no power, bought from a shared coin bank.',
    note: 'Eight enemy types with hard counters, so no single tower line wins: armored Tanks shrug off bullets, shielded Shades ignore lasers, and the Broodmother bursts into eight Broodlings when she dies.',
    facts: ['Factorio 2.1', '40 waves + endless', '7 tower families', 'Shared bank co-op'],
    built: 'July 2026',
    quote:
      'Built by Sal & son. True co-op: one shared bank, shared lives, anyone can buy, upgrade, sell or start waves.',
    blocks: [
      {
        kind: 'roster',
        caption: 'Tower families — three tiers each, no ammo, no power, no upkeep',
        head: ['Family', 'What it is for'],
        rows: [
          ['Gunner', 'Cheap fast bullets, the backbone.'],
          ['Zapper', 'Continuous laser beam.'],
          ['Frost Spire', 'Slows everything it hits, and stacks with kill zones.'],
          ['Cannon', 'Explosive splash, ignores armor.'],
          ['Sniper Nest', 'Map-crossing range, huge single shots.'],
          ['Flame Lobber', 'Firebombs that leave burning ground.'],
          ['Mint', 'Prints coins into the team bank every wave. Yes, it’s the banana farm.'],
        ],
      },
      {
        kind: 'roster',
        caption: 'Hard counters — so no single tower line wins',
        head: ['Enemy', 'What it invalidates'],
        rows: [
          ['Tank', 'Armored. Shrugs off bullets.'],
          ['Shade', 'Energy-shielded. Ignores lasers.'],
          ['Regenerator', 'Heals as it marches, so chip damage never finishes it.'],
          ['Broodmother', 'Bursts into eight Broodlings when she dies.'],
        ],
      },
    ],
  },
  {
    name: 'Bed Wars (first build)',
    repo: 'factorio-bed-wars',
    kicker: 'The same mode, with a computer opponent that actually plays it',
    body: 'A complete Bed Wars scenario: generators rain resources, shops sell everything, crafting is disabled, and gold and emerald islands sit between you and the other bed. Built for a dad and his son to play together.',
    note: 'Single-player is not a bot on rails. Rivet takes the empty island as a real character — it collects drops, shops at the prices you pay, bridges tile by tile, contests mid, retreats to resupply, and stops respawning when its bed falls.',
    facts: ['Factorio 2.1', 'AI opponent', 'Human 1v1', 'Lua'],
    built: 'July 2026',
    quote:
      'Everything between islands is open water — every path to the enemy is a bridge somebody chose to build, and bridges work both ways.',
    blocks: [
      {
        kind: 'roster',
        caption: 'The clock — so a stalemate still ends',
        head: ['Time', 'Event'],
        rows: [
          ['12:00', 'Emerald generators step up to Tier II.'],
          ['24:00', 'Emerald generators step up to Tier III.'],
          ['30:00', 'Sudden-death warning.'],
          ['32:00', 'All beds self-destruct. No more respawns.'],
          ['40:00', 'Draw.'],
        ],
      },
      {
        kind: 'roster',
        caption: 'Rivet — three skill tiers, independent of match pace',
        head: ['Tier', 'How it plays'],
        rows: [
          ['Rookie', 'Patient and readable. Slower reactions, imperfect bursts, modest gear.'],
          ['Rival', 'Balanced tactics. Strafes, heals, retreats, fortifies, pressures mid.'],
          ['Master', 'Fast, sharp, relentless. Tight aim and an emerald resupply loop.'],
        ],
      },
    ],
  },
]

export const MOD_URL = gh

export const SCRAP = {
  name: 'factorio-mcp-server',
  repo: 'factorio-mcp-server',
  url: gh('factorio-mcp-server'),
  body: 'An attempt at driving Factorio from an LLM over the Model Context Protocol. The README is two words long and completely accurate about how it went.',
  quote: 'this doesnt work lol',
  built: 'March 2025',
}
