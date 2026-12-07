# Inventaire des outils réellement utilisés

Vérifié dans l'environnement de travail le 7 décembre 2026. « Non disponible » = absent de cet environnement, pas un refus.

| Outil demandé | État | Utilisation |
|---|---|---|
| Next.js 16, React 19, TypeScript, Tailwind 4 | Utilisé | Base du projet |
| Three.js, React Three Fiber, Drei | Utilisé | Pizza 3D, lumières, ombre de contact |
| GSAP + ScrollTrigger (`@gsap/react`) | Utilisé | Storytelling au scroll de l'accueil |
| Motion | Non installé | Volontairement : une seule librairie d'animation (GSAP) + CSS |
| Playwright | Utilisé (npm, Chrome headless) | Recette 5 largeurs × 14 pages + parcours de commande, captures |
| Hugging Face | Utilisé | Génération d'images Qwen-Image (Apache 2.0) depuis le Mac, quota gratuit (épuisé après 3 images, voir rapport) |
| Vercel | Utilisé | Création d'un projet de prévisualisation dédié (aucun projet existant modifié) |
| Vercel AI Gateway (images) | Essayé, refusé (401, rien facturé) | AI Gateway non activé sur l'équipe |
| Fal Image/Video | Non disponible | Aucun connecteur Fal dans cet environnement |
| Canva, Figma | Disponibles, non utilisés | Pas utiles pour produire des fichiers image locaux exploitables |
| 21st.dev | Disponible | Benchmark de composants consulté via recherche web (voir benchmark.md). Aucun composant copié |
| Context7, Next DevTools, Shadcn | Non disponibles ici | Documentation Next.js 16 lue directement dans `node_modules/next/dist/docs` |
| Skills threejs-*, gsap-*, impeccable, ui-ux-pro-max, cro… | Non disponibles ici | Bonnes pratiques appliquées directement (voir direction-artistique.md) |
| Plugins Frontend Design, Website Design, Superpowers | Disponibles | Principes de direction artistique appliqués |
| Agents impeccable-finish-reviewer, motion-reviewer | Non disponibles | Recette faite par captures Playwright et revue visuelle |
| Sous-agent de recherche | Utilisé | Benchmark créatif et identité publique (docs/benchmark.md) |
| Python (Pillow, SciPy) | Utilisé | Détourage, recadrage de la texture 3D, conversion WebP (`tools/process_assets.py`) |

Aucune dépense n'a été engagée.
