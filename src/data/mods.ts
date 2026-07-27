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
  },
  {
    name: 'Bed Wars',
    repo: 'opus5-factorio-bedwars',
    kicker: 'Minecraft Bed Wars, with a void that actually kills you',
    body: 'Two islands float in a black starfield. Protect your bed, break theirs, and once a bed is gone that player stops respawning. Factorio’s water is impassable, so a normal water gap makes bridging a formality and falling impossible — which removes the two verbs the mode is built on.',
    note: 'The entire mod is one omission: take water’s collision mask and drop the `player` layer. Now you can walk into it, and knockback, bridging and falling all follow from the engine’s own rules.',
    facts: ['Factorio 2.1', 'Walkable void', '1v1', 'Lua'],
    built: 'July 2026',
    lineage: 'Rebuild of the earlier Bed Wars scenario below.',
  },
  {
    name: 'Gauntlet TD',
    repo: 'factorio-tower-defense',
    kicker: 'Bloons-style co-op tower defense, inside Factorio',
    body: 'Biters pour out of a purple portal and march a serpentine stone path toward your rocket silo. They never fight back — every one that gets through costs the team a life. Seven tower families across three tiers, no ammo and no power, bought from a shared coin bank.',
    note: 'Eight enemy types with hard counters, so no single tower line wins: armored Tanks shrug off bullets, shielded Shades ignore lasers, and the Broodmother bursts into eight Broodlings when she dies.',
    facts: ['Factorio 2.1', '40 waves + endless', '7 tower families', 'Shared bank co-op'],
    built: 'July 2026',
  },
  {
    name: 'Bed Wars (first build)',
    repo: 'factorio-bed-wars',
    kicker: 'The same mode, with a computer opponent that actually plays it',
    body: 'A complete Bed Wars scenario: generators rain resources, shops sell everything, crafting is disabled, and gold and emerald islands sit between you and the other bed. Built for a dad and his son to play together.',
    note: 'Single-player is not a bot on rails. Rivet takes the empty island as a real character — it collects drops, shops at the prices you pay, bridges tile by tile, contests mid, retreats to resupply, and stops respawning when its bed falls.',
    facts: ['Factorio 2.1', 'AI opponent', 'Human 1v1', 'Lua'],
    built: 'July 2026',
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
