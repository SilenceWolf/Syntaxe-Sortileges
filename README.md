<!--
  © 2026 Louis Guillory (Silence Wolf) — Tous droits réservés
  Licence : Propriétaire — voir fichier LICENSE
-->

# Syntaxe & Sortilèges

> *La grammaire comme magie, le code comme incantation.*

**Syntaxe & Sortilèges** sera un jeu web où l'on apprend un langage de programmation ou une langue vivante en vivant une aventure narrée. Chaque langue a son propre monde, ses personnages et son histoire ; les leçons sont des scènes de jeu, pas des listes d'exercices.

Ce dépôt contient le **brouillon jouable du monde Java**, un prototype qui sert à tester l'idée. Le jeu complet est en cours de conception dans un dépôt privé.

Jouer au brouillon : <https://silencewolf.github.io/Syntaxe-Sortileges/>

---

## Ce que le jeu va être

**Huit pistes, huit mondes.** Python, Anglais, Japonais, C, JavaScript, C++, Java et C#. Chaque piste a son univers, son mentor et une histoire qui avance à chaque chapitre.

**Des mini-jeux variés.** Un mode rythme façon Guitar Hero où l'on frappe les bons mots au bon moment, des puzzles où l'on remet du code en ordre, des textes à trous, des dialogues à choix, des chasses au bug, des ateliers de code où l'on écrit et exécute un vrai programme.

**Un jeu qui s'adapte.** On choisit son niveau ou on passe un test qui le trouve. Le jeu retient ce que l'on sait et ce que l'on oublie, et fait réviser au bon moment grâce à la répétition espacée. Chaque session dure une dizaine de minutes, avec un début, une fin, une récompense et une suite qu'on a envie de voir.

**Un compte personnel, des données minimales.** Progression sauvegardée, jeu possible hors ligne, aucune télémétrie. Le code que les joueurs écrivent est exécuté dans un bac à sable isolé, jamais sur leur machine ni dans celle des autres.

**Ce que ce n'est pas.** Ni un clone de Duolingo, ni un cours qui remplace une documentation ou un professeur. Le jeu fait acquérir des réflexes et du vocabulaire ; il renvoie vers des ressources pour aller plus loin.

---

## Ce qu'il y a dans ce dépôt

Le monde Java en version brouillon : un cours en 20 chapitres, du premier `println` aux interfaces graphiques, avec pour chaque chapitre un cours, des exemples à lancer et des exercices (quiz, prédire la sortie, texte à trous, puzzle de lignes, ateliers de code).

- Le Java compile et s'exécute **dans le navigateur** grâce à [CheerpJ](https://cheerpj.com) (édition Community). Le premier lancement télécharge Java, compter une à deux minutes. Le jeu final exécutera le code côté serveur dans un bac à sable.
- La progression reste dans le navigateur (`localStorage`) : plusieurs profils, export et import en fichier JSON. Rien n'est envoyé sur Internet.
- Le monde, le mentor et l'habillage sont **provisoires**. Ils seront remplacés par ceux du jeu final.

### Lancer en local

Site statique (HTML, CSS, modules JavaScript, sans étape de build). Il faut un serveur HTTP, pas un double-clic sur le fichier :

```
python -m http.server 8000
```

puis ouvrir <http://localhost:8000>.

### Statut

Prototype jetable, hors du plan de développement. Il sert à s'entraîner et à valider des idées de mini-jeux ; le vrai développement repart de la conception, pas de ce code. Ce dépôt est une copie automatique du dossier `brouillon/` du dépôt privé : **ne pas y ouvrir de pull request**, elles seraient écrasées.

---

## Licence et propriété

Ce projet, son code, ses contenus pédagogiques, ses textes, son univers, ses personnages et ses visuels sont la **propriété exclusive de Louis Guillory (Silence Wolf)**. Tous droits réservés.

Vous pouvez jouer au brouillon à l'adresse officielle ci-dessus. Toute autre utilisation (copie, modification, redistribution, réemploi d'une partie du code ou des contenus dans un autre projet, usage commercial) est interdite sans accord écrit préalable de l'auteur. Détail dans [LICENSE](LICENSE).

Le brouillon utilise CheerpJ (Leaning Technologies) en édition Community, pour un usage personnel et éducatif non commercial. *Built with CheerpJ.*

---

© 2026 Louis Guillory (Silence Wolf)
