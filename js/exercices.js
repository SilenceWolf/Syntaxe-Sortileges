/*
  © 2026 Louis Guillory (Silence Wolf) — Tous droits réservés
  Licence : Propriétaire — voir fichier LICENSE

  Affichage et correction des exercices. Cinq familles :
  - qcm       : une seule bonne réponse parmi des choix ;
  - sortie    : prédire exactement ce qu'affiche un programme ;
  - trous     : compléter un code (les trous sont notés [[réponse|autre réponse acceptée]]) ;
  - parsons   : remettre des lignes de code dans l'ordre ;
  - atelier   : écrire un vrai programme, compilé et exécuté dans le navigateur.
*/

import { el, blocCode, melanger, tabulationEnEspaces } from "./outils.js";
import { executer, memeSortie, javaDemarre } from "./java.js";
import { estReussi, noterTentative, codeSauve, sauverCode } from "./stockage.js";

function retour(type, titre, explication) {
  return el("div", { class: `retour ${type}`, role: "status" }, el("strong", {}, titre), explication ? el("div", { class: "explication", html: explication }) : null);
}

function zoneRetour() {
  return el("div", { "aria-live": "polite" });
}

function conclure(exercice, reussi, zone, explication, surReussite) {
  noterTentative(exercice.id, reussi);
  zone.replaceChildren(
    reussi
      ? retour("ok", "Bien joué !", explication)
      : retour("ko", "Pas encore.", exercice.indice ? `Indice : ${exercice.indice}` : "Relis le cours ou l'exemple, puis réessaie.")
  );
  if (reussi) surReussite();
}

function afficherQcm(exercice, conteneur, surReussite) {
  const nom = "q-" + exercice.id;
  const zone = zoneRetour();
  const labels = exercice.choix.map((texte, index) =>
    el("label", {}, el("input", { type: "radio", name: nom, value: String(index) }), el("span", { html: texte }))
  );
  const valider = el("button", {
    class: "principal",
    onclick: () => {
      const coche = conteneur.querySelector(`input[name="${nom}"]:checked`);
      if (!coche) {
        zone.replaceChildren(retour("info", "Choisis une réponse d'abord."));
        return;
      }
      const index = Number(coche.value);
      labels.forEach((label, i) => label.classList.remove("bon", "mauvais"));
      const reussi = index === exercice.bonne;
      labels[index].classList.add(reussi ? "bon" : "mauvais");
      conclure(exercice, reussi, zone, exercice.explication, surReussite);
    },
  }, "Valider");
  // même piège que plus bas : append() natif écrit "null", donc on filtre
  conteneur.append(...[
    exercice.code ? blocCode(exercice.code) : null,
    el("div", { class: "choix" }, labels),
    el("div", { class: "actions" }, valider),
    zone,
  ].filter(Boolean));
}

function afficherSortie(exercice, conteneur, surReussite) {
  const zone = zoneRetour();
  const saisie = el("textarea", { class: "entree", rows: "4", spellcheck: "false", "aria-label": "Ce que le programme affiche" });
  conteneur.append(
    blocCode(exercice.code),
    el("p", { class: "muet" }, "Écris exactement ce que le programme affiche, une ligne par ligne."),
    saisie,
    el("div", { class: "actions" },
      el("button", {
        class: "principal",
        onclick: () => {
          const reussi = memeSortie(saisie.value.trim(), exercice.attendu);
          conclure(exercice, reussi, zone, `${exercice.explication ?? ""}<pre class="bloc">${echapper(exercice.attendu)}</pre>`, surReussite);
        },
      }, "Valider"),
      el("button", { onclick: () => zone.replaceChildren(retour("info", "Réponse attendue :", `<pre class="bloc">${echapper(exercice.attendu)}</pre>${exercice.explication ?? ""}`)) }, "Voir la réponse")
    ),
    zone
  );
}

function echapper(texte) {
  return String(texte).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}

function afficherTrous(exercice, conteneur, surReussite) {
  const zone = zoneRetour();
  const pre = el("pre", { class: "bloc" });
  const champs = [];
  const morceaux = exercice.code.split(/\[\[(.+?)\]\]/);
  morceaux.forEach((morceau, index) => {
    if (index % 2 === 0) {
      pre.append(morceau);
      return;
    }
    const reponses = morceau.split("|");
    const champ = el("input", {
      class: "trou",
      type: "text",
      size: String(Math.max(...reponses.map((r) => r.length), 3)),
      spellcheck: "false",
      autocomplete: "off",
      "aria-label": `Trou ${champs.length + 1}`,
    });
    champ.dataset.reponses = JSON.stringify(reponses);
    champs.push(champ);
    pre.append(champ);
  });
  conteneur.append(
    pre,
    el("div", { class: "actions" },
      el("button", {
        class: "principal",
        onclick: () => {
          let toutBon = true;
          for (const champ of champs) {
            const attendues = JSON.parse(champ.dataset.reponses).map((r) => r.replace(/\s+/g, ""));
            const bon = attendues.includes(champ.value.replace(/\s+/g, ""));
            champ.classList.toggle("bon", bon);
            champ.classList.toggle("mauvais", !bon);
            toutBon &&= bon;
          }
          conclure(exercice, toutBon, zone, exercice.explication, surReussite);
        },
      }, "Valider"),
      el("button", {
        onclick: () => {
          for (const champ of champs) champ.value = JSON.parse(champ.dataset.reponses)[0];
          zone.replaceChildren(retour("info", "Réponses remplies.", exercice.explication));
        },
      }, "Voir la réponse")
    ),
    zone
  );
}

function afficherParsons(exercice, conteneur, surReussite) {
  const zone = zoneRetour();
  const toutes = [...exercice.lignes, ...(exercice.intrus ?? [])];
  let reserve = melanger(toutes.map((texte, i) => ({ texte, i })));
  let choisies = [];
  const listeReserve = el("ul", { "aria-label": "Lignes disponibles" });
  const listeChoisies = el("ol", { "aria-label": "Ton programme" });

  function redessiner() {
    listeReserve.replaceChildren(...reserve.map((ligne) => el("li", {}, el("button", { onclick: () => deplacer(ligne, true), title: "Ajouter à la fin du programme" }, ligne.texte))));
    listeChoisies.replaceChildren(...choisies.map((ligne) => el("li", {}, el("button", { onclick: () => deplacer(ligne, false), title: "Retirer" }, ligne.texte))));
  }
  function deplacer(ligne, versProgramme) {
    if (versProgramme) {
      reserve = reserve.filter((l) => l !== ligne);
      choisies.push(ligne);
    } else {
      choisies = choisies.filter((l) => l !== ligne);
      reserve.push(ligne);
    }
    redessiner();
  }
  redessiner();

  conteneur.append(
    el("p", { class: "muet" }, "Clique sur les lignes dans l'ordre où elles doivent apparaître. Clique sur une ligne de ton programme pour la retirer.",
      exercice.intrus?.length ? " Attention : certaines lignes sont des pièges et ne servent pas." : ""),
    el("div", { class: "parsons" },
      el("div", {}, el("h4", {}, "Lignes disponibles"), listeReserve),
      el("div", {}, el("h4", {}, "Ton programme"), listeChoisies)
    ),
    el("div", { class: "actions" },
      el("button", {
        class: "principal",
        onclick: () => {
          const reussi = choisies.length === exercice.lignes.length && choisies.every((ligne, i) => ligne.texte.trim() === exercice.lignes[i].trim());
          conclure(exercice, reussi, zone, exercice.explication, surReussite);
        },
      }, "Valider"),
      el("button", {
        onclick: () => {
          reserve = melanger(toutes.map((texte, i) => ({ texte, i })));
          choisies = [];
          redessiner();
          zone.replaceChildren();
        },
      }, "Recommencer")
    ),
    zone
  );
}

/** Éditeur + bouton Lancer. Sert aux ateliers notés comme aux exemples à essayer librement. */
export function afficherEditeurJava(conteneur, { id, depart, entree, attendu, manuel, solution, explication, surReussite = () => {}, note = true }) {
  const zone = zoneRetour();
  const etat = el("p", { class: "etat-java", "aria-live": "polite" });
  const code = el("textarea", { class: "code", maxlength: "20000", spellcheck: "false", autocapitalize: "off", "aria-label": "Ton code Java" });
  code.value = (id && codeSauve(id)) ?? depart;
  tabulationEnEspaces(code);
  let minuteur;
  code.addEventListener("input", () => {
    if (!id) return;
    clearTimeout(minuteur);
    minuteur = setTimeout(() => sauverCode(id, code.value), 400);
  });

  const champEntree = entree !== undefined ? el("textarea", { class: "entree", spellcheck: "false", "aria-label": "Ce que tu tapes au clavier pendant l'exécution" }) : null;
  if (champEntree) champEntree.value = entree;

  const sortie = el("div", {});
  let aTourne = false;

  const lancer = el("button", {
    class: "principal",
    onclick: async () => {
      lancer.disabled = true;
      zone.replaceChildren();
      try {
        const resultat = await executer(code.value, { entree: champEntree?.value ?? "", conteneur: sortie, surEtat: (texte) => (etat.textContent = texte) });
        if (resultat.etape === "compilation") {
          etat.textContent = "";
          zone.replaceChildren(retour("ko", "Le sort n'a pas pris : erreur de compilation.", "Lis le message ci-dessus : il donne la ligne et la cause. Les erreurs les plus courantes : un <code>;</code> oublié, une accolade en trop ou en moins, une majuscule (<code>String</code>, <code>System</code>)."));
          if (note && id) noterTentative(id, false);
          return;
        }
        etat.textContent = resultat.etape === "fenetre"
          ? "Fenêtre ouverte ci-dessous (elle reste active : clique dedans pour l'essayer)."
          : `Terminé (code de sortie ${resultat.code}).`;
        aTourne = true;
        if (!note || !id) return;
        if (attendu !== undefined) {
          const reussi = memeSortie(resultat.sortie, attendu);
          conclure({ id, indice: `la sortie attendue est :<pre class="bloc">${echapper(attendu)}</pre>` }, reussi, zone, explication, surReussite);
        } else if (manuel) {
          zone.replaceChildren(retour("info", "Ton programme a tourné.", "Si la fenêtre fait ce qui est demandé, valide avec le bouton « Ça marche »."));
        }
      } catch (erreur) {
        etat.textContent = "";
        zone.replaceChildren(retour("ko", "Problème", echapper(erreur.message)));
      } finally {
        lancer.disabled = false;
      }
    },
  }, javaDemarre() ? "▶ Lancer" : "▶ Lancer (charge Java)");

  const boutons = [lancer];
  if (manuel && note && id) {
    boutons.push(el("button", {
      onclick: () => {
        if (!aTourne) {
          zone.replaceChildren(retour("info", "Lance ton programme d'abord."));
          return;
        }
        conclure({ id }, true, zone, explication, surReussite);
      },
    }, "✓ Ça marche"));
  }
  boutons.push(el("button", { onclick: () => { code.value = depart; if (id) sauverCode(id, depart); } }, "Réinitialiser"));
  if (solution) {
    boutons.push(el("button", {
      onclick: () => {
        if (confirm("Afficher la solution ? Ton code actuel sera remplacé (il reste possible de réinitialiser).")) code.value = solution;
      },
    }, "Voir une solution"));
  }

  // le append() natif écrit "null" en texte, d'où le filtre (notre el() les ignorait déjà)
  const blocs = [
    code,
    champEntree ? el("label", { class: "muet" }, "Ce que tu tapes au clavier (une valeur par ligne) :") : null,
    champEntree,
    el("div", { class: "actions" }, boutons),
    etat,
    sortie,
    zone,
  ];
  conteneur.append(...blocs.filter(Boolean));
}

function afficherAtelier(exercice, conteneur, surReussite) {
  if (typeof exercice.manuel === "string") conteneur.append(el("p", { class: "muet" }, exercice.manuel));
  if (exercice.attendu !== undefined) {
    conteneur.append(el("details", {}, el("summary", {}, "Sortie attendue"), blocCode(exercice.attendu)));
  }
  afficherEditeurJava(conteneur, { ...exercice, surReussite });
}

const AFFICHEURS = { qcm: afficherQcm, sortie: afficherSortie, trous: afficherTrous, parsons: afficherParsons, atelier: afficherAtelier };

export function afficherExercice(exercice, conteneur, surReussite) {
  conteneur.append(
    el("div", { class: "profil-ligne" },
      el("span", { class: "pastille" }, { qcm: "Quiz", sortie: "Prédire la sortie", trous: "Texte à trous", parsons: "Puzzle de lignes", atelier: "Atelier de code" }[exercice.type]),
      estReussi(exercice.id) ? el("span", { class: "pastille ok" }, "✓ réussi") : null
    ),
    el("div", { class: "question", html: exercice.question })
  );
  AFFICHEURS[exercice.type](exercice, conteneur, surReussite);
}
