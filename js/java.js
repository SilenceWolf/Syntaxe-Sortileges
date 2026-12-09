/*
  © 2026 Louis Guillory (Silence Wolf) — Tous droits réservés
  Licence : Propriétaire — voir fichier LICENSE

  Compile et exécute du Java dans le navigateur avec CheerpJ (JVM en WebAssembly).

  - CheerpJ n'est chargé qu'au premier programme lancé : la page reste légère pour qui ne fait que les quiz.
  - Les sources sont écrites dans /str/ (mémoire), javac les compile directement dans /files/
    (IndexedDB de CheerpJ). Pas de sous-dossier (javac s'y bloque) et pas de suppression de la base
    (une suppression en attente bloque CheerpJ) : chaque lancement réécrit ses propres .class.
  - System.out et System.err sont écrits par CheerpJ dans l'élément #console.
  - Ce que le joueur tape pour Scanner est passé par un fichier : un petit lanceur remplace System.in.
  - Un programme Swing ne se termine pas tant que sa fenêtre vit : on rend la main dès qu'elle est ouverte,
    et le lanceur ferme les fenêtres du lancement précédent avant de démarrer.
*/

const CHARGEUR = "https://cjrtnc.leaningtech.com/5.0/loader.js";
const DOSSIER = "/files/";
// démarrer Java la première fois télécharge la JVM : ça peut prendre longtemps, on laisse 2 minutes
const DELAI_MAX_MS = 120000;
// un programme d'exercice tient en quelques secondes ; au-delà, c'est une boucle infinie
const DELAI_EXECUTION_MS = 30000;
const SORTIE_LIGNES_MAX = 200;
const SORTIE_OCTETS_MAX = 64 * 1024;
const MARQUE_TRONQUEE = "\n… sortie tronquée (200 lignes ou 64 Ko au maximum)";
const LANCEUR = "Lanceur__";
const ATTENTE_FENETRE_MS = 4000;

let demarrage = null;
let ecranCree = false;
let occupe = false;
let surveillance = null;

// CheerpJ écrit directement dans #console, sans passer par nous : on surveille ce qu'il ajoute
// et on coupe au-delà du plafond, pour qu'une boucle infinie ne fasse pas exploser la page.
function plafonnerSortie(console) {
  if (surveillance) return;
  surveillance = new MutationObserver(() => {
    const texte = console.textContent;
    if (texte.endsWith(MARQUE_TRONQUEE)) return;
    if (texte.includes(MARQUE_TRONQUEE)) {
      // déjà coupée : on jette ce que CheerpJ a ajouté après la marque
      console.textContent = texte.slice(0, texte.indexOf(MARQUE_TRONQUEE)) + MARQUE_TRONQUEE;
      return;
    }
    const lignes = texte.split("\n");
    if (lignes.length <= SORTIE_LIGNES_MAX && texte.length <= SORTIE_OCTETS_MAX) return;
    console.textContent = lignes.slice(0, SORTIE_LIGNES_MAX).join("\n").slice(0, SORTIE_OCTETS_MAX) + MARQUE_TRONQUEE;
  });
  surveillance.observe(console, { childList: true, characterData: true, subtree: true });
}

function chargerScript(url) {
  return new Promise((resoudre, rejeter) => {
    const balise = document.createElement("script");
    balise.src = url;
    balise.onload = resoudre;
    balise.onerror = () => rejeter(new Error("Impossible de charger CheerpJ (pas de connexion ?)"));
    document.head.appendChild(balise);
  });
}

export function javaDemarre() {
  return demarrage !== null;
}

export function demarrerJava() {
  if (!demarrage) {
    demarrage = chargerScript(CHARGEUR)
      .then(() => window.cheerpjInit({ version: 17, status: "none" }))
      .catch((erreur) => {
        demarrage = null;
        throw erreur;
      });
  }
  return demarrage;
}

function avecDelai(promesse, ms, message) {
  let minuteur;
  const delai = new Promise((_, rejeter) => {
    minuteur = setTimeout(() => rejeter(new Error(message)), ms);
  });
  return Promise.race([promesse, delai]).finally(() => clearTimeout(minuteur));
}

/** Nom de la classe publique qui contient main, sinon de la première classe publique. */
export function classePrincipale(source) {
  const sansCommentaires = source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
  const classes = [...sansCommentaires.matchAll(/public\s+(?:final\s+|abstract\s+)*(?:class|record|enum|interface)\s+(\w+)/g)].map((m) => m[1]);
  return classes[0] ?? null;
}

function utiliseUnEcran(source) {
  return /javax\.swing|java\.awt/.test(source);
}

/** Place la console (et l'écran Swing si besoin) dans le conteneur de l'exercice en cours. */
export function brancherSortie(conteneur) {
  const console = document.getElementById("console");
  conteneur.appendChild(console);
  return console;
}

function brancherEcran(conteneur) {
  const ecran = document.getElementById("ecran-java");
  conteneur.appendChild(ecran);
  if (!ecranCree) {
    window.cheerpjCreateDisplay(-1, -1, ecran);
    ecranCree = true;
  }
}

/**
 * Compile puis exécute un programme. Rend { etape, code, sortie } :
 * etape = "compilation" si javac a échoué (sortie = messages du compilateur), "execution" sinon.
 */
export async function executer(source, { entree = "", conteneur, surEtat = () => {} } = {}) {
  if (occupe) throw new Error("Un programme tourne déjà : attends qu'il finisse.");
  const classe = classePrincipale(source);
  if (!classe) throw new Error("Je ne trouve pas de « public class » dans ton code.");
  if (/^\s*package\s/m.test(source)) throw new Error("Retire la ligne « package » : ici tout est dans un seul fichier.");

  occupe = true;
  try {
    const console = brancherSortie(conteneur);
    plafonnerSortie(console);
    surEtat(javaDemarre() ? "Préparation…" : "Premier lancement : chargement de Java (quelques dizaines de secondes, une seule fois)…");
    await avecDelai(demarrerJava(), DELAI_MAX_MS, "Java n'a pas démarré à temps. Recharge la page et réessaie.");

    const fenetre = utiliseUnEcran(source);

    window.cheerpOSAddStringFile(`/str/${classe}.java`, source);
    window.cheerpOSAddStringFile("/str/entree.txt", entree.endsWith("\n") ? entree : entree + "\n");
    window.cheerpOSAddStringFile(
      `/str/${LANCEUR}.java`,
      `public class ${LANCEUR} { public static void main(String[] a) throws Exception { ` +
        (fenetre ? "for (java.awt.Window w : java.awt.Window.getWindows()) w.dispose(); " : "") +
        `System.setIn(new java.io.FileInputStream("/str/entree.txt")); ${classe}.main(a); } }`
    );

    console.textContent = "";
    surEtat("Compilation…");
    const codeCompilation = await avecDelai(
      window.cheerpjRunMain("com.sun.tools.javac.Main", DOSSIER, "-encoding", "UTF-8", "-nowarn", "-d", DOSSIER, `/str/${classe}.java`, `/str/${LANCEUR}.java`),
      DELAI_MAX_MS,
      "La compilation ne répond plus. Recharge la page et réessaie."
    );
    if (codeCompilation !== 0) {
      return { etape: "compilation", code: codeCompilation, sortie: console.textContent };
    }

    console.textContent = "";
    surEtat("Exécution…");
    // L'écran Swing est créé seulement maintenant : créé avant le premier javac, il bloque CheerpJ.
    if (fenetre) brancherEcran(conteneur);
    if (fenetre) {
      const execution = window.cheerpjRunMain(LANCEUR, DOSSIER);
      execution.catch(() => {});
      const fini = await Promise.race([execution, new Promise((r) => setTimeout(() => r(null), ATTENTE_FENETRE_MS))]);
      return { etape: fini === null ? "fenetre" : "execution", code: fini, sortie: console.textContent };
    }
    const codeExecution = await avecDelai(
      window.cheerpjRunMain(LANCEUR, DOSSIER),
      DELAI_EXECUTION_MS,
      "Ton programme tourne depuis plus de 30 secondes : sûrement une boucle qui ne s'arrête jamais. Recharge la page pour l'arrêter, puis vérifie la condition de ta boucle."
    );
    return { etape: "execution", code: codeExecution, sortie: console.textContent };
  } finally {
    occupe = false;
  }
}

/** Compare deux sorties en ignorant les espaces en fin de ligne et les lignes vides finales. */
export function memeSortie(obtenue, attendue) {
  const normaliser = (texte) =>
    String(texte)
      .replace(/\r\n/g, "\n")
      .split("\n")
      .map((ligne) => ligne.replace(/\s+$/, ""))
      .join("\n")
      .replace(/\n+$/, "");
  return normaliser(obtenue) === normaliser(attendue);
}
