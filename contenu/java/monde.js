/*
  © 2026 Louis Guillory (Silence Wolf) — Tous droits réservés
  Licence : Propriétaire — voir fichier LICENSE

  Monde Java — PROVISOIRE. Habillage minimal pour le brouillon du 09/12/2026 ;
  la vraie bible du monde se fera en atelier (docs/univers/TEMPLATE-bible-monde.md).
*/

import { chapitresBases } from "./chapitres-bases.js";
import { chapitresObjet } from "./chapitres-objet.js";
import { chapitresAvance } from "./chapitres-avance.js";

export const monde = {
  id: "java",
  nom: "L'Île de Kopi",
  nomCourt: "Île de Kopi",
  mentor: "Bréva",
  accueil:
    "« Bienvenue sur Kopi, l'île où les sorts se torréfient comme du café. Ici, chaque formule doit être écrite à la lettre, " +
    "classée, typée, puis passée au four du compilateur. Je suis Bréva, maîtresse torréfactrice. Dis-moi ton nom. »",
  intro:
    "« Le volcan de Kopi ne pardonne pas les approximations : un point-virgule oublié, et la fournée est perdue. " +
    "Mais un sort Java bien écrit tourne partout, de la plus petite grotte aux plus grandes forteresses. Suis le sentier, chapitre après chapitre. » — Bréva",
  chapitres: [...chapitresBases, ...chapitresObjet, ...chapitresAvance],
};
