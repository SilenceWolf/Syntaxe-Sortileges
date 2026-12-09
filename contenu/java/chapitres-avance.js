/*
  © 2026 Louis Guillory (Silence Wolf) — Tous droits réservés
  Licence : Propriétaire — voir fichier LICENSE

  Chapitres 15 à 20 : exceptions, collections, lambdas, enums et records, interfaces graphiques Swing.
*/

import { J, dansMain } from "./outils-contenu.js";

const SWING_MANUEL = "Cet exercice ouvre une fenêtre : le site ne peut pas la vérifier tout seul. Quand elle fait ce qui est demandé, clique sur « ✓ Ça marche ».";

export const chapitresAvance = [
  {
    id: "j15",
    num: 15,
    lieu: "Le Volcan des erreurs",
    sujet: "Exceptions : try, catch, finally, throw, throws",
    intro: "« Le volcan gronde parfois. Un bon torréfacteur ne s'enfuit pas : il prévoit ce qui peut mal tourner et rattrape la fournée. »",
    cours: `
<h2>Quand ça casse</h2>
<p>Une <strong>exception</strong> est un objet lancé quand quelque chose tourne mal à l'exécution : division par zéro (<code>ArithmeticException</code>), case hors tableau, <code>null</code> (<code>NullPointerException</code>), texte qui n'est pas un nombre (<code>NumberFormatException</code>)… Si personne ne la rattrape, le programme s'arrête.</p>
<h2>try / catch / finally</h2>
<pre class="bloc">try {
    int n = Integer.parseInt(texte);       // peut échouer
    System.out.println(100 / n);           // peut échouer aussi
} catch (NumberFormatException e) {
    System.out.println("Ce n'est pas un nombre");
} catch (ArithmeticException e) {
    System.out.println("Division par zéro : " + e.getMessage());
} finally {
    System.out.println("Toujours exécuté");
}</pre>
<p>Dès qu'une ligne du <code>try</code> lance une exception, la suite du <code>try</code> est sautée et Java cherche le premier <code>catch</code> qui correspond.</p>
<h2>Lancer soi-même</h2>
<pre class="bloc">void retirer(int montant) {
    if (montant &gt; solde) {
        throw new IllegalArgumentException("Solde insuffisant");
    }
    solde -= montant;
}</pre>
<h2>Vérifiées ou non</h2>
<ul>
<li>Les exceptions <strong>non vérifiées</strong> (<code>RuntimeException</code> et ses filles) : le compilateur ne dit rien.</li>
<li>Les exceptions <strong>vérifiées</strong> (<code>IOException</code>, <code>Exception</code>…) : le compilateur exige soit un <code>try/catch</code>, soit d'annoncer <code>throws</code> dans la signature : <code>void lire() throws IOException</code>.</li>
</ul>
<h2>Ta propre exception</h2>
<pre class="bloc">class FourEteintException extends Exception {
    FourEteintException(String message) { super(message); }
}</pre>`,
    exemples: [
      { titre: "rattraper la fournée", entree: "abc", code: dansMain(J`Scanner sc = new Scanner(System.in);
String texte = sc.nextLine();
try {
    int n = Integer.parseInt(texte);
    System.out.println("100 / " + n + " = " + 100 / n);
} catch (NumberFormatException e) {
    System.out.println("« " + texte + " » n'est pas un nombre");
} catch (ArithmeticException e) {
    System.out.println("Division par zéro : " + e.getMessage());
} finally {
    System.out.println("Fin du calcul");
}`, { imports: "import java.util.Scanner;" }) },
    ],
    exercices: [
      {
        id: "j15-1",
        type: "sortie",
        question: "<p>Qu'affiche ce code ?</p>",
        code: dansMain(J`try {
    System.out.println("A");
    int x = 10 / 0;
    System.out.println("B");
} catch (ArithmeticException e) {
    System.out.println("C");
} finally {
    System.out.println("D");
}
System.out.println("E");`),
        attendu: "A\nC\nD\nE",
        explication: "La division lance l'exception : « B » est sauté, le <code>catch</code> affiche C, le <code>finally</code> D, puis le programme continue normalement.",
      },
      {
        id: "j15-2",
        type: "qcm",
        question: "<p>Quelle exception lance <code>Integer.parseInt(\"douze\")</code> ?</p>",
        choix: ["<code>ArithmeticException</code>", "<code>NumberFormatException</code>", "<code>NullPointerException</code>", "aucune, elle renvoie 0"],
        bonne: 1,
      },
      {
        id: "j15-3",
        type: "trous",
        question: "<p>Complète : la méthode refuse un âge négatif.</p>",
        code: J`static void verifierAge(int age) {
    if (age < 0) {
        [[throw]] [[new]] IllegalArgumentException("Âge négatif");
    }
}

[[try]] {
    verifierAge(-3);
} [[catch]] (IllegalArgumentException e) {
    System.out.println(e.[[getMessage]]());
}`,
      },
      {
        id: "j15-4",
        type: "atelier",
        question: "<p>Lis des lignes au clavier jusqu'à la fin de l'entrée (<code>sc.hasNextLine()</code>). Additionne celles qui sont des entiers et compte les autres. Pour l'entrée proposée, affiche :</p><pre class=\"bloc\">Somme : 42\nLignes ignorées : 2</pre>",
        depart: dansMain("Scanner sc = new Scanner(System.in);\nint somme = 0;\nint ignorees = 0;\nwhile (sc.hasNextLine()) {\n    String ligne = sc.nextLine();\n    // à toi\n}\n", { imports: "import java.util.Scanner;" }),
        entree: "10\ndouze\n30\n\n2",
        attendu: "Somme : 42\nLignes ignorées : 2",
        indice: "un <code>try</code> autour de <code>Integer.parseInt(ligne)</code>, et <code>ignorees++</code> dans le <code>catch (NumberFormatException e)</code>.",
        solution: dansMain(J`Scanner sc = new Scanner(System.in);
int somme = 0;
int ignorees = 0;
while (sc.hasNextLine()) {
    String ligne = sc.nextLine();
    try {
        somme += Integer.parseInt(ligne);
    } catch (NumberFormatException e) {
        ignorees++;
    }
}
System.out.println("Somme : " + somme);
System.out.println("Lignes ignorées : " + ignorees);`, { imports: "import java.util.Scanner;" }),
      },
    ],
  },

  {
    id: "j16",
    num: 16,
    lieu: "Les Greniers sans fond",
    sujet: "Collections : ArrayList, HashMap, HashSet, génériques",
    intro: "« Les étagères de l'entrepôt avaient une taille fixe. Les greniers, eux, s'agrandissent à mesure qu'on y range. »",
    cours: `
<h2>ArrayList : une liste qui grandit</h2>
<pre class="bloc">import java.util.ArrayList;
import java.util.List;

List&lt;String&gt; sacs = new ArrayList&lt;&gt;();
sacs.add("Moka");          // ajoute à la fin
sacs.add("Kona");
sacs.get(0);               // "Moka"
sacs.size();               // 2 (pas length !)
sacs.remove("Moka");
sacs.contains("Kona");     // true</pre>
<p><code>&lt;String&gt;</code> est le <strong>type générique</strong> : la liste ne contient que des <code>String</code>, le compilateur le vérifie. Pour des nombres, on écrit <code>List&lt;Integer&gt;</code> (la classe « enveloppe » de <code>int</code>), pas <code>List&lt;int&gt;</code>.</p>
<h2>Map : des paires clé → valeur</h2>
<pre class="bloc">Map&lt;String, Integer&gt; stock = new HashMap&lt;&gt;();
stock.put("Moka", 12);
stock.put("Moka", 15);                  // remplace
stock.get("Moka");                      // 15
stock.getOrDefault("Java", 0);          // 0 si absent
for (Map.Entry&lt;String, Integer&gt; e : stock.entrySet()) {
    System.out.println(e.getKey() + " : " + e.getValue());
}</pre>
<p class="piege"><code>HashMap</code> ne garde <strong>aucun ordre</strong>. Pour l'ordre d'insertion, <code>LinkedHashMap</code> ; pour l'ordre alphabétique des clés, <code>TreeMap</code>.</p>
<h2>Set : sans doublons</h2>
<pre class="bloc">Set&lt;String&gt; vus = new HashSet&lt;&gt;();
vus.add("Moka");
vus.add("Moka");    // ignoré
vus.size();         // 1</pre>
<h2>Trier</h2>
<p><code>Collections.sort(liste)</code> ou <code>liste.sort(null)</code> pour l'ordre naturel.</p>
<p class="piege">Ne retire pas d'éléments d'une liste pendant un <code>for (x : liste)</code> : <code>ConcurrentModificationException</code>. Utilise <code>liste.removeIf(...)</code> (chapitre suivant).</p>`,
    exemples: [
      { titre: "le grenier", code: dansMain(J`List<String> sacs = new ArrayList<>();
sacs.add("Moka");
sacs.add("Kona");
sacs.add("Java");
Collections.sort(sacs);
System.out.println(sacs + " (" + sacs.size() + " sacs)");

Map<String, Integer> stock = new TreeMap<>();
stock.put("Moka", 12);
stock.put("Arabica", 3);
stock.put("Moka", stock.get("Moka") + 1);
for (Map.Entry<String, Integer> e : stock.entrySet()) {
    System.out.println(e.getKey() + " : " + e.getValue());
}`, { imports: "import java.util.*;" }) },
    ],
    exercices: [
      {
        id: "j16-1",
        type: "sortie",
        question: "<p>Qu'affiche ce code ?</p>",
        code: dansMain(J`List<Integer> l = new ArrayList<>();
l.add(5);
l.add(8);
l.add(0, 1);
System.out.println(l);
System.out.println(l.size());`, { imports: "import java.util.*;" }),
        attendu: "[1, 5, 8]\n3",
        explication: "<code>add(0, 1)</code> insère 1 en position 0 et décale les autres.",
      },
      {
        id: "j16-2",
        type: "qcm",
        question: "<p>Pourquoi <code>List&lt;int&gt;</code> ne compile-t-il pas ?</p>",
        choix: ["Il faut écrire <code>List&lt;Int&gt;</code>", "Les génériques n'acceptent que des classes : on écrit <code>List&lt;Integer&gt;</code>", "Il manque l'import", "Une liste ne peut contenir que du texte"],
        bonne: 1,
        explication: "Les génériques prennent des types objets. Java convertit tout seul entre <code>int</code> et <code>Integer</code> (« autoboxing »).",
      },
      {
        id: "j16-3",
        type: "trous",
        question: "<p>Complète pour compter les occurrences de chaque mot.</p>",
        code: J`Map<String, Integer> compte = new [[HashMap|TreeMap|LinkedHashMap]]<>();
for (String mot : mots) {
    compte.[[put]](mot, compte.[[getOrDefault]](mot, 0) + 1);
}`,
      },
      {
        id: "j16-4",
        type: "atelier",
        question: "<p>Lis les mots de l'entrée (avec <code>sc.hasNext()</code> / <code>sc.next()</code>) et affiche combien de fois chacun apparaît, <strong>par ordre alphabétique</strong> :</p><pre class=\"bloc\">java : 2\nkona : 1\nmoka : 3</pre>",
        depart: dansMain("Scanner sc = new Scanner(System.in);\n// une Map triée par clé, puis un affichage", { imports: "import java.util.*;" }),
        entree: "moka java moka kona moka java",
        attendu: "java : 2\nkona : 1\nmoka : 3",
        indice: "<code>TreeMap</code> garde les clés dans l'ordre alphabétique.",
        solution: dansMain(J`Scanner sc = new Scanner(System.in);
Map<String, Integer> compte = new TreeMap<>();
while (sc.hasNext()) {
    String mot = sc.next();
    compte.put(mot, compte.getOrDefault(mot, 0) + 1);
}
for (Map.Entry<String, Integer> e : compte.entrySet()) {
    System.out.println(e.getKey() + " : " + e.getValue());
}`, { imports: "import java.util.*;" }),
      },
    ],
  },

  {
    id: "j17",
    num: 17,
    lieu: "La Rivière des flux",
    sujet: "Lambdas, références de méthodes, streams",
    intro: "« Plutôt que de porter chaque grain à la main, on les jette dans la rivière : elle les trie, les lave et les compte en chemin. »",
    cours: `
<h2>Lambda : une fonction en une ligne</h2>
<pre class="bloc">(a, b) -&gt; a + b          // prend a et b, renvoie a + b
s -&gt; s.length() &gt; 3       // prend s, renvoie un boolean
() -&gt; System.out.println("hop")</pre>
<p>Une lambda s'utilise là où Java attend une <strong>interface fonctionnelle</strong> (une interface à une seule méthode) : <code>Comparator</code>, <code>Runnable</code>, <code>Predicate</code>, <code>Function</code>…</p>
<pre class="bloc">noms.sort((a, b) -&gt; a.length() - b.length());   // trier par longueur
noms.removeIf(n -&gt; n.isEmpty());
noms.forEach(n -&gt; System.out.println(n));
noms.forEach(System.out::println);              // référence de méthode, même effet</pre>
<h2>Streams : une chaîne de traitements</h2>
<pre class="bloc">List&lt;Integer&gt; notes = List.of(12, 7, 18, 9, 15);
List&lt;Integer&gt; bonnes = notes.stream()
        .filter(n -&gt; n &gt;= 10)      // garde
        .map(n -&gt; n * 5)           // transforme
        .sorted()                  // trie
        .toList();                 // ramasse (Java 16+)
int total = notes.stream().mapToInt(n -&gt; n).sum();
long combien = notes.stream().filter(n -&gt; n &lt; 10).count();</pre>
<p>Un stream ne modifie pas la liste d'origine. Il se lit de haut en bas : « prends les notes, garde celles ≥ 10, multiplie, trie, mets dans une liste ».</p>
<p class="astuce"><code>Collectors.joining(", ")</code> colle des textes ; <code>Collectors.groupingBy(...)</code> range par catégorie.</p>`,
    exemples: [
      { titre: "la rivière", code: dansMain(J`List<String> sacs = new ArrayList<>(List.of("Moka", "Kona", "Java", "Arabica", ""));
sacs.removeIf(s -> s.isEmpty());
sacs.sort((a, b) -> a.length() - b.length());
System.out.println(sacs);

List<Integer> notes = List.of(12, 7, 18, 9, 15);
System.out.println(notes.stream().filter(n -> n >= 10).map(n -> n * 5).sorted().toList());
System.out.println("Somme : " + notes.stream().mapToInt(n -> n).sum());
System.out.println(sacs.stream().map(String::toUpperCase).collect(Collectors.joining(" | ")));`, { imports: "import java.util.*;\nimport java.util.stream.*;" }) },
    ],
    exercices: [
      {
        id: "j17-1",
        type: "sortie",
        question: "<p>Qu'affiche ce code ?</p>",
        code: dansMain(J`List<Integer> l = List.of(3, 8, 1, 6, 5);
System.out.println(l.stream().filter(x -> x > 4).map(x -> x * 10).toList());`, { imports: "import java.util.*;" }),
        attendu: "[80, 60, 50]",
        explication: "On garde 8, 6 et 5 (dans l'ordre d'origine), puis on les multiplie par 10.",
      },
      {
        id: "j17-2",
        type: "qcm",
        question: "<p>Laquelle de ces lambdas teste si un texte commence par « K » ?</p>",
        choix: ['<code>s -&gt; s.startsWith("K")</code>', '<code>s =&gt; s.startsWith("K")</code>', '<code>(s) { return s.startsWith("K"); }</code>', '<code>s.startsWith("K") -&gt; s</code>'],
        bonne: 0,
        explication: "En Java, la flèche s'écrit <code>-&gt;</code> (en JavaScript c'est <code>=&gt;</code>).",
      },
      {
        id: "j17-3",
        type: "trous",
        question: "<p>Complète pour obtenir la somme des longueurs des noms de plus de 3 lettres.</p>",
        code: J`int total = noms.stream()
        .[[filter]](n -> n.length() > 3)
        .[[mapToInt]](n -> n.length())
        .[[sum]]();`,
      },
      {
        id: "j17-4",
        type: "atelier",
        question: "<p>À partir de la liste donnée, affiche en <strong>une seule chaîne de stream</strong> les prénoms de plus de 3 lettres, sans doublon, en majuscules, triés, séparés par des virgules :</p><pre class=\"bloc\">BRÉVA, LINUS, OSTRO</pre>",
        depart: dansMain(J`List<String> prenoms = List.of("Ostro", "Ada", "Linus", "Bréva", "Tom", "Linus");
// à toi`, { imports: "import java.util.*;\nimport java.util.stream.*;" }),
        attendu: "BRÉVA, LINUS, OSTRO",
        indice: "<code>filter</code>, <code>distinct</code>, <code>map(String::toUpperCase)</code>, <code>sorted</code>, puis <code>collect(Collectors.joining(\", \"))</code>.",
        solution: dansMain(J`List<String> prenoms = List.of("Ostro", "Ada", "Linus", "Bréva", "Tom", "Linus");
String resultat = prenoms.stream()
        .filter(p -> p.length() > 3)
        .distinct()
        .map(String::toUpperCase)
        .sorted()
        .collect(Collectors.joining(", "));
System.out.println(resultat);`, { imports: "import java.util.*;\nimport java.util.stream.*;" }),
      },
    ],
  },

  {
    id: "j18",
    num: 18,
    lieu: "Le Cadastre de l'île",
    sujet: "enum, record, switch sur les types",
    intro: "« Au cadastre, chaque parcelle a une catégorie fixée par la loi, et chaque fiche, une fois signée, ne se modifie plus. »",
    cours: `
<h2>enum : une liste fermée de valeurs</h2>
<pre class="bloc">enum Torrefaction { CLAIRE, MOYENNE, FONCEE }

Torrefaction t = Torrefaction.MOYENNE;
t.name();          // "MOYENNE"
t.ordinal();       // 1
Torrefaction.values();   // toutes les valeurs, dans l'ordre</pre>
<p>Un <code>enum</code> peut avoir des attributs, un constructeur et des méthodes :</p>
<pre class="bloc">enum Taille {
    PETIT(150), MOYEN(250), GRAND(350);
    final int ml;
    Taille(int ml) { this.ml = ml; }
}</pre>
<p>Il se marie très bien avec <code>switch</code> : <code>case CLAIRE -&gt; ...</code></p>
<h2>record : une fiche immuable (Java 16+)</h2>
<pre class="bloc">record Commande(String produit, int quantite) { }

Commande c = new Commande("Moka", 3);
c.produit();       // "Moka" (pas getProduit())
System.out.println(c);   // Commande[produit=Moka, quantite=3]</pre>
<p>Un <code>record</code> écrit pour toi le constructeur, les accesseurs, <code>equals</code>, <code>hashCode</code> et <code>toString</code>. Ses champs sont <code>final</code>.</p>
<p class="astuce">Tu peux ajouter des méthodes à un record, et vérifier les valeurs dans un « constructeur compact » : <code>Commande { if (quantite &lt;= 0) throw new IllegalArgumentException(); }</code></p>`,
    exemples: [
      { titre: "le cadastre", code: J`enum Taille {
    PETIT(150), MOYEN(250), GRAND(350);

    final int ml;

    Taille(int ml) { this.ml = ml; }
}

record Commande(String produit, Taille taille, int quantite) {
    int volumeTotal() { return taille.ml * quantite; }
}

public class Main {
    public static void main(String[] args) {
        Commande c = new Commande("Moka", Taille.MOYEN, 3);
        System.out.println(c);
        System.out.println(c.produit() + " : " + c.volumeTotal() + " ml");
        for (Taille t : Taille.values()) {
            String avis = switch (t) {
                case PETIT -> "pour goûter";
                case MOYEN -> "le classique";
                case GRAND -> "pour une nuit de révisions";
            };
            System.out.println(t + " (" + t.ml + " ml) : " + avis);
        }
    }
}` },
    ],
    exercices: [
      {
        id: "j18-1",
        type: "sortie",
        question: "<p>Qu'affiche ce programme ?</p>",
        code: J`record Point(int x, int y) { }

public class Main {
    public static void main(String[] args) {
        Point a = new Point(2, 3);
        Point b = new Point(2, 3);
        System.out.println(a);
        System.out.println(a.equals(b));
        System.out.println(a.x() + b.y());
    }
}`,
        attendu: "Point[x=2, y=3]\ntrue\n5",
        explication: "Le record génère <code>toString</code> et un <code>equals</code> qui compare les champs.",
      },
      {
        id: "j18-2",
        type: "qcm",
        question: "<p>Avec <code>record Commande(String produit, int quantite)</code>, comment lire le produit de <code>c</code> ?</p>",
        choix: ["<code>c.getProduit()</code>", "<code>c.produit()</code>", "<code>c.produit</code> uniquement", "<code>Commande.produit(c)</code>"],
        bonne: 1,
      },
      {
        id: "j18-3",
        type: "trous",
        question: "<p>Complète l'enum et le switch.</p>",
        code: J`[[enum]] Feu { VERT, ORANGE, ROUGE }

Feu f = Feu.[[ROUGE]];
String action = switch (f) {
    case VERT -> "passe";
    case ORANGE -> "ralentis";
    case ROUGE -> "arrête-toi";
};`,
      },
      {
        id: "j18-4",
        type: "atelier",
        question: "<p>Écris l'enum <code>Saison</code> (PRINTEMPS, ETE, AUTOMNE, HIVER) avec une méthode <code>suivante()</code> qui renvoie la saison d'après (après HIVER vient PRINTEMPS). Le <code>main</code> doit afficher :</p><pre class=\"bloc\">ETE\nPRINTEMPS</pre>",
        depart: J`enum Saison {
    PRINTEMPS, ETE, AUTOMNE, HIVER;

    // méthode suivante()
}

public class Main {
    public static void main(String[] args) {
        System.out.println(Saison.PRINTEMPS.suivante());
        System.out.println(Saison.HIVER.suivante());
    }
}`,
        attendu: "ETE\nPRINTEMPS",
        indice: "<code>values()</code> donne le tableau des saisons et <code>ordinal()</code> la position ; pense au <code>%</code>.",
        solution: J`enum Saison {
    PRINTEMPS, ETE, AUTOMNE, HIVER;

    Saison suivante() {
        Saison[] toutes = values();
        return toutes[(ordinal() + 1) % toutes.length];
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(Saison.PRINTEMPS.suivante());
        System.out.println(Saison.HIVER.suivante());
    }
}`,
      },
    ],
  },

  {
    id: "j19",
    num: 19,
    lieu: "Les Vitraux de la tour",
    sujet: "Interfaces graphiques Swing : fenêtres, composants, mises en page",
    intro: "« Au sommet de la tour, les sorts prennent forme : des fenêtres, des boutons, des champs. Le texte devient image. »",
    cours: `
<h2>La première fenêtre</h2>
<pre class="bloc">import javax.swing.*;

JFrame fenetre = new JFrame("Ma tour");
fenetre.setSize(300, 200);
fenetre.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
fenetre.add(new JLabel("Bienvenue au sommet"));
fenetre.setVisible(true);      // à faire EN DERNIER</pre>
<p>Ici, la fenêtre s'affiche dans le cadre blanc sous l'éditeur. Le premier lancement d'une fenêtre prend un peu plus de temps.</p>
<h2>Les composants de base</h2>
<table class="simple">
<tr><th>Composant</th><th>Rôle</th></tr>
<tr><td><code>JLabel</code></td><td>texte affiché</td></tr>
<tr><td><code>JButton</code></td><td>bouton</td></tr>
<tr><td><code>JTextField</code></td><td>champ de saisie d'une ligne</td></tr>
<tr><td><code>JTextArea</code></td><td>zone de texte multiligne</td></tr>
<tr><td><code>JCheckBox</code>, <code>JComboBox</code></td><td>case à cocher, liste déroulante</td></tr>
<tr><td><code>JPanel</code></td><td>conteneur pour regrouper d'autres composants</td></tr>
</table>
<h2>Mises en page (layouts)</h2>
<ul>
<li><code>FlowLayout</code> : les composants à la suite, comme des mots (défaut des <code>JPanel</code>).</li>
<li><code>BorderLayout</code> : cinq zones <code>NORTH</code>, <code>SOUTH</code>, <code>EAST</code>, <code>WEST</code>, <code>CENTER</code> (défaut des <code>JFrame</code>).</li>
<li><code>GridLayout(lignes, colonnes)</code> : une grille de cases égales.</li>
</ul>
<pre class="bloc">JPanel haut = new JPanel(new FlowLayout());
haut.add(new JLabel("Nom :"));
haut.add(new JTextField(10));
fenetre.add(haut, BorderLayout.NORTH);
fenetre.add(new JButton("Valider"), BorderLayout.SOUTH);</pre>
<p class="astuce">En vrai projet, on lance l'interface avec <code>SwingUtilities.invokeLater(() -&gt; { ... });</code> pour qu'elle tourne dans le bon fil d'exécution. On le fait dans les exemples.</p>`,
    exemples: [
      { titre: "la première fenêtre", code: J`import javax.swing.*;
import java.awt.*;

public class Main {
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            JFrame fenetre = new JFrame("Ma tour");
            fenetre.setSize(320, 180);
            fenetre.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);

            JPanel haut = new JPanel(new FlowLayout());
            haut.add(new JLabel("Nom :"));
            haut.add(new JTextField(10));

            fenetre.add(haut, BorderLayout.NORTH);
            fenetre.add(new JLabel("Bienvenue au sommet", SwingConstants.CENTER), BorderLayout.CENTER);
            fenetre.add(new JButton("Valider"), BorderLayout.SOUTH);
            fenetre.setVisible(true);
        });
    }
}` },
    ],
    exercices: [
      {
        id: "j19-1",
        type: "qcm",
        question: "<p>Quelle mise en page place les composants en cinq zones (nord, sud, est, ouest, centre) ?</p>",
        choix: ["<code>FlowLayout</code>", "<code>GridLayout</code>", "<code>BorderLayout</code>", "<code>BoxLayout</code>"],
        bonne: 2,
      },
      {
        id: "j19-2",
        type: "parsons",
        question: "<p>Remets dans l'ordre la création d'une fenêtre (dans <code>main</code>).</p>",
        lignes: ['JFrame f = new JFrame("Vitrail");', "f.setSize(300, 200);", "f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);", 'f.add(new JLabel("Bonjour"));', "f.setVisible(true);"],
        explication: "On crée, on configure, on remplit, et on rend visible en dernier : sinon les composants ajoutés après peuvent ne pas apparaître.",
      },
      {
        id: "j19-3",
        type: "atelier",
        question: "<p>Crée une fenêtre titrée <strong>Calculatrice</strong> qui contient une grille de 4 × 3 boutons : <code>7 8 9 / 4 5 6 / 1 2 3 / C 0 =</code> (utilise <code>GridLayout</code>).</p>",
        manuel: SWING_MANUEL,
        depart: J`import javax.swing.*;
import java.awt.*;

public class Main {
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            JFrame f = new JFrame("Calculatrice");
            f.setSize(240, 300);
            f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            // une grille de boutons
            f.setVisible(true);
        });
    }
}`,
        solution: J`import javax.swing.*;
import java.awt.*;

public class Main {
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            JFrame f = new JFrame("Calculatrice");
            f.setSize(240, 300);
            f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            JPanel grille = new JPanel(new GridLayout(4, 3, 4, 4));
            String[] touches = {"7", "8", "9", "4", "5", "6", "1", "2", "3", "C", "0", "="};
            for (String t : touches) {
                grille.add(new JButton(t));
            }
            f.add(grille);
            f.setVisible(true);
        });
    }
}`,
      },
      {
        id: "j19-4",
        type: "atelier",
        question: "<p>Crée un formulaire « Inscription » : en haut un titre centré, au centre deux lignes <em>Nom</em> et <em>Ville</em> chacune avec un <code>JLabel</code> et un <code>JTextField</code> (astuce : <code>GridLayout(2, 2)</code>), en bas un bouton <em>Envoyer</em>.</p>",
        manuel: SWING_MANUEL,
        depart: J`import javax.swing.*;
import java.awt.*;

public class Main {
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            JFrame f = new JFrame("Inscription");
            f.setSize(320, 180);
            f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            // à toi : BorderLayout.NORTH, CENTER, SOUTH
            f.setVisible(true);
        });
    }
}`,
        solution: J`import javax.swing.*;
import java.awt.*;

public class Main {
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            JFrame f = new JFrame("Inscription");
            f.setSize(320, 180);
            f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            f.add(new JLabel("Inscription à la guilde", SwingConstants.CENTER), BorderLayout.NORTH);
            JPanel champs = new JPanel(new GridLayout(2, 2, 6, 6));
            champs.add(new JLabel("Nom :"));
            champs.add(new JTextField());
            champs.add(new JLabel("Ville :"));
            champs.add(new JTextField());
            f.add(champs, BorderLayout.CENTER);
            f.add(new JButton("Envoyer"), BorderLayout.SOUTH);
            f.setVisible(true);
        });
    }
}`,
      },
    ],
  },

  {
    id: "j20",
    num: 20,
    lieu: "Le Phare de Kopi",
    sujet: "Swing interactif : événements, écouteurs, dessin",
    intro: "« Le phare ne fait pas qu'éclairer : il répond aux navires. Un bouton qu'on clique, un champ qu'on remplit, et l'interface réagit. »",
    cours: `
<h2>Réagir à un clic</h2>
<pre class="bloc">JButton bouton = new JButton("Allumer");
JLabel etat = new JLabel("Éteint");
bouton.addActionListener(e -&gt; etat.setText("Allumé !"));</pre>
<p><code>addActionListener</code> prend une lambda (l'interface <code>ActionListener</code> n'a qu'une méthode) : elle est appelée à chaque clic. C'est la <strong>programmation événementielle</strong> : ton code ne se déroule plus de haut en bas, il attend des événements.</p>
<h2>Lire et écrire dans les composants</h2>
<ul>
<li><code>champ.getText()</code> / <code>champ.setText("...")</code> pour un <code>JTextField</code> ou un <code>JLabel</code>.</li>
<li><code>Integer.parseInt(champ.getText())</code> pour un nombre (attention à <code>NumberFormatException</code>).</li>
<li><code>JOptionPane.showMessageDialog(fenetre, "Message")</code> ouvre une petite boîte de dialogue.</li>
</ul>
<h2>Dessiner</h2>
<pre class="bloc">class Toile extends JPanel {
    @Override
    protected void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(Color.ORANGE);
        g.fillOval(50, 50, 80, 80);     // x, y, largeur, hauteur
        g.setColor(Color.BLACK);
        g.drawString("Phare", 65, 150);
    }
}</pre>
<p>Pour redessiner après un changement : <code>toile.repaint()</code>. L'origine (0, 0) est en haut à gauche, y descend.</p>
<p class="astuce">Garde les données (le modèle) séparées de l'affichage (la vue) : un compteur dans une variable, et le label qui l'affiche. C'est le début de l'architecture MVC.</p>`,
    exemples: [
      { titre: "le phare", code: J`import javax.swing.*;
import java.awt.*;

public class Main {
    static boolean allume = false;

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            JFrame f = new JFrame("Phare");
            f.setSize(260, 260);
            f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);

            JPanel toile = new JPanel() {
                @Override
                protected void paintComponent(Graphics g) {
                    super.paintComponent(g);
                    g.setColor(allume ? Color.ORANGE : Color.DARK_GRAY);
                    g.fillOval(80, 30, 90, 90);
                    g.setColor(Color.BLACK);
                    g.fillRect(105, 120, 40, 70);
                }
            };
            JButton bouton = new JButton("Allumer / éteindre");
            bouton.addActionListener(e -> {
                allume = !allume;
                toile.repaint();
            });

            f.add(toile, BorderLayout.CENTER);
            f.add(bouton, BorderLayout.SOUTH);
            f.setVisible(true);
        });
    }
}` },
    ],
    exercices: [
      {
        id: "j20-1",
        type: "qcm",
        question: "<p>Quelle méthode branche du code sur le clic d'un <code>JButton</code> ?</p>",
        choix: ["<code>onClick</code>", "<code>addActionListener</code>", "<code>setAction</code>", "<code>addMouseListener</code> uniquement"],
        bonne: 1,
      },
      {
        id: "j20-2",
        type: "trous",
        question: "<p>Complète : à chaque clic, le compteur augmente et le label l'affiche.</p>",
        code: J`int[] clics = {0};
JLabel label = new JLabel("0");
JButton bouton = new JButton("+1");
bouton.[[addActionListener]](e -> {
    clics[0]++;
    label.[[setText]]("" + clics[0]);
});`,
        explication: "Une lambda ne peut modifier que des variables « effectivement finales » : on passe par une case de tableau (ou un attribut) pour garder le compteur.",
      },
      {
        id: "j20-3",
        type: "atelier",
        question: "<p>Crée un compteur : un label au centre qui affiche <code>0</code>, un bouton <strong>+1</strong> et un bouton <strong>Remise à zéro</strong> en bas (dans un <code>JPanel</code>).</p>",
        manuel: SWING_MANUEL,
        depart: J`import javax.swing.*;
import java.awt.*;

public class Main {
    static int compteur = 0;

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            JFrame f = new JFrame("Compteur");
            f.setSize(260, 160);
            f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            // à toi
            f.setVisible(true);
        });
    }
}`,
        solution: J`import javax.swing.*;
import java.awt.*;

public class Main {
    static int compteur = 0;

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            JFrame f = new JFrame("Compteur");
            f.setSize(260, 160);
            f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);

            JLabel affichage = new JLabel("0", SwingConstants.CENTER);
            affichage.setFont(new Font("SansSerif", Font.BOLD, 36));
            JButton plus = new JButton("+1");
            JButton zero = new JButton("Remise à zéro");
            plus.addActionListener(e -> affichage.setText("" + (++compteur)));
            zero.addActionListener(e -> {
                compteur = 0;
                affichage.setText("0");
            });

            JPanel bas = new JPanel();
            bas.add(plus);
            bas.add(zero);
            f.add(affichage, BorderLayout.CENTER);
            f.add(bas, BorderLayout.SOUTH);
            f.setVisible(true);
        });
    }
}`,
      },
      {
        id: "j20-4",
        type: "atelier",
        question: "<p>Convertisseur : un champ où l'on tape une température en °C, un bouton <strong>Convertir</strong>, et un label qui affiche le résultat en °F (F = C × 9 / 5 + 32). Si le texte n'est pas un nombre, le label affiche <em>Nombre invalide</em>.</p>",
        manuel: SWING_MANUEL,
        depart: J`import javax.swing.*;
import java.awt.*;

public class Main {
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            JFrame f = new JFrame("Convertisseur");
            f.setSize(320, 120);
            f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            f.setLayout(new FlowLayout());
            // un JTextField, un JButton, un JLabel
            f.setVisible(true);
        });
    }
}`,
        solution: J`import javax.swing.*;
import java.awt.*;

public class Main {
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            JFrame f = new JFrame("Convertisseur");
            f.setSize(320, 120);
            f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            f.setLayout(new FlowLayout());

            JTextField celsius = new JTextField(6);
            JButton convertir = new JButton("Convertir");
            JLabel resultat = new JLabel("…");
            convertir.addActionListener(e -> {
                try {
                    double c = Double.parseDouble(celsius.getText().replace(',', '.'));
                    resultat.setText(c * 9 / 5 + 32 + " °F");
                } catch (NumberFormatException ex) {
                    resultat.setText("Nombre invalide");
                }
            });

            f.add(new JLabel("°C :"));
            f.add(celsius);
            f.add(convertir);
            f.add(resultat);
            f.setVisible(true);
        });
    }
}`,
      },
    ],
  },
];
