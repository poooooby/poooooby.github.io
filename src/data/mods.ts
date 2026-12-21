// Everything the page knows about the mods.
//
// Versions, downloads, release dates and download links come from the Wooble Mod Index's feed
// (rebuilt there every night), read when this site builds. The words and pictures that sell each
// mod live here, in EXTRAS, keyed by the mod's manifest id. A mod the index gains that EXTRAS
// does not know yet still shows up, with the index's own summary and thumbnail.

import snapshot from "./feed-snapshot.json";
import media from "./media.json";

const FEED = "https://poooooby.github.io/wooble-mod-index/data/index.json";
const INDEX_SITE = "https://poooooby.github.io/wooble-mod-index/";

export type Game = { id: string; name: string; gen: 1 | 2 | 3; color: string };

// The eleven cartridges, in release order, each in its box-art colour.
export const GAMES: Game[] = [
  { id: "red", name: "Red", gen: 1, color: "#e8443a" },
  { id: "blue", name: "Blue", gen: 1, color: "#3f6fe0" },
  { id: "yellow", name: "Yellow", gen: 1, color: "#f5cf2e" },
  { id: "gold", name: "Gold", gen: 2, color: "#d6a93a" },
  { id: "silver", name: "Silver", gen: 2, color: "#b8c2d6" },
  { id: "crystal", name: "Crystal", gen: 2, color: "#6fd3ee" },
  { id: "ruby", name: "Ruby", gen: 3, color: "#e0245e" },
  { id: "sapphire", name: "Sapphire", gen: 3, color: "#2f63d8" },
  { id: "firered", name: "FireRed", gen: 3, color: "#ff6b3d" },
  { id: "leafgreen", name: "LeafGreen", gen: 3, color: "#5fcf6a" },
  { id: "emerald", name: "Emerald", gen: 3, color: "#2fcf8a" },
];

export type Media =
  | { name: string; kind: "image"; alt: string; src: string; small: string; w: number; h: number }
  | { name: string; kind: "video"; alt: string; video: string; poster: string; small: string; w: number; h: number; duration: number };

type Extra = {
  role?: string; // the Suite's four: what each one brings
  pitch: string;
  highlights: string[];
  note?: string; // credit line, where a mod grew from someone else's
  accent: string;
  links?: { label: string; href: string }[];
};

export const SUITE = ["national_dex_gen3", "g9-battle-sprites-gen3", "modern_spawns", "gen3-hd-sprites"];
export const MORE = ["wilds_of_hoenn", "max_raids", "woob_os", "vivid_worlds_og", "play_nav", "TERRARIUM", "cleaner_mod_options"];

const EXTRAS: Record<string, Extra> = {
  national_dex_gen3: {
    role: "The Pokémon",
    pitch: "Every Pokémon each game is missing, up to Pecharunt, with today's moves, abilities, items and the Fairy type.",
    highlights: [
      "Mega Evolution, Z-Moves and Terastallization, with full cut-in scenes",
      "Regional and changing forms, from Alolan Vulpix to Furfrou's trims",
      "Vending machines, held items, new TMs and modern move animations",
    ],
    accent: "#ff4f8b",
    links: [{ label: "Online Pokédex", href: "https://poooooby.github.io/national_dex_gen3/pokedex/" }],
  },
  "g9-battle-sprites-gen3": {
    role: "The art",
    pitch: "Animated, true-colour sprites for all 1025 Pokémon, front and back, normal and shiny.",
    highlights: [
      "Regional, alternate and battle forms, down to all 28 Unown",
      "Animated trainers, and HGSS-style VS screens in FireRed and LeafGreen",
      "Your Pokémon can face the foe front-on in every game",
    ],
    note: "Based on g9-battle-sprites by tectorifter.",
    accent: "#ffd447",
  },
  modern_spawns: {
    role: "The wild",
    pitch: "Every route, cave and lake in Kanto, Johto and Hoenn gets Pokémon from Generations 1 to 9, picked to fit the place.",
    highlights: [
      "A seed per save: share it and a friend meets the same wild",
      "Day and night rosters, modern trainer teams and rare legendaries",
      "Every first stage in your range lives somewhere, at a fair chance",
    ],
    accent: "#22e0c4",
    links: [{ label: "Spawn finder", href: "https://poooooby.github.io/national_dex_gen3/spawns/" }],
  },
  "gen3-hd-sprites": {
    role: "The view",
    pitch: "Sharp Pokémon at your screen's full resolution, battles that fit any screen, and battles set in a 3D world.",
    highlights: [
      "Battles fill widescreen windows and phones held upright",
      "The camera swoops down and you fight where you stand, in 3D",
      "Pokémon at their real sizes: a Wailord towers over a Pikachu",
    ],
    accent: "#4aa8ff",
  },
  wilds_of_hoenn: {
    pitch: "The tall grass is alive. Wild Pokémon roam the overworld of FireRed to Emerald, and your partner walks, battles and forages beside you.",
    highlights: ["Walk onto a wild Pokémon to battle it", "Skittish ones flee, territorial ones chase", "Your partner digs up items as you walk"],
    accent: "#5fcf6a",
  },
  max_raids: {
    pitch: "Sword and Shield's Max Raid Battles in 3D, in a den on every route, with Gigantamax raids and Dynamax in your own big battles.",
    highlights: ["1★ to 5★ raids that grow with your badges", "37 Gigantamax Pokémon behind purple beams"],
    accent: "#ff3d6e",
  },
  woob_os: {
    pitch: "The PC as a modern desktop: Boxes you can drag, a rebuilt Pokédex, a 3D map with GPS, and the game's own screens in frosted glass.",
    highlights: ["A 3D Town Map that traces the way", "WoobPad: the desktop as a tablet"],
    accent: "#a98bff",
  },
  vivid_worlds_og: {
    pitch: "Kanto and Johto come alive: wild Pokémon in the overworld of Red to Crystal, and a partner that battles and digs up treasure.",
    highlights: ["Shinies you can spot in the grass", "Raikou, Entei and Suicune roam the routes"],
    accent: "#f5cf2e",
  },
  play_nav: {
    pitch: "Pokémon-Amie and Super Training on a DS-style touch screen. Pet, feed and play with your Pokémon, and train its EVs.",
    highlights: ["Minigames and a 3D training stadium"],
    accent: "#ff9d3d",
  },
  TERRARIUM: {
    pitch: "Kanto as a little world under glass: Red, Blue and Yellow's overworld as a living 3D diorama with its own weather and hours.",
    highlights: ["Day and night, rain, snow and fireflies"],
    note: "Wooble's English fork of BrenoBertucci's Terrarium, built on Dramatic Shape's voxel mod.",
    accent: "#7fd3a8",
  },
  cleaner_mod_options: {
    pitch: "A tidier in-game mod list: hide switched-off mods and mods for other games.",
    highlights: [],
    accent: "#94a0cf",
  },
};

type FeedMod = {
  id: string;
  title: string;
  summary: string;
  repo: string;
  thumbnail?: string;
  games: string[];
  version: string;
  latest?: { published_at: string; zip?: { url: string; size: number } };
  first_release?: string;
  downloads?: { total: number; as_of: string };
};
type FeedCart = {
  id: string;
  base: string;
  version: string;
  mods: { id: string }[];
  latest?: { published_at: string; zip?: { url: string } };
  downloads?: { total: number };
};
type Feed = { generated_at: string; mods: FeedMod[]; carts?: FeedCart[] };

async function loadFeed(): Promise<Feed> {
  try {
    const res = await fetch(FEED, { signal: AbortSignal.timeout(15000) });
    if (res.ok) return (await res.json()) as Feed;
    console.warn(`[mods] feed answered ${res.status}; using the snapshot`);
  } catch (e) {
    console.warn(`[mods] feed unreachable (${(e as Error).message}); using the snapshot`);
  }
  return snapshot as Feed;
}

export type Mod = {
  id: string;
  title: string;
  summary: string;
  pitch: string;
  role?: string;
  highlights: string[];
  note?: string;
  accent: string;
  links: { label: string; href: string }[];
  repo: string;
  version: string;
  updated?: string;
  zip?: string;
  downloads: number;
  games: Game[];
  gens: number[];
  media: Media[];
  cover?: Media;
};

function gamesOf(list: string[]): Game[] {
  if (list.includes("all")) return GAMES;
  const gens = new Set(list.map((g) => Number(g.replace("gen", ""))));
  return GAMES.filter((g) => gens.has(g.gen));
}

// Wooble's carts: one per game, a standard cart and a (DS) one, from the same feed.
export const CARTS_REPO = "poooooby/wooble-carts";

export type Cart = {
  game: Game;
  label?: Media;
  standard?: string; // download link
  ds?: string;
  mods: number; // how many mods the standard cart brings
};

function cartsOf(feed: Feed) {
  const rows = feed.carts ?? [];
  const labels = (media as Record<string, Media[]>).carts ?? [];
  const carts: Cart[] = GAMES.map((game) => {
    const std = rows.find((c) => c.base === game.id && !c.id.endsWith("_ds"));
    const ds = rows.find((c) => c.base === game.id && c.id.endsWith("_ds"));
    return {
      game,
      label: labels.find((m) => m.name === game.id),
      standard: std?.latest?.zip?.url,
      ds: ds?.latest?.zip?.url,
      mods: std?.mods.length ?? 0,
    };
  }).filter((c) => c.standard || c.ds);
  return {
    carts,
    count: rows.length,
    version: rows[0]?.version,
    updated: rows[0]?.latest?.published_at,
    downloads: rows.reduce((n, c) => n + (c.downloads?.total ?? 0), 0),
    banner: labels.find((m) => m.name === "banner"),
  };
}

export async function loadMods() {
  const feed = await loadFeed();
  const byId = new Map(feed.mods.map((m) => [m.id, m]));
  const mediaOf = media as Record<string, Media[]>;

  const build = (f: FeedMod): Mod => {
    const x = EXTRAS[f.id];
    const games = gamesOf(f.games);
    let shots = mediaOf[f.id] || [];
    if (!shots.length && f.thumbnail) {
      const src = new URL(f.thumbnail, INDEX_SITE).href;
      shots = [{ name: "thumb", kind: "image", alt: f.title, src, small: src, w: 512, h: 512 }];
    }
    return {
      id: f.id,
      title: f.title,
      summary: f.summary,
      pitch: x?.pitch ?? f.summary,
      role: x?.role,
      highlights: x?.highlights ?? [],
      note: x?.note,
      accent: x?.accent ?? "#94a0cf",
      links: x?.links ?? [],
      repo: f.repo,
      version: f.version,
      updated: f.latest?.published_at,
      zip: f.latest?.zip?.url,
      downloads: f.downloads?.total ?? 0,
      games,
      gens: [...new Set(games.map((g) => g.gen))],
      media: shots,
      cover: shots.find((s) => s.kind === "video") ?? shots[0],
    };
  };

  const pick = (ids: string[]) => ids.map((id) => byId.get(id)).filter((m): m is FeedMod => !!m).map(build);
  const suite = pick(SUITE);
  const known = new Set([...SUITE, ...MORE]);
  const more = [...pick(MORE), ...feed.mods.filter((m) => !known.has(m.id)).map(build)];
  const all = [...suite, ...more];

  return {
    suite,
    more,
    all,
    carts: cartsOf(feed),
    asOf: feed.generated_at,
    downloads: all.reduce((n, m) => n + m.downloads, 0),
  };
}
