# Session 7

Un jeu d'horreur d'enquête jouable dans le navigateur. Six personnes ont disparu après avoir installé NOCTIS, une application d'aide au sommeil. Pendant six nuits, le joueur fouille son bureau en 3D à la première personne, examine les téléphones des disparus et s'assied à un faux ordinateur (mails, dossiers, NOCTIS, fichiers police). Chaque nuit pose une question, à résoudre dans le carnet ; un post-it rappelle la routine, qu'on peut suivre ou ignorer. Du jour 2 au jour 5, un choix rapporte un allié, une preuve ou du danger, et le total décide de la fin. Au septième jour, le dossier porte son nom. Le jeu a six fins.

Le jeu réagit à ce que le navigateur sait du joueur : heure, ville d'après le fuseau, appareil, écran, batterie, langues, vitesse de frappe. Aucune donnée ne quitte l'appareil ; l'écran de fin révèle tout ce qui a été lu.

## Technique

- HTML, CSS et JS natifs, sans build : `index.html` et `js/` (`core`, `story`, `office`, `decor`, `mobile`, `pc`, `phones`, `gameplay`, `main`).
- Bureau 3D avec Three.js 0.147 (CDN jsdelivr), rendu PBR et post-traitement.
- Modèles et textures CC0 de Poly Haven. Les modèles sont des glTF dont la géométrie est intégrée au fichier `.json`.
- Voix synthétisées avec Piper (TTS libre), effet répondeur en Web Audio. Bruitages CC0.
- `localStorage` (clé `s7v5`) pour la sauvegarde et les fins trouvées.

Crédits et licences : `assets/CREDITS.md`, `assets/voice/CREDITS.md`, `assets/sfx/CREDITS.md`.

## Lancer en local

```bash
npx serve .
```

Le premier chargement est lourd sur ordinateur (environ 70 Mo de modèles et de textures). Sur téléphone, le jeu charge un seul fichier allégé, `assets/mobile.json` (2,3 Mo).

## Déploiement

Site statique servi tel quel par Vercel, déployé automatiquement depuis `main`.
