# Rendu de la pizza : comparatif des approches (7 décembre 2026)

Le rendu 3D procédural (disques, parts extrudées, fromage en tubes) est abandonné : refusé par le client, à juste titre.

## Assets 3D trouvés

| Source | Modèle | Licence | Prix | Formats / qualité | Verdict |
|---|---|---|---|---|---|
| Sketchfab | High Quality Salami Pizza V3 (mrfunnysheep) | CC BY 4.0 (attribution) | gratuit, compte Sketchfab requis | ~100k faces, scan photogrammétrique, glTF | le meilleur gratuit, mais éclairage « cuit » dans la texture et pizza entière non découpable |
| Sketchfab | Pizza (rigsters), roquette/jambon | CC BY 4.0 | gratuit | 55k faces, scan | belle croûte, garniture hors carte |
| Sketchfab | Pizza Photogrammetry, Pizza slice (keithito), Pizza Slice (ajohnclark, 2,5 M faces) | CC BY 4.0 | gratuit | scans | parts isolées, socle/planche incrustés |
| TurboSquid | Pepperoni Pizza (#1289316) | Standard (commercial) | 19 $ | 30k polys, PBR 4K/8K (base color, normal, roughness, AO, displacement) | le plus « propre » en PBR, modélisé, pas de part qui file |
| TurboSquid / CGTrader | Realistic 3D scan of sliced personal pizza | Standard | 5 $ | 2k polys, PBR 4K, scan | petite pizza déjà tranchée |
| Fab | PIZZA (scan photogrammétrie) | non affichée | non affiché | 165k sommets, glTF/FBX/USDZ | licence à vérifier |
| Meshy | génération image → 3D | gratuit = CC BY, Pro 20 $/mois | 30 crédits/modèle | maillage IA + texture | fromage/croûte approximatifs, pas niveau publicité |
| Tripo AI | génération image → 3D | gratuit = non commercial, Pro 20 $/mois | ~60 crédits/modèle | idem | idem |
| Hugging Face | Qwen-Image (Apache 2.0), Wan 2.2 image→vidéo | gratuit (quota ZeroGPU ~6 images/jour anonyme), PRO 9 $/mois = 40 min/jour | | images 1328 px / vidéo 480-720p | utilisé pour les tests |
| Fal | Kling 2.6 Pro image→vidéo | commercial | 0,07 $/s (5 s = 0,35 $) | 1080p | idéal pour la part qui file |
| Fal | Veo 3.1 Lite image→vidéo | commercial | 0,03-0,05 $/s | 720p/1080p | alternative moins chère |

## Les trois approches

- **A. Vrai modèle 3D PBR.** Même avec un scan à 19 $, une pizza entière ne se découpe pas en parts crédibles et le fromage filant reste à modéliser à la main (simulation de fluide hors de portée d'une maquette web). Risque élevé de retomber dans l'« objet artificiel ». Non retenue.
- **B. Photographies HD détourées animées en plans.** Prototype en place (`PhotoStage`) : pizza vue du dessus qui tourne dans son plan, flotte avec une ombre de contact, enchaîne pâte → sauce → garnitures qui tombent → cuisson ; ingrédients extraits de la photo elle-même (mêmes lumières) ; part qui file en plein cadre ; pizza trois-quarts pour l'appel à commander. Réalisme photographique, léger (≈ 0,9 Mo d'images), fonctionne sans WebGL. **Retenue comme base.**
- **C. Vidéo IA pilotée au scroll.** Seul moyen d'obtenir le mouvement réel de la mozzarella qui s'étire. À appliquer uniquement à la scène 5 (part qui se détache), à partir de la photo `slice-pull`, en séquence d'images scrubée par GSAP. Bloquée : quota gratuit épuisé, options payantes soumises au client.

Captures : `docs/recette/captures/photo-1440-*.png`, `photo-390-*.png`.

## Mise à jour : vidéo de la part qui file (approche C, scène 5)

Hugging Face PRO activé par le client (9 $/mois). Vidéo générée avec Wan 2.2 image→vidéo (Space `zerogpu-aoti/wan2-2-fp8da-aoti-faster`, Apache 2.0) à partir de la photo `hero-34` : une part triangulaire se soulève et la mozzarella file. 4 prises testées, retenue `hero-pull-2` (graine 1234). Découpée en 41 images WebP (1248 px desktop, 2,1 Mo ; 640 px mobile, 0,96 Mo), préchargées 1,2 s après l'affichage et lues au rythme du scroll dans un canvas (GSAP).
Limite : la source est en 832×480, agrandie avec un léger renforcement de netteté. Un passage d'upscaling IA améliorerait le plein écran.
