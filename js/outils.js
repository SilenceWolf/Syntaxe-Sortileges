/*
  © 2026 Louis Guillory (Silence Wolf) — Tous droits réservés
  Licence : Propriétaire — voir fichier LICENSE
*/

/**
 * Crée un élément : el("p", { class: "x", onclick: f }, "texte", autreElement).
 *
 * RÈGLE : html: injecte du HTML brut. On ne lui passe QUE du contenu écrit par nous (cours, explications).
 * Jamais une valeur venue du joueur, d'un fichier importé ou de l'URL : pour ça, un enfant texte suffit.
 */
export function el(balise, attributs = {}, ...enfants) {
  const noeud = document.createElement(balise);
  for (const [cle, valeur] of Object.entries(attributs ?? {})) {
    if (valeur === undefined || valeur === null || valeur === false) continue;
    if (cle.startsWith("on") && typeof valeur === "function") noeud.addEventListener(cle.slice(2), valeur);
    else if (cle === "html") noeud.innerHTML = valeur;
    else if (cle === "class") noeud.className = valeur;
    else noeud.setAttribute(cle, valeur === true ? "" : valeur);
  }
  for (const enfant of enfants.flat()) {
    if (enfant === null || enfant === undefined || enfant === false) continue;
    noeud.append(enfant instanceof Node ? enfant : document.createTextNode(String(enfant)));
  }
  return noeud;
}

export function blocCode(code) {
  return el("pre", { class: "bloc" }, el("code", {}, code));
}

export function melanger(liste) {
  const copie = [...liste];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

/** Dans une zone de code, Tab insère quatre espaces au lieu de quitter le champ. */
export function tabulationEnEspaces(zone) {
  zone.addEventListener("keydown", (evenement) => {
    if (evenement.key !== "Tab" || evenement.shiftKey) return;
    evenement.preventDefault();
    const debut = zone.selectionStart;
    zone.setRangeText("    ", debut, zone.selectionEnd, "end");
    zone.dispatchEvent(new Event("input"));
  });
}
