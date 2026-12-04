# A7V-Tools
Tools that I'm using to assist me with the use of my Sony A7V when I'm in the field

## Focus Stacking — Sony A7 V

Calculateur terrain de focus stacking (24 mm GM, Sigma 35 mm Art, 70-200 f/4 Macro G), check-list des réglages A7 V et workflow Lightroom → Photoshop.

**Installation sur iPhone** : ouvrir https://dardjiskien.github.io/A7V-Tools/ dans Safari → Partager → « Sur l'écran d'accueil ». L'app fonctionne ensuite sans réseau.

Après modification de `index.html`, incrémenter `CACHE_VERSION` dans `sw.js` et `APP_VERSION` dans `index.html` pour que l'iPhone récupère la nouvelle version.

## Astro & timelapse — Sony A7 III

Réglages et menus exacts de l'A7 III (firmware 4.0, menus en français) avec le Sony 24 mm GM à f/1.4 : préparation, photo du ciel, fonction de prise de vue par intervalle. Mode vision nocturne (écran rouge).

**Installation sur iPhone** : ouvrir https://dardjiskien.github.io/A7V-Tools/astro-a7iii/ dans Safari → Partager → « Sur l'écran d'accueil ».

Après modification de `astro-a7iii/index.html`, incrémenter `CACHE_VERSION` dans `astro-a7iii/sw.js` et `APP_VERSION` dans `astro-a7iii/index.html`. Chaque page n'efface que son propre cache (préfixes `a7v-stacking-` et `a7iii-astro-`).
