# Registre des sources et licences

| Asset | Emplacement | Source | Licence / droits | Usage commercial |
|---|---|---|---|---|
| Logo Dream's (redessiné) | `src/components/ui/Logo.tsx` | Redessiné d'après l'enseigne, le flyer et la boîte (photos fournies) | Marque de Dream's Pizza | Oui pour le client. À remplacer par le fichier officiel |
| Photos réelles (salle, enseigne, pizzas) | `public/assets/img/reel-*.webp` | Fournies dans le projet (photos de restaurants) | **À confirmer** : auteur et droits de chaque photo (certaines semblent issues d'avis Google) | À valider par le client avant mise en ligne |
| Pizzas photoréalistes générées | `public/assets/products/pizza-*.webp`, `public/assets/textures/pizza-top*.webp` | Générées avec **Qwen-Image** (Space Hugging Face `mcp-tools/Qwen-Image`), détourées par `tools/process_assets.py` | Modèle sous licence Apache 2.0 ; images générées utilisables commercialement | Oui. Mentionner « visuel d'illustration » tant qu'il ne s'agit pas des vraies recettes |
| Ingrédients, desserts, boissons | `public/assets/ingredients/`, `public/assets/products/` | Même génération (si livrés) | Idem | Oui |
| Grain de farine | `public/assets/textures/grain.png` | Généré par script (bruit aléatoire) | Création originale | Oui |
| Vapeur, braises, fromage filant | Générés dans le code (canvas / géométrie) | Création originale | — | Oui |
| Anton | `src/assets/fonts/` | Google Fonts via @fontsource | SIL Open Font License 1.1 | Oui |
| Fraunces | `src/assets/fonts/` | Google Fonts via @fontsource | SIL Open Font License 1.1 | Oui |
| Manrope | `src/assets/fonts/` | Google Fonts via @fontsource | SIL Open Font License 1.1 | Oui |
| Icônes | `src/components/ui/Icon.tsx` | Dessinées pour la maquette | Création originale | Oui |
| Modèle 3D | Géométrie procédurale (`PizzaScene.tsx`) | Aucun GLB du commerce | — | Oui |
| Vidéos | — | Aucune dans cette version | — | — |

Librairies : Next.js, React, Three.js, React Three Fiber, Drei (MIT), GSAP (licence GreenSock « no charge », usage commercial autorisé), Zustand (MIT), Tailwind CSS (MIT).

Aucun visuel ne vient d'un lien externe : tout est servi depuis `public/`.


## Refonte photographique (7 décembre 2026)

| Asset | Outil | Licence |
|---|---|---|
| public/assets/story/*.webp (pâte, sauce, mozzarella crue, pizza cuite, trois-quarts, four) | Qwen-Image, Space Hugging Face mcp-tools/Qwen-Image | Apache 2.0, usage commercial autorisé |
| public/assets/products/*.webp (pizzas, desserts, boissons) | Qwen-Image, même Space, détourage tools/process_assets.py | Apache 2.0 |
| public/assets/ingredients/*.webp (basilic, pepperoni) | extraits de story/top-pepperoni.webp | idem |
| public/assets/video/pull/** (41 images) | Wan 2.2 image→vidéo, Space zerogpu-aoti/wan2-2-fp8da-aoti-faster, compte Hugging Face PRO du client | Apache 2.0 |

Images générées par IA : visuels d'illustration, pas des photos des produits réels Dream's Pizza. À remplacer par un shooting réel avant mise en ligne.
