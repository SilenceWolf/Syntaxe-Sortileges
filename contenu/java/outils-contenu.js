/*
  © 2026 Louis Guillory (Silence Wolf) — Tous droits réservés
  Licence : Propriétaire — voir fichier LICENSE

  Aides pour écrire le contenu. J`...` garde les antislashs tels quels (\n reste \n dans le code Java).
*/

export const J = String.raw;

/** Place des instructions dans un programme complet : public class Main { main(...) { ... } }. */
export function dansMain(corps, { avant = "", imports = "", classe = "Main" } = {}) {
  const indenter = (texte, n) => texte.trim().split("\n").map((ligne) => (ligne ? " ".repeat(n) + ligne : ligne)).join("\n");
  return [
    imports.trim(),
    imports.trim() ? "" : null,
    avant.trim() ? avant.trim() + "\n" : null,
    `public class ${classe} {`,
    `    public static void main(String[] args) {`,
    indenter(corps, 8),
    `    }`,
    `}`,
  ].filter((ligne) => ligne !== null).join("\n");
}
