# Connecteur de commande (OrderingProvider)

Le site ne parle jamais directement à un prestataire. Toutes les pages appellent `useOrdering()` :

```tsx
const { submit, adapterFor } = useOrdering();
await submit({ storeSlug: "joigny", mode: "emporter", lines, slot, customer });
```

L'`OrderingProvider` (`src/ordering/OrderingProvider.tsx`) choisit l'adaptateur déclaré pour le restaurant dans
`src/lib/stores.ts` :

```ts
ordering: { provider: "dishop", storeRef: "joigny", url: "https://dreamspizza.dishop.co/" }
```

Changer de prestataire = changer cette ligne (ou `NEXT_PUBLIC_ORDERING_PROVIDER` pour tout le site). Aucune page à réécrire.

## Contrat (`src/ordering/types.ts`)

| Élément | Rôle |
|---|---|
| `OrderingAdapter.ownsCart` | `true` si le panier est géré par le site (simulation, API) ; `false` si le prestataire le gère (lien, iframe, widget) |
| `submit(req, cfg)` | Renvoie un `OrderResult` : `simulated`, `redirect` (ouvrir la boutique), `embed` (iframe), `widget` (script), `error` |

## Adaptateurs prêts

| Provider | Mode | État |
|---|---|---|
| `mock` | Simulation locale (numéro de commande, suivi animé) | **Actif dans la maquette** |
| `dishop` | Lien profond vers la boutique Dishop + UTM (`utm_campaign=<restaurant>`, `mode`) | Prêt. La boutique actuelle est `dreamspizza.dishop.co` (source publique, à confirmer) |
| `livepepper` | Lien profond. API POS XML possible côté serveur | Lien prêt, API hors périmètre |
| `ordrafood` | Lien ou iframe selon l'éditeur | À confirmer avec l'éditeur |
| `iframe` | Module embarqué (`url`) | Prêt. Ajouter le domaine à la CSP `frame-src` |
| `widget` | Script fourni par le prestataire (`widgetSrc`), chargé à la demande | Prêt côté contrat, rendu à brancher |
| `api` | Intégration API (carte, panier, paiement côté prestataire) | Volontairement non implémenté : nécessite une route serveur et des clés secrètes |

## Brancher Dishop (scénario recommandé)
1. Obtenir de Dishop l'URL de chaque restaurant (ou le paramètre qui sélectionne le restaurant) et vérifier qu'il accepte des paramètres UTM.
2. Dans `stores.ts`, passer chaque restaurant à `provider: "dishop"` avec son `url`.
3. Le bouton « Confirmer » du tunnel ouvre alors la boutique Dishop sur le bon restaurant. Le panier de démonstration
   peut être masqué (`ownsCart: false`) pour éviter une double saisie : la carte du site sert de vitrine, la commande se fait chez Dishop.
4. Si Dishop fournit un widget ou une iframe, utiliser `widget` / `iframe` pour garder le visiteur sur le site.

## Questions à poser au prestataire retenu
- Un lien par restaurant ? Paramètres acceptés (restaurant, mode, produit) ?
- Widget JS ou iframe autorisée sur un domaine tiers ? Contraintes CSP / cookies ?
- API carte (prix, disponibilités) pour synchroniser la vitrine ? Webhooks de statut de commande ?
- Suivi des conversions (UTM, pixel) et programme de fidélité exposé ?

Ni paiement, ni backend, ni infrastructure réelle ne sont branchés dans la maquette.
