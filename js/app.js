/*
  © 2026 Louis Guillory (Silence Wolf) — Tous droits réservés
  Licence : Propriétaire — voir fichier LICENSE

  Navigation par l'adresse (#/, #/chapitre/<id>/<n>, #/profil) et écrans du brouillon.
*/

import { el } from "./outils.js";
import { afficherExercice, afficherEditeurJava } from "./exercices.js";
import * as stockage from "./stockage.js";
import { monde } from "../contenu/java/monde.js";

const app = document.getElementById("app");

function majEntete() {
  const profil = stockage.profilActif();
  document.getElementById("grains").textContent = profil ? `☕ ${profil.grains} grains` : "";
  document.getElementById("lien-profil").textContent = profil ? profil.nom : "Profil";
}

function progressionChapitre(chapitre) {
  const total = chapitre.exercices.length;
  const faits = chapitre.exercices.filter((ex) => stockage.estReussi(ex.id)).length;
  return { total, faits, pourcent: total ? Math.round((faits / total) * 100) : 0 };
}

// la CSP interdit les attributs style="" : on passe par le CSSOM, qui reste autorisé
function largeur(noeud, pourcent) {
  noeud.style.width = `${pourcent}%`;
  return noeud;
}

function ecranCreationProfil() {
  const champ = el("input", { type: "text", maxlength: "30", placeholder: "Ton prénom ou pseudo", "aria-label": "Nom du profil", autofocus: true });
  const creer = () => {
    if (stockage.creerProfil(champ.value)) {
      majEntete();
      afficher();
    }
  };
  champ.addEventListener("keydown", (e) => e.key === "Enter" && creer());
  return el("section", { class: "carte intro-monde" },
    el("h1", {}, "Bienvenue sur l'Île de Kopi"),
    el("p", { class: "citation" }, monde.accueil),
    el("p", {}, "Ta progression est gardée dans ce navigateur, sur cet appareil. Rien n'est envoyé sur Internet. Pour changer d'appareil, utilise l'export dans ton profil."),
    el("div", { class: "profil-ligne" }, champ, el("button", { class: "principal", onclick: creer }, "Commencer"))
  );
}

function ecranAccueil() {
  const profil = stockage.profilActif();
  if (!profil) return ecranCreationProfil();
  const total = monde.chapitres.reduce((n, c) => n + c.exercices.length, 0);
  const faits = monde.chapitres.reduce((n, c) => n + progressionChapitre(c).faits, 0);
  return el("div", {},
    el("section", { class: "carte intro-monde" },
      el("h1", {}, monde.nom),
      el("p", { class: "citation" }, monde.intro),
      el("p", { class: "muet" }, `${faits} / ${total} exercices réussis · série : ${profil.serie.jours} jour${profil.serie.jours > 1 ? "s" : ""}`)
    ),
    el("div", { class: "grille-chapitres" },
      monde.chapitres.map((chapitre) => {
        const p = progressionChapitre(chapitre);
        return el("a", { class: "chapitre-tuile", href: `#/chapitre/${chapitre.id}` },
          el("span", { class: "num" }, `Chapitre ${chapitre.num}`),
          el("span", { class: "lieu" }, chapitre.lieu),
          el("span", { class: "sujet" }, chapitre.sujet),
          el("div", { class: "barre", title: `${p.faits}/${p.total}` }, largeur(el("span"), p.pourcent))
        );
      })
    )
  );
}

function ecranChapitre(id, numero) {
  const index = monde.chapitres.findIndex((c) => c.id === id);
  const chapitre = monde.chapitres[index];
  if (!chapitre) return el("p", {}, "Chapitre introuvable. ", el("a", { href: "#/" }, "Retour à la carte"));
  const suivant = monde.chapitres[index + 1];

  const fil = el("p", { class: "fil" }, el("a", { href: "#/" }, monde.nomCourt), " › ", `Chapitre ${chapitre.num}`);
  const entete = el("section", { class: "carte intro-monde" },
    el("h1", {}, `${chapitre.num}. ${chapitre.lieu}`),
    el("p", { class: "muet" }, chapitre.sujet),
    el("p", { class: "citation" }, chapitre.intro)
  );

  // numero absent : le cours ; sinon l'exercice numero (à partir de 1).
  const onglets = el("nav", { class: "onglets", "aria-label": "Cours et exercices" },
    el("a", { class: "bouton" + (numero ? "" : " actif"), href: `#/chapitre/${id}` }, "📜 Cours"),
    chapitre.exercices.map((ex, i) => {
      const fait = stockage.estReussi(ex.id);
      return el("a", {
        class: "bouton" + (numero === i + 1 ? " actif" : fait ? " fait" : ""),
        href: `#/chapitre/${id}/${i + 1}`,
        title: fait ? "Réussi" : "À faire",
      }, String(i + 1));
    })
  );

  const corps = el("section", { class: "carte" });
  if (!numero) {
    corps.append(el("div", { class: "cours", html: chapitre.cours }));
    for (const exemple of chapitre.exemples ?? []) {
      corps.append(el("h3", {}, `Essaie : ${exemple.titre}`));
      afficherEditeurJava(corps, { depart: exemple.code, entree: exemple.entree, note: false });
    }
    corps.append(el("div", { class: "actions" }, el("a", { class: "bouton principal", href: `#/chapitre/${id}/1` }, "Passer aux exercices →")));
  } else {
    const exercice = chapitre.exercices[numero - 1];
    if (!exercice) return el("p", {}, "Exercice introuvable.");
    const apres = numero < chapitre.exercices.length ? `#/chapitre/${id}/${numero + 1}` : suivant ? `#/chapitre/${suivant.id}` : "#/";
    const libelleApres = numero < chapitre.exercices.length ? "Exercice suivant →" : suivant ? `Chapitre ${suivant.num} →` : "Retour à la carte";
    afficherExercice(exercice, corps, () => majEntete());
    corps.append(el("div", { class: "actions" }, el("a", { class: "bouton", href: apres }, libelleApres)));
  }
  return el("div", {}, fil, entete, onglets, corps);
}

function ecranProfil() {
  const profil = stockage.profilActif();
  const zone = el("div", {});
  const fichier = el("input", { type: "file", accept: "application/json", "aria-label": "Fichier de sauvegarde" });
  fichier.addEventListener("change", async () => {
    const choisi = fichier.files[0];
    if (!choisi) return;
    // on refuse avant même de lire : une vraie sauvegarde pèse quelques dizaines de Ko
    if (choisi.size > stockage.TAILLE_IMPORT_MAX) {
      zone.textContent = "Fichier trop gros (1 Mo au maximum) : ce n'est pas une sauvegarde.";
      return;
    }
    const texte = await choisi.text();
    if (!texte) return;
    if (!confirm("Remplacer toutes les données de ce navigateur par celles du fichier ?")) return;
    zone.textContent = stockage.importer(texte) ? "Import réussi." : "Ce fichier n'est pas une sauvegarde reconnue.";
    majEntete();
  });
  const exporter = () => {
    const lien = el("a", { href: URL.createObjectURL(new Blob([stockage.exporter()], { type: "application/json" })), download: "syntaxe-et-sortileges-sauvegarde.json" });
    lien.click();
    URL.revokeObjectURL(lien.href);
  };
  const nouveau = el("input", { type: "text", maxlength: "30", placeholder: "Nouveau profil", "aria-label": "Nom du nouveau profil" });

  return el("section", { class: "carte" },
    el("h1", {}, "Profil"),
    profil ? el("p", {}, `Profil actif : `, el("strong", {}, profil.nom), ` · ${profil.grains} grains · créé le ${new Date(profil.cree).toLocaleDateString("fr-FR")}`) : el("p", {}, "Aucun profil."),
    el("h2", {}, "Profils de ce navigateur"),
    stockage.listeProfils().map((p) =>
      el("div", { class: "profil-ligne" },
        el("span", {}, p.nom, p.id === profil?.id ? " (actif)" : ""),
        p.id === profil?.id ? null : el("button", { onclick: () => { stockage.choisirProfil(p.id); majEntete(); afficher(); } }, "Utiliser"),
        el("button", { onclick: () => { if (confirm(`Supprimer le profil « ${p.nom} » et toute sa progression ?`)) { stockage.supprimerProfil(p.id); majEntete(); afficher(); } } }, "Supprimer")
      )
    ),
    el("div", { class: "profil-ligne" }, nouveau, el("button", { onclick: () => { if (stockage.creerProfil(nouveau.value)) { majEntete(); afficher(); } } }, "Créer")),
    el("h2", {}, "Sauvegarde"),
    el("p", { class: "muet" }, "Tes données restent dans ce navigateur. Si tu vides les données du site ou changes d'ordinateur, elles disparaissent : exporte-les de temps en temps."),
    el("div", { class: "profil-ligne" }, el("button", { onclick: exporter }, "Exporter (fichier .json)"), el("label", {}, "Importer : ", fichier)),
    zone
  );
}

function afficher() {
  const [, ecran, id, numero] = location.hash.replace(/^#/, "").split("/");
  let contenu;
  if (!stockage.profilActif() && ecran !== "profil") contenu = ecranCreationProfil();
  else if (ecran === "chapitre") contenu = ecranChapitre(id, numero ? Number(numero) : null);
  else if (ecran === "profil") contenu = ecranProfil();
  else contenu = ecranAccueil();
  // La console et l'écran Java survivent aux changements d'écran : on les remet en réserve.
  const reserve = document.getElementById("reserve-java");
  reserve.append(document.getElementById("console"), document.getElementById("ecran-java"));
  app.replaceChildren(contenu);
  app.focus({ preventScroll: true });
  window.scrollTo(0, 0);
  majEntete();
}

window.addEventListener("hashchange", afficher);
afficher();

