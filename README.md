# Dream's Pizza · maquette web premium

Maquette interactive (non publiée) du futur site de Dream's Pizza : vitrine multipage, pizza 3D au scroll,
parcours de commande simulé et point de branchement prêt pour le moteur de commande (Dishop ou équivalent).

> Maquette de démonstration. Les prix, recettes, horaires des restaurants non vérifiés et les avis affichés
> sont des **données de démo**, signalées comme telles dans l'interface (badge « Démo »).

## Lancer en local

```bash
npm install
npm run dev        # http://localhost:3000
# ou, version optimisée
npm run build && npm start
```

Node 20+ requis. Aucune variable d'environnement n'est nécessaire.

| Variable (optionnelle) | Effet |
|---|---|
| `NEXT_PUBLIC_ORDERING_PROVIDER` | Force un moteur de commande pour tout le site (`mock`, `dishop`, `livepepper`, `ordrafood`, `iframe`, `widget`). Par défaut : `mock` (simulation). |

## Stack

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · Three.js + React Three Fiber + Drei ·
GSAP + ScrollTrigger · Zustand (panier persistant). Une seule librairie d'animation (GSAP) ; le reste est en CSS.

## Pages

| Route | Rôle |
|---|---|
| `/` | Accueil national : hero 3D + histoire en 6 scènes au scroll, best-sellers, restaurants, avis, commande connectée |
| `/carte`, `/carte/pizzas`, `/carte/menus` | Carte complète, filtres pizzas, menus |
| `/offres` | Offres et fidélité |
| `/restaurants`, `/restaurants/[ville]` | Liste + carte schématique, fiche par restaurant (horaires, zones, contact) |
| `/commander` | Tunnel : restaurant → mode → carte → personnalisation → panier → créneau et coordonnées → validation simulée |
| `/livraison`, `/a-emporter` | Modes de commande |
| `/la-marque`, `/contact`, `/faq` | Marque, contact (+ mentions), questions fréquentes |

## Où trouver quoi

```
src/app/                     pages
src/components/three/        scène 3D (PizzaScene.tsx) et chorégraphie du scroll (story.ts)
src/components/home/         séquence d'accueil (PizzaStory.tsx) et sections
src/components/order/        panier, sélection du restaurant, personnalisation, fiche produit
src/ordering/                OrderingProvider + adaptateurs (Dishop, OrdraFood, LivePepper, iframe, widget, API)
src/lib/stores.ts            restaurants (+ moteur de commande par restaurant)
src/lib/products.ts          carte de démonstration
public/assets/               visuels optimisés (WebP), textures 3D, photos réelles
tools/                       génération et traitement des visuels, recette Playwright
docs/                        direction artistique, benchmark, licences, outils, connecteur, recette
```

## Documentation

- [Direction artistique](docs/direction-artistique.md)
- [Benchmark créatif](docs/benchmark.md)
- [Connecteur de commande (Dishop et autres)](docs/connecteur-commande.md)
- [Registre des licences et sources](docs/licences.md)
- [Outils réellement utilisés](docs/outils.md)
- [Rapport de recette](docs/recette/rapport.md) et captures dans `docs/recette/captures/`

## Recette

```bash
npm run build && npx next start -p 3100 &
node tools/recette.mjs http://localhost:3100 docs/recette
```
