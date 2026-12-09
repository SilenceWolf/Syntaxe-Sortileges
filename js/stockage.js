/*
  © 2026 Louis Guillory (Silence Wolf) — Tous droits réservés
  Licence : Propriétaire — voir fichier LICENSE

  Données du joueur, gardées dans le localStorage de ce navigateur uniquement.
  Plusieurs profils peuvent cohabiter sur un même navigateur (un ordinateur partagé).
*/

const CLE = "syntaxe-et-sortileges.brouillon.v1";
const GRAINS_PAR_EXERCICE = 10;

function etatVide() {
  return { version: 1, actif: null, profils: {} };
}

function lire() {
  try {
    const brut = localStorage.getItem(CLE);
    if (!brut) return etatVide();
    const etat = JSON.parse(brut);
    if (!etat || typeof etat !== "object" || !etat.profils) return etatVide();
    return etat;
  } catch {
    return etatVide();
  }
}

let etat = lire();

function ecrire() {
  try {
    localStorage.setItem(CLE, JSON.stringify(etat));
  } catch (erreur) {
    console.error("Sauvegarde impossible", erreur);
  }
}

function jourDuJour() {
  return new Date().toISOString().slice(0, 10);
}

export function profilActif() {
  return etat.actif ? etat.profils[etat.actif] ?? null : null;
}

export function listeProfils() {
  return Object.values(etat.profils);
}

export function creerProfil(nom) {
  const propre = String(nom).trim().slice(0, 30);
  if (!propre) return null;
  const id = "p" + Date.now().toString(36);
  etat.profils[id] = { id, nom: propre, cree: new Date().toISOString(), grains: 0, exercices: {}, codes: {}, serie: { dernierJour: null, jours: 0 } };
  etat.actif = id;
  ecrire();
  return etat.profils[id];
}

export function choisirProfil(id) {
  if (etat.profils[id]) {
    etat.actif = id;
    ecrire();
  }
}

export function supprimerProfil(id) {
  delete etat.profils[id];
  if (etat.actif === id) etat.actif = Object.keys(etat.profils)[0] ?? null;
  ecrire();
}

export function estReussi(idExercice) {
  return Boolean(profilActif()?.exercices[idExercice]?.reussi);
}

/** Note une tentative. Les grains ne sont donnés qu'à la première réussite. */
export function noterTentative(idExercice, reussi) {
  const profil = profilActif();
  if (!profil) return;
  const suivi = profil.exercices[idExercice] ?? { reussi: false, essais: 0 };
  suivi.essais += 1;
  if (reussi && !suivi.reussi) {
    suivi.reussi = true;
    suivi.le = new Date().toISOString();
    profil.grains += GRAINS_PAR_EXERCICE;
  }
  profil.exercices[idExercice] = suivi;
  majSerie(profil);
  ecrire();
}

function majSerie(profil) {
  const aujourdhui = jourDuJour();
  const serie = profil.serie;
  if (serie.dernierJour === aujourdhui) return;
  const hier = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  serie.jours = serie.dernierJour === hier ? serie.jours + 1 : 1;
  serie.dernierJour = aujourdhui;
}

export function codeSauve(idExercice) {
  return profilActif()?.codes[idExercice] ?? null;
}

export function sauverCode(idExercice, code) {
  const profil = profilActif();
  if (!profil) return;
  profil.codes[idExercice] = code;
  ecrire();
}

export function exporter() {
  return JSON.stringify(etat, null, 2);
}

/** Remplace toutes les données par celles d'un export. Rend false si le fichier n'est pas reconnu. */
export function importer(texte) {
  try {
    const donnees = JSON.parse(texte);
    if (!donnees || donnees.version !== 1 || typeof donnees.profils !== "object") return false;
    etat = donnees;
    ecrire();
    return true;
  } catch {
    return false;
  }
}
