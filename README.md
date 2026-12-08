# Session 7

Un court jeu d'horreur textuel jouable dans le navigateur (6 à 10 minutes, deux fins).

Le joueur tape des commandes dans un terminal à phosphore vert, lit les journaux de six disparus et cherche les trois mots qui ferment la session pendant qu'une jauge de synchronisation monte.

Le terminal réagit à ce que le navigateur sait du joueur : heure, ville d'après le fuseau, appareil, écran, batterie, langues, vitesse de frappe, onglets. Aucune donnée ne quitte l'appareil ; l'écran de fin révèle tout ce qui a été lu.

## Technique

- Un seul `index.html` en HTML/CSS/JS natifs, sans framework, ni backend, ni build.
- Sons générés en Web Audio.
- `localStorage` seulement pour les visites et les fins.

## Lancer en local

Ouvrir `index.html` dans un navigateur, ou :

```bash
npx serve .
```

## Déploiement

Site statique servi tel quel par Vercel.
