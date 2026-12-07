# Rapport de recette (7 décembre 2026)

Outil : Playwright 1.65 (Chrome, rendu WebGL logiciel SwiftShader), script `tools/recette.mjs`, build de production (`next build && next start`).
Périmètre : 14 pages × 5 largeurs (1920, 1440, 768, 390, 360) = 70 passages, plus le tunnel de commande complet à 390 px.
Données brutes : `docs/recette/recette.json`. Captures : `docs/recette/captures/`.

## Résultats par largeur

| Largeur | Pages | Débordement horizontal | Erreurs console | CTA Commander visible | Chargement moyen |
|---|---|---|---|---|---|
| 1920 px | 14 | 0 | 0 | 14/14 | 740 ms |
| 1440 px | 14 | 0 | 0 | 14/14 | 719 ms |
| 768 px | 14 | 0 | 0 | 14/14 | 672 ms |
| 390 px | 14 | 0 | 0 | 13/14 | 645 ms |
| 360 px | 14 | 0 | 0 | 13/14 | 651 ms |

Sur mobile, la seule page sans barre « Commander » est `/commander` elle-même : la barre y est masquée volontairement, le tunnel occupant l'écran.

## Tunnel de commande (390 px)

OK, de bout en bout : choix du restaurant → livraison/retrait → carte → personnalisation → panier latéral → panier → validation (créneau, coordonnées, paiement simulé) → confirmation avec suivi animé. Le paiement et l'envoi sont simulés par l'adaptateur `mock` de l'OrderingProvider.

## Défauts corrigés pendant la recette

- Pizza 3D trop grande et trop frontale, chevauchant le texte en scènes 2 et 5 : échelle, inclinaison et position revues par scène.
- Vapeur mal placée : rattachée à la pizza, opacité réduite.
- Fils de fromage rigides : courbes affaissées.
- Hero mobile : la pizza recouvrait le titre ; repositionnement + dégradé bas.
- Avertissement GSAP « target not found » sur la scène 1 : sélecteur corrigé.
- Images produit manquantes affichées cassées : repli automatique sur le visuel pizza (`SafeImage`).
- `new Date()` refusé au prérendu Next 16 dans le pied de page : année fixée.

## Points ouverts

- **Visuels non encore générés** (seules erreurs réseau restantes, toutes des 404 d'images) : ingrédients flottants (basilic, tomate, pepperoni, mozzarella, champignon, olive, piment, oignon) et photos produits (Dream's, BBQ, Burger, Tikka, 4 fromages, Orientale, Végé, Chèvre-miel, Truffe, desserts, boissons). Le site les remplace proprement en attendant ; génération bloquée par l'accès AI Gateway.
- LCP non mesurable de façon fiable en rendu logiciel headless (WebGL SwiftShader) : à mesurer sur la preview Vercel avec un vrai GPU (Lighthouse mobile).
- Restaurants de Bray-sur-Seine, Guignes et Dammarie-les-Lys : adresses à confirmer, marqués « démo ».
