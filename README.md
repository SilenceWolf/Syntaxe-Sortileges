<!--
  © 2026 Louis Guillory (Silence Wolf) — Tous droits réservés
  Licence : Propriétaire — voir fichier LICENSE
-->

# Syntaxe & Sortilèges — brouillon Java

Prototype jetable du jeu **Syntaxe & Sortilèges** : le monde Java (provisoire : *l'Île de Kopi*), cours complet de A à Z en 20 chapitres, du premier `println` aux interfaces Swing.

- Chaque chapitre : un cours, des exemples à lancer, puis des exercices (quiz, prédire la sortie, texte à trous, puzzle de lignes, ateliers de code).
- Le Java tourne **dans le navigateur** (compilateur `javac` et JVM de [CheerpJ](https://cheerpj.com), édition Community). Le premier lancement télécharge Java : compter une à deux minutes.
- La progression est gardée dans le navigateur (`localStorage`), plusieurs profils possibles, export/import en fichier JSON. Rien n'est envoyé sur Internet.

## Lancer en local

Le site est statique (HTML, CSS, modules JavaScript, sans build). Il faut un serveur HTTP, pas un double-clic sur le fichier :

```
python -m http.server 8000
```

puis ouvrir <http://localhost:8000>.

## Statut

**Strict minimum, hors plan.** Ce brouillon sert seulement d'entraînement ludique pour un ami de l'auteur. Ce n'est pas un début d'implémentation du jeu : on le garde minimal, sans architecture, et le vrai développement repartira de la conception (UML), pas d'ici.

Brouillon : le monde, le mentor et l'habillage sont provisoires. Le jeu final est conçu dans le dépôt principal (dossier `Siteweb/syntaxe-et-sortileges`) ; ce dépôt public n'en est qu'une copie automatique du dossier `brouillon/`. Ne pas y commiter directement.

Built with CheerpJ (édition Community, usage personnel et éducatif non commercial).
