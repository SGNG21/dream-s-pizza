# Direction artistique

## Point de départ : la vraie marque
L'identité existante est conservée, pas remplacée : le logotype **DREAM'S** dont le A est une part de pizza,
la signature **« In pizza we crust »**, l'orange/jaune du logo sur fond noir/bleu nuit (enseigne, flyer, boîte),
le mur jaune et le néon de la salle de Joigny. Le logo est redessiné en vectoriel pour la maquette, en attendant le fichier officiel.

## Concept : « Le four, la nuit »
Une pizzeria qui vit le soir : fond nuit profonde, lumière chaude qui vient du four, pizza éclairée comme en
studio publicitaire. Le produit est la seule source de couleur forte ; l'orange braise et le jaune sont réservés aux accents
et aux appels à l'action.

| Rôle | Couleur |
|---|---|
| Nuit (fond) | `#09090b` · charbon `#121215` · cendre `#1c1c21` |
| Crème farine (texte) | `#f6ebd9` |
| Jaune logo (CTA) | `#ffb81c` |
| Orange braise (accent, survol) | `#ff6a13` |
| Tomate (erreurs) | `#d8321f` |

**Typographie** : Anton (titres condensés en capitales, puissance de l'enseigne) · Fraunces italique (accents gourmands,
« la touche du chef ») · Manrope (texte et interface, très lisible en petit).

**Formes** : angles nets, filets fins, boutons « ticket » à coins coupés, grilles séparées par des lignes de 1 px.
Pas de cartes arrondies répétées, pas de dégradés décoratifs, pas d'emoji : on évite l'effet tableau de bord SaaS.
Grain de farine discret sur tout le site.

## Image
- **Pizza 3D** : vraie géométrie découpée en 8 parts, texturée par une photographie culinaire vue du dessus
  (générée pour la maquette, détourée et recadrée par `tools/process_assets.py`), avec relief, clé de lumière chaude,
  contre-jour braise, ombre de contact, vapeur et braises.
- **Produits** : photos détourées sur fond transparent, ombre portée, rotation lente au survol.
- **Photos réelles** des restaurants (salle, enseigne) : utilisées en petit format, en attendant un shooting.

## Mouvement
- Entrée : la pizza descend en tournant, les titres montent ligne à ligne.
- Scroll (GSAP ScrollTrigger) : 6 scènes — signature, ingrédients qui se séparent, assemblage, four, part qui se détache
  avec fromage filant, appel à commander. La scène 3D reste fixe, les textes défilent.
- Survol : pizzas qui pivotent, listes qui se remplissent de jaune, CTA qui se teintent d'orange.
- Mobile : moins de particules, pas d'ombres, fils de fromage désactivés, pizza recentrée au-dessus du texte.
- `prefers-reduced-motion` ou absence de WebGL : image fixe, aucune animation.

## Conversion
Bouton **Commander** visible en permanence (header desktop, barre fixe en bas sur mobile), restaurant mémorisé et
affiché dans le header, personnalisation « sans supplément » mise en avant (point fort relevé dans les avis réels),
incitation au panier (boisson offerte dès 25 €, démo) et suggestions dessert/boisson.
