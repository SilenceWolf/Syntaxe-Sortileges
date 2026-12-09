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

// Un fichier importé vient de n'importe où : on ne garde que ce qu'on sait relire,
// recopié champ par champ dans des objets neufs, et on refuse tout le fichier au moindre écart.
export const TAILLE_IMPORT_MAX = 1024 * 1024;
const CODE_MAX = 20000;
const ID_PROFIL = /^p[0-9a-z]{1,20}$/;
const ID_EXERCICE = /^j\d{2}-\d{1,3}$/;
const DATE_ISO = /^\d{4}-\d{2}-\d{2}(T[\d:.]+Z)?$/;

const estObjet = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const estEntier = (v) => Number.isInteger(v) && v >= 0 && v <= 1e9;
const estDate = (v) => typeof v === "string" && v.length <= 30 && DATE_ISO.test(v);

function cles(objet, motif) {
  const liste = Object.keys(objet);
  if (liste.length > 5000 || liste.some((cle) => !motif.test(cle))) throw new Error("clé refusée");
  return liste;
}

function validerProfil(id, brut) {
  if (!estObjet(brut) || brut.id !== id) throw new Error("profil");
  const nom = typeof brut.nom === "string" ? brut.nom.trim() : "";
  if (!nom || nom.length > 30) throw new Error("nom");
  if (!estEntier(brut.grains) || !estDate(brut.cree)) throw new Error("grains ou date");
  if (!estObjet(brut.exercices) || !estObjet(brut.codes) || !estObjet(brut.serie)) throw new Error("forme");

  const exercices = {};
  for (const cle of cles(brut.exercices, ID_EXERCICE)) {
    const suivi = brut.exercices[cle];
    if (!estObjet(suivi) || typeof suivi.reussi !== "boolean" || !estEntier(suivi.essais)) throw new Error("exercice");
    if (suivi.le !== undefined && !estDate(suivi.le)) throw new Error("date d'exercice");
    exercices[cle] = { reussi: suivi.reussi, essais: suivi.essais, ...(suivi.le ? { le: suivi.le } : {}) };
  }

  const codes = {};
  for (const cle of cles(brut.codes, ID_EXERCICE)) {
    if (typeof brut.codes[cle] !== "string" || brut.codes[cle].length > CODE_MAX) throw new Error("code");
    codes[cle] = brut.codes[cle];
  }

  const { dernierJour, jours } = brut.serie;
  if (!(dernierJour === null || estDate(dernierJour)) || !estEntier(jours)) throw new Error("série");

  return { id, nom, cree: brut.cree, grains: brut.grains, exercices, codes, serie: { dernierJour, jours } };
}

/** Remplace toutes les données par celles d'un export. Rend false si le fichier n'est pas reconnu. */
export function importer(texte) {
  try {
    if (typeof texte !== "string" || texte.length > TAILLE_IMPORT_MAX) return false;
    const donnees = JSON.parse(texte);
    if (!estObjet(donnees) || donnees.version !== 1 || !estObjet(donnees.profils)) return false;

    const profils = {};
    for (const id of cles(donnees.profils, ID_PROFIL)) profils[id] = validerProfil(id, donnees.profils[id]);
    const actif = donnees.actif === null || donnees.actif === undefined ? null : donnees.actif;
    if (actif !== null && !Object.hasOwn(profils, actif)) return false;

    etat = { version: 1, actif, profils };
    ecrire();
    return true;
  } catch {
    return false;
  }
}
