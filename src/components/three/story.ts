/**
 * Chorégraphie de la séquence au scroll : valeurs clés par scène, interpolées en douceur.
 * p = progression 0 → 1 sur toute la séquence (6 scènes).
 *
 * 1. Pizza signature · 2. Ingrédients qui se séparent · 3. Assemblage
 * 4. Passage au four · 5. Produit final (part qui se détache, fromage filant) · 6. Commander
 */
export type StoryState = {
  explode: number; // écartement des parts (0 = assemblée)
  lift: number; // part héroïne soulevée (fromage filant)
  ingredients: number; // ingrédients en suspension (0 = posés/invisibles, 1 = en orbite)
  oven: number; // intensité du four (lumière + braises)
  tilt: number; // inclinaison de la pizza vers la caméra (rad)
  camZ: number;
  camY: number;
  x: number; // décalage horizontal (laisse la place au texte)
  y: number;
  scale: number;
  steam: number;
};

// Une clé par scène, positionnée au centre de chaque sixième.
const KEYS: StoryState[] = [
  { explode: 0, lift: 0, ingredients: 0.35, oven: 0, tilt: 0.45, camZ: 5.4, camY: 2.2, x: 1.12, y: 0, scale: 0.72, steam: 0.6 },
  { explode: 0.75, lift: 0, ingredients: 1, oven: 0, tilt: 0.25, camZ: 6.4, camY: 2.6, x: 1.05, y: 0.1, scale: 0.662, steam: 0 },
  { explode: 0, lift: 0, ingredients: 0.15, oven: 0.1, tilt: 0.65, camZ: 5.6, camY: 3.4, x: -1.0, y: 0, scale: 0.72, steam: 0 },
  { explode: 0, lift: 0, ingredients: 0, oven: 1, tilt: 0.05, camZ: 6.2, camY: 1.6, x: 0.88, y: -0.15, scale: 0.612, steam: 0.4 },
  { explode: 0.12, lift: 1, ingredients: 0.2, oven: 0.25, tilt: 0.2, camZ: 4.6, camY: 1.9, x: -0.85, y: -0.1, scale: 0.756, steam: 1 },
  { explode: 0, lift: 0, ingredients: 0.5, oven: 0.15, tilt: 0.35, camZ: 5.8, camY: 2.4, x: 1.19, y: -0.05, scale: 0.648, steam: 0.7 },
];

const smooth = (t: number) => t * t * (3 - 2 * t);

export function sample(p: number, mobile = false): StoryState {
  const n = KEYS.length;
  const f = Math.min(n - 1, Math.max(0, p * n - 0.5));
  const i = Math.floor(f);
  const t = smooth(f - i);
  const a = KEYS[i];
  const b = KEYS[Math.min(n - 1, i + 1)];
  const out = {} as StoryState;
  (Object.keys(a) as (keyof StoryState)[]).forEach((k) => {
    out[k] = a[k] + (b[k] - a[k]) * t;
  });
  if (mobile) {
    // sur mobile la pizza reste centrée et un peu plus haute, le texte passe dessous
    out.x = 0;
    out.y += 1.15;
    out.scale *= 0.62;
    out.camZ += 0.9;
  }
  return out;
}

export const SCENES = 6;
