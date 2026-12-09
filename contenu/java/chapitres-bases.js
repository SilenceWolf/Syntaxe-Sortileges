/*
  © 2026 Louis Guillory (Silence Wolf) — Tous droits réservés
  Licence : Propriétaire — voir fichier LICENSE

  Chapitres 1 à 9 : les bases du langage.
*/

import { J, dansMain } from "./outils-contenu.js";

export const chapitresBases = [
  {
    id: "j01",
    num: 1,
    lieu: "Le Port de Kopi",
    sujet: "Premier programme, compilation, affichage",
    intro: "« Tout voyageur commence par se présenter. Un programme Java aussi : il annonce sa classe, puis son point d'entrée, main. »",
    cours: `
<h2>La forme d'un programme</h2>
<p>Un programme Java est rangé dans une <strong>classe</strong>. Le programme démarre toujours par la méthode <code>main</code> :</p>
<pre class="bloc">public class Main {
    public static void main(String[] args) {
        System.out.println("Bonjour Kopi !");
    }
}</pre>
<ul>
  <li><code>public class Main</code> : la classe s'appelle <code>Main</code>. Le fichier doit s'appeler <strong>exactement</strong> <code>Main.java</code> (majuscules comprises).</li>
  <li><code>public static void main(String[] args)</code> : la porte d'entrée. Tu la recopieras telle quelle pendant longtemps, on l'expliquera mot par mot au chapitre des méthodes.</li>
  <li>Chaque instruction se termine par un <code>;</code>. Les accolades <code>{ }</code> délimitent les blocs.</li>
</ul>
<h2>Afficher</h2>
<ul>
  <li><code>System.out.println("texte")</code> affiche le texte <strong>puis va à la ligne</strong>.</li>
  <li><code>System.out.print("texte")</code> affiche sans aller à la ligne.</li>
</ul>
<h2>Commentaires</h2>
<pre class="bloc">// commentaire sur une ligne
/* commentaire
   sur plusieurs lignes */</pre>
<h2>Compiler puis exécuter</h2>
<p>Java est <strong>compilé</strong> : <code>javac Main.java</code> traduit ton code en <em>bytecode</em> (<code>Main.class</code>), puis <code>java Main</code> le fait tourner dans la machine virtuelle Java (JVM). Ici, le bouton ▶ Lancer fait les deux pour toi.</p>
<p class="piege">Java distingue les majuscules : <code>system.out.println</code> ne compile pas, il faut <code>System</code>.</p>`,
    exemples: [
      { titre: "ton premier sort", code: dansMain(J`System.out.println("Bonjour Kopi !");
System.out.print("Je suis ");
System.out.println("arrivé.");`) },
    ],
    exercices: [
      {
        id: "j01-1",
        type: "qcm",
        question: "<p>Un fichier contient <code>public class Potion { ... }</code>. Comment doit-il s'appeler ?</p>",
        choix: ["<code>Potion.java</code>", "<code>potion.java</code>", "<code>Main.java</code>", "<code>Potion.class</code>"],
        bonne: 0,
        explication: "Le nom du fichier est celui de la classe publique, avec la même casse, suivi de <code>.java</code>. Le <code>.class</code> est produit par le compilateur.",
      },
      {
        id: "j01-2",
        type: "sortie",
        question: "<p>Qu'affiche ce programme ?</p>",
        code: dansMain(J`System.out.print("Kopi");
System.out.println(" est");
System.out.println("une île");`),
        attendu: "Kopi est\nune île",
        explication: "<code>print</code> ne va pas à la ligne : « est » se colle à « Kopi ».",
      },
      {
        id: "j01-3",
        type: "parsons",
        question: "<p>Remets ce programme dans l'ordre.</p>",
        lignes: ["public class Bonjour {", "    public static void main(String[] args) {", '        System.out.println("Bonjour Kopi !");', "    }", "}"],
        intrus: ["    public void main(String args) {"],
        explication: "La signature exacte est <code>public static void main(String[] args)</code> : sans <code>static</code> ni <code>[]</code>, Java ne trouve pas le point d'entrée.",
      },
      {
        id: "j01-4",
        type: "atelier",
        question: "<p>Écris un programme qui affiche exactement ces deux lignes :</p><pre class=\"bloc\">Je suis arrivé sur Kopi.\nBréva m'attend.</pre>",
        depart: dansMain("// écris ton code ici"),
        attendu: "Je suis arrivé sur Kopi.\nBréva m'attend.",
        solution: dansMain(J`System.out.println("Je suis arrivé sur Kopi.");
System.out.println("Bréva m'attend.");`),
      },
    ],
  },

  {
    id: "j02",
    num: 2,
    lieu: "La Halle aux types",
    sujet: "Variables et types primitifs",
    intro: "« Ici, chaque sac porte une étiquette : grains entiers, poudre à virgule, vrai ou faux. On ne verse pas un liquide dans un sac à grains. »",
    cours: `
<h2>Déclarer une variable</h2>
<pre class="bloc">type nom = valeur;
int nombreDeSacs = 12;</pre>
<p>Une variable a un <strong>type</strong> fixé une fois pour toutes. On peut changer sa valeur, pas son type.</p>
<h2>Les types primitifs à connaître</h2>
<table class="simple">
<tr><th>Type</th><th>Contient</th><th>Exemple</th></tr>
<tr><td><code>int</code></td><td>entier (jusqu'à environ 2 milliards)</td><td><code>int age = 19;</code></td></tr>
<tr><td><code>long</code></td><td>grand entier</td><td><code>long etoiles = 8000000000L;</code></td></tr>
<tr><td><code>double</code></td><td>nombre à virgule (avec un point !)</td><td><code>double prix = 4.5;</code></td></tr>
<tr><td><code>boolean</code></td><td><code>true</code> ou <code>false</code></td><td><code>boolean ouvert = true;</code></td></tr>
<tr><td><code>char</code></td><td>un seul caractère, entre apostrophes</td><td><code>char note = 'A';</code></td></tr>
</table>
<p><code>String</code> (texte entre guillemets) n'est pas un type primitif mais une classe : remarque la majuscule. On la verra en détail au chapitre 4.</p>
<h2>Affecter, réaffecter</h2>
<pre class="bloc">int sacs = 3;
sacs = sacs + 2;   // sacs vaut maintenant 5</pre>
<p><code>=</code> veut dire « ranger la valeur de droite dans la variable de gauche », pas « est égal ».</p>
<h2>Constantes et <code>var</code></h2>
<ul>
<li><code>final double TVA = 0.2;</code> : une constante, on ne peut plus la modifier.</li>
<li><code>var ville = "Kopi";</code> : Java devine le type (ici <code>String</code>). Le type reste fixé.</li>
</ul>
<h2>Afficher des variables</h2>
<pre class="bloc">System.out.println("Il reste " + sacs + " sacs");</pre>
<p class="astuce">Convention : les variables s'écrivent en <code>camelCase</code> (<code>nombreDeSacs</code>), les constantes en <code>MAJUSCULES</code>.</p>`,
    exemples: [
      { titre: "des sacs bien étiquetés", code: dansMain(J`int sacs = 3;
double prixDuSac = 4.5;
boolean ouvert = true;
char rayon = 'B';
String marchand = "Ostro";
sacs = sacs + 2;
System.out.println(marchand + " a " + sacs + " sacs à " + prixDuSac + " pièces, rayon " + rayon);
System.out.println("Ouvert ? " + ouvert);`) },
    ],
    exercices: [
      {
        id: "j02-1",
        type: "qcm",
        question: "<p>Quel type choisir pour ranger <code>3.75</code> ?</p>",
        choix: ["<code>int</code>", "<code>double</code>", "<code>char</code>", "<code>boolean</code>"],
        bonne: 1,
        explication: "Un nombre à virgule se range dans un <code>double</code>. Un <code>int</code> ne garde que des entiers.",
      },
      {
        id: "j02-2",
        type: "trous",
        question: "<p>Complète avec le bon type.</p>",
        code: J`[[int]] nombreDeSacs = 3;
[[double]] prixDuSac = 4.5;
[[boolean]] ouvert = true;
[[String]] nomDuMarchand = "Ostro";
[[char]] initiale = 'O';`,
        explication: "Attention à <code>String</code> avec une majuscule et à <code>char</code> pour un caractère entre apostrophes.",
      },
      {
        id: "j02-3",
        type: "sortie",
        question: "<p>Qu'affiche ce code ?</p>",
        code: dansMain(J`int a = 7;
int b = a;
a = 10;
System.out.println(a + " " + b);`),
        attendu: "10 7",
        explication: "<code>b = a</code> copie la valeur <em>à ce moment-là</em> (7). Changer <code>a</code> ensuite ne touche pas <code>b</code>.",
      },
      {
        id: "j02-4",
        type: "atelier",
        question: "<p>Déclare trois variables : <code>nom</code> qui vaut <code>\"Bréva\"</code>, <code>age</code> qui vaut <code>57</code> et <code>taille</code> qui vaut <code>1.62</code>, puis affiche exactement :</p><pre class=\"bloc\">Bréva a 57 ans et mesure 1.62 m.</pre><p>Utilise les variables dans l'affichage, n'écris pas les valeurs en dur dans le texte.</p>",
        depart: dansMain("// déclare tes variables puis affiche la phrase"),
        attendu: "Bréva a 57 ans et mesure 1.62 m.",
        solution: dansMain(J`String nom = "Bréva";
int age = 57;
double taille = 1.62;
System.out.println(nom + " a " + age + " ans et mesure " + taille + " m.");`),
      },
    ],
  },

  {
    id: "j03",
    num: 3,
    lieu: "La Balance des calculs",
    sujet: "Opérateurs, division entière, conversions",
    intro: "« La balance de Kopi est honnête mais têtue : partage sept grains entre deux, elle t'en rendra trois chacun et gardera le reste. »",
    cours: `
<h2>Arithmétique</h2>
<p><code>+</code> <code>-</code> <code>*</code> <code>/</code> et <code>%</code> (reste de la division).</p>
<p class="piege"><strong>Division entière</strong> : entre deux <code>int</code>, <code>/</code> coupe la partie décimale. <code>7 / 2</code> vaut <code>3</code>, mais <code>7.0 / 2</code> vaut <code>3.5</code>.</p>
<p><code>7 % 2</code> vaut <code>1</code> : très utile pour savoir si un nombre est pair (<code>n % 2 == 0</code>).</p>
<h2>Raccourcis</h2>
<pre class="bloc">x = x + 5;   // s'écrit aussi
x += 5;
x++;         // ajoute 1
x--;         // retire 1</pre>
<h2>Conversions (cast)</h2>
<pre class="bloc">double d = 3.99;
int i = (int) d;        // 3 : la partie décimale est coupée, pas arrondie
double moyenne = (double) total / nombre;  // évite la division entière</pre>
<h2>Comparaisons et logique</h2>
<p><code>==</code> <code>!=</code> <code>&lt;</code> <code>&lt;=</code> <code>&gt;</code> <code>&gt;=</code> donnent un <code>boolean</code>. On les combine avec <code>&amp;&amp;</code> (et), <code>||</code> (ou), <code>!</code> (non).</p>
<pre class="bloc">boolean majeur = age &gt;= 18;
boolean tarifReduit = age &lt; 12 || age &gt;= 65;</pre>
<h2>La classe Math</h2>
<p><code>Math.max(a, b)</code>, <code>Math.min(a, b)</code>, <code>Math.abs(x)</code>, <code>Math.sqrt(x)</code>, <code>Math.pow(x, y)</code>, <code>Math.round(x)</code>.</p>
<p class="piege">Le <code>+</code> avec du texte colle au lieu d'additionner : <code>"Kopi" + 1 + 2</code> donne <code>"Kopi12"</code>, mais <code>1 + 2 + "Kopi"</code> donne <code>"3Kopi"</code> (de gauche à droite).</p>`,
    exemples: [
      { titre: "la balance têtue", code: dansMain(J`int grains = 7;
int personnes = 2;
System.out.println("Chacun : " + grains / personnes);
System.out.println("Reste : " + grains % personnes);
System.out.println("Moyenne exacte : " + (double) grains / personnes);
System.out.println("Racine de 2 : " + Math.sqrt(2));`) },
    ],
    exercices: [
      {
        id: "j03-1",
        type: "sortie",
        question: "<p>Qu'affiche ce code ?</p>",
        code: dansMain(J`System.out.println(7 / 2);
System.out.println(7 % 2);
System.out.println(7.0 / 2);
System.out.println((int) 3.99);`),
        attendu: "3\n1\n3.5\n3",
        explication: "Division entière entre deux <code>int</code>, reste 1, division décimale dès qu'un des deux est un <code>double</code>, et le cast coupe sans arrondir.",
      },
      {
        id: "j03-2",
        type: "qcm",
        question: "<p>Que vaut <code>\"Kopi\" + 1 + 2</code> ?</p>",
        choix: ['<code>"Kopi3"</code>', '<code>"Kopi12"</code>', "une erreur de compilation", '<code>"3Kopi"</code>'],
        bonne: 1,
        explication: 'De gauche à droite : <code>"Kopi" + 1</code> donne <code>"Kopi1"</code>, puis <code>+ 2</code> colle encore. Écris <code>"Kopi" + (1 + 2)</code> pour obtenir <code>"Kopi3"</code>.',
      },
      {
        id: "j03-3",
        type: "trous",
        question: "<p>Complète pour savoir si <code>n</code> est pair.</p>",
        code: J`int n = 42;
boolean pair = (n [[%]] 2) [[==]] 0;
System.out.println(pair);`,
        explication: "Un nombre est pair quand le reste de sa division par 2 vaut 0. <code>==</code> compare, <code>=</code> affecte.",
      },
      {
        id: "j03-4",
        type: "atelier",
        question: "<p>La variable <code>minutes</code> vaut 135. Calcule les heures et les minutes restantes avec <code>/</code> et <code>%</code>, puis affiche :</p><pre class=\"bloc\">135 minutes = 2 h 15 min</pre>",
        depart: dansMain("int minutes = 135;\n// calcule et affiche"),
        attendu: "135 minutes = 2 h 15 min",
        indice: "les heures sont <code>minutes / 60</code>, le reste <code>minutes % 60</code>.",
        solution: dansMain(J`int minutes = 135;
int heures = minutes / 60;
int reste = minutes % 60;
System.out.println(minutes + " minutes = " + heures + " h " + reste + " min");`),
      },
    ],
  },

  {
    id: "j04",
    num: 4,
    lieu: "La Bibliothèque des chaînes",
    sujet: "String et ses méthodes",
    intro: "« Les mots sont des colliers de perles : chaque perle a un numéro, et la première porte le numéro zéro. »",
    cours: `
<h2>Le texte : <code>String</code></h2>
<pre class="bloc">String s = "Torréfaction";</pre>
<p>Une <code>String</code> est une suite de caractères numérotés à partir de <strong>0</strong>. Elle est <strong>immuable</strong> : ses méthodes renvoient une nouvelle chaîne, elles ne modifient pas l'ancienne.</p>
<table class="simple">
<tr><th>Méthode</th><th>Rôle</th><th>"Kopi"</th></tr>
<tr><td><code>length()</code></td><td>nombre de caractères</td><td><code>4</code></td></tr>
<tr><td><code>charAt(i)</code></td><td>caractère à la position i</td><td><code>charAt(0)</code> → <code>'K'</code></td></tr>
<tr><td><code>substring(a, b)</code></td><td>de a inclus à b exclu</td><td><code>substring(1, 3)</code> → <code>"op"</code></td></tr>
<tr><td><code>indexOf("p")</code></td><td>position, ou -1</td><td><code>2</code></td></tr>
<tr><td><code>toUpperCase()</code> / <code>toLowerCase()</code></td><td>majuscules / minuscules</td><td><code>"KOPI"</code></td></tr>
<tr><td><code>contains("op")</code></td><td>contient ?</td><td><code>true</code></td></tr>
<tr><td><code>replace("K", "T")</code></td><td>remplace</td><td><code>"Topi"</code></td></tr>
<tr><td><code>trim()</code></td><td>retire les espaces autour</td><td></td></tr>
</table>
<h2>Comparer deux textes</h2>
<p class="piege">Pour comparer le <strong>contenu</strong> de deux <code>String</code>, utilise <code>a.equals(b)</code>, jamais <code>a == b</code>. <code>==</code> compare l'adresse des objets : il peut répondre <code>false</code> pour deux textes identiques.</p>
<p><code>equalsIgnoreCase</code> ignore les majuscules ; <code>compareTo</code> donne l'ordre alphabétique (négatif, 0 ou positif).</p>
<h2>Caractères spéciaux</h2>
<p><code>\\n</code> retour à la ligne, <code>\\t</code> tabulation, <code>\\"</code> guillemet, <code>\\\\</code> antislash.</p>`,
    exemples: [
      { titre: "décortiquer un mot", code: dansMain(J`String s = "Torréfaction";
System.out.println(s.length());
System.out.println(s.charAt(0));
System.out.println(s.substring(0, 4));
System.out.println(s.indexOf("fact"));
System.out.println(s.toUpperCase());
String a = "café";
String b = new String("café");
System.out.println(a == b);
System.out.println(a.equals(b));`) },
    ],
    exercices: [
      {
        id: "j04-1",
        type: "sortie",
        question: "<p>Qu'affiche ce code ?</p>",
        code: dansMain(J`String s = "Torréfaction";
System.out.println(s.length());
System.out.println(s.charAt(0));
System.out.println(s.substring(0, 4));
System.out.println(s.toUpperCase());`),
        attendu: "12\nT\nTorr\nTORRÉFACTION",
        explication: "12 caractères (é compte pour un). <code>substring(0, 4)</code> prend les positions 0, 1, 2 et 3.",
      },
      {
        id: "j04-2",
        type: "qcm",
        question: "<p>Comment vérifier que deux <code>String</code> <code>a</code> et <code>b</code> contiennent le même texte ?</p>",
        choix: ["<code>a == b</code>", "<code>a.equals(b)</code>", "<code>a = b</code>", "<code>compare(a, b)</code>"],
        bonne: 1,
        explication: "<code>equals</code> compare le contenu. <code>==</code> compare les références (est-ce le même objet en mémoire ?).",
      },
      {
        id: "j04-3",
        type: "trous",
        question: "<p>Complète avec les bonnes méthodes.</p>",
        code: J`String mot = "arabica";
int n = mot.[[length]]();               // 7
String debut = mot.[[substring]](0, 3);  // "ara"
String grand = mot.[[toUpperCase]]();    // "ARABICA"
boolean b = mot.[[contains]]("bic");     // true`,
      },
      {
        id: "j04-4",
        type: "atelier",
        question: "<p>Avec <code>produit = \"Moka\"</code>, <code>quantite = 3</code> et <code>prix = 2.5</code>, affiche le produit en majuscules et le total :</p><pre class=\"bloc\">3 x MOKA = 7.5 €</pre>",
        depart: dansMain(J`String produit = "Moka";
int quantite = 3;
double prix = 2.5;
// affiche la ligne demandée`),
        attendu: "3 x MOKA = 7.5 €",
        solution: dansMain(J`String produit = "Moka";
int quantite = 3;
double prix = 2.5;
System.out.println(quantite + " x " + produit.toUpperCase() + " = " + quantite * prix + " €");`),
      },
    ],
  },

  {
    id: "j05",
    num: 5,
    lieu: "Le Comptoir des voix",
    sujet: "Lire au clavier avec Scanner",
    intro: "« Au comptoir, on écoute avant de servir. Ton programme aussi peut écouter ce que tape l'utilisateur. »",
    cours: `
<h2>Scanner</h2>
<pre class="bloc">import java.util.Scanner;   // tout en haut du fichier

Scanner sc = new Scanner(System.in);
String nom = sc.nextLine();   // une ligne entière
int age = sc.nextInt();       // un entier
String mot = sc.next();       // un mot (jusqu'au prochain espace)</pre>
<p>Ici, ce que « tape l'utilisateur » se met dans la case <em>Ce que tu tapes au clavier</em>, une valeur par ligne, avant de lancer.</p>
<p class="piege"><strong>Le piège classique</strong> : après <code>nextInt()</code>, le retour à la ligne reste en attente. Un <code>nextLine()</code> juste après renvoie alors une chaîne <em>vide</em>. Solution : ajouter un <code>sc.nextLine();</code> pour « avaler » la fin de ligne, ou tout lire avec <code>nextLine()</code> puis convertir avec <code>Integer.parseInt(...)</code>.</p>
<p class="astuce"><code>nextDouble()</code> dépend de la langue de l'ordinateur (<code>2.5</code> ou <code>2,5</code>) : préfère <code>Double.parseDouble(sc.nextLine())</code> qui attend toujours un point.</p>`,
    exemples: [
      { titre: "le comptoir", entree: "Louis\n42", code: dansMain(J`Scanner sc = new Scanner(System.in);
System.out.println("Comment t'appelles-tu ?");
String nom = sc.nextLine();
System.out.println("Quel âge as-tu ?");
int age = sc.nextInt();
System.out.println("Bonjour " + nom + ", dans 10 ans tu auras " + (age + 10) + " ans.");`, { imports: "import java.util.Scanner;" }) },
    ],
    exercices: [
      {
        id: "j05-1",
        type: "qcm",
        question: "<p>L'utilisateur tape <code>12</code> puis Entrée, puis <code>Ada</code> puis Entrée. Que contient <code>nom</code> ?</p><pre class=\"bloc\">int n = sc.nextInt();\nString nom = sc.nextLine();</pre>",
        choix: ['<code>"Ada"</code>', "<code>\"\"</code> (une chaîne vide)", '<code>"12"</code>', "une erreur"],
        bonne: 1,
        explication: "<code>nextInt</code> lit 12 mais laisse le retour à la ligne : <code>nextLine</code> lit ce reste de ligne, vide. Ajoute un <code>sc.nextLine();</code> entre les deux.",
      },
      {
        id: "j05-2",
        type: "trous",
        question: "<p>Complète pour lire un entier au clavier.</p>",
        code: J`import java.util.[[Scanner]];

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner([[System.in]]);
        int age = sc.[[nextInt]]();
        System.out.println("Tu as " + age + " ans");
    }
}`,
      },
      {
        id: "j05-3",
        type: "atelier",
        question: "<p>Lis un prénom (une ligne) puis un nombre de tasses (un entier) et affiche :</p><pre class=\"bloc\">Bonjour Ada, voici tes 3 tasses.</pre><p>(avec les valeurs tapées au clavier).</p>",
        depart: dansMain("Scanner sc = new Scanner(System.in);\n// lis le prénom, puis le nombre", { imports: "import java.util.Scanner;" }),
        entree: "Ada\n3",
        attendu: "Bonjour Ada, voici tes 3 tasses.",
        solution: dansMain(J`Scanner sc = new Scanner(System.in);
String prenom = sc.nextLine();
int tasses = sc.nextInt();
System.out.println("Bonjour " + prenom + ", voici tes " + tasses + " tasses.");`, { imports: "import java.util.Scanner;" }),
      },
      {
        id: "j05-4",
        type: "atelier",
        question: "<p>Lis deux entiers et affiche leur somme et leur produit :</p><pre class=\"bloc\">Somme : 13\nProduit : 42</pre>",
        depart: dansMain("Scanner sc = new Scanner(System.in);\n", { imports: "import java.util.Scanner;" }),
        entree: "6\n7",
        attendu: "Somme : 13\nProduit : 42",
        solution: dansMain(J`Scanner sc = new Scanner(System.in);
int a = sc.nextInt();
int b = sc.nextInt();
System.out.println("Somme : " + (a + b));
System.out.println("Produit : " + a * b);`, { imports: "import java.util.Scanner;" }),
      },
    ],
  },

  {
    id: "j06",
    num: 6,
    lieu: "Le Carrefour des choix",
    sujet: "if, else, switch, opérateur ternaire",
    intro: "« Trois chemins partent du carrefour. Le bon dépend de la température du four : trop chaud, trop froid, ou juste ce qu'il faut. »",
    cours: `
<h2>if / else if / else</h2>
<pre class="bloc">if (temperature &gt; 90) {
    System.out.println("Brûlé");
} else if (temperature &gt; 70) {
    System.out.println("Parfait");
} else {
    System.out.println("Cru");
}</pre>
<p>Les conditions sont testées dans l'ordre ; seul le premier bloc vrai s'exécute.</p>
<h2>switch</h2>
<p>La forme moderne (Java 14+), sans piège :</p>
<pre class="bloc">String nom = switch (jour) {
    case 1 -&gt; "lundi";
    case 2 -&gt; "mardi";
    default -&gt; "un autre jour";
};</pre>
<p class="piege">L'ancienne forme avec <code>case 1:</code> continue dans les cas suivants tant qu'elle ne rencontre pas <code>break;</code> (on dit qu'elle « tombe » dans les cas suivants). Beaucoup de cours l'utilisent encore : sache la lire.</p>
<h2>Opérateur ternaire</h2>
<pre class="bloc">String etat = (stock &gt; 0) ? "disponible" : "épuisé";</pre>
<p class="astuce">Pour comparer des <code>String</code> dans un <code>if</code>, toujours <code>equals</code> : <code>if (reponse.equals("oui"))</code>.</p>`,
    exemples: [
      { titre: "le four", entree: "85", code: dansMain(J`Scanner sc = new Scanner(System.in);
int temperature = sc.nextInt();
if (temperature > 90) {
    System.out.println("Brûlé");
} else if (temperature > 70) {
    System.out.println("Parfait");
} else {
    System.out.println("Cru");
}
String conseil = switch (temperature / 10) {
    case 9, 10 -> "baisse le feu";
    case 7, 8 -> "ne touche à rien";
    default -> "monte le feu";
};
System.out.println(conseil);`, { imports: "import java.util.Scanner;" }) },
    ],
    exercices: [
      {
        id: "j06-1",
        type: "sortie",
        question: "<p>Qu'affiche ce code ?</p>",
        code: dansMain(J`int t = 85;
if (t > 90) {
    System.out.println("Brûlé");
} else if (t > 70) {
    System.out.println("Parfait");
} else {
    System.out.println("Cru");
}`),
        attendu: "Parfait",
      },
      {
        id: "j06-2",
        type: "qcm",
        question: "<p>Qu'affiche ce code (ancienne forme de <code>switch</code>) ?</p>",
        code: J`int n = 2;
switch (n) {
    case 1: System.out.print("A");
    case 2: System.out.print("B");
    case 3: System.out.print("C");
        break;
    default: System.out.print("D");
}`,
        choix: ["<code>B</code>", "<code>BC</code>", "<code>BCD</code>", "<code>ABC</code>"],
        bonne: 1,
        explication: "On entre au <code>case 2</code>, puis on continue dans le <code>case 3</code> faute de <code>break</code>, et le <code>break</code> arrête avant <code>default</code>.",
      },
      {
        id: "j06-3",
        type: "parsons",
        question: "<p>Remets dans l'ordre : affiche <code>positif</code>, <code>négatif</code> ou <code>nul</code> selon <code>n</code>.</p>",
        lignes: ["if (n > 0) {", '    System.out.println("positif");', "} else if (n < 0) {", '    System.out.println("négatif");', "} else {", '    System.out.println("nul");', "}"],
      },
      {
        id: "j06-4",
        type: "atelier",
        question: "<p>Lis une note entière sur 20 et affiche la mention : moins de 10 <code>Ajourné</code>, 10 ou 11 <code>Passable</code>, 12 ou 13 <code>Assez bien</code>, 14 ou 15 <code>Bien</code>, 16 et plus <code>Très bien</code>.</p><p>Avec <code>14</code> au clavier, le programme affiche <code>Bien</code>. Essaie aussi d'autres notes.</p>",
        depart: dansMain("Scanner sc = new Scanner(System.in);\nint note = sc.nextInt();\n", { imports: "import java.util.Scanner;" }),
        entree: "14",
        attendu: "Bien",
        solution: dansMain(J`Scanner sc = new Scanner(System.in);
int note = sc.nextInt();
if (note < 10) {
    System.out.println("Ajourné");
} else if (note < 12) {
    System.out.println("Passable");
} else if (note < 14) {
    System.out.println("Assez bien");
} else if (note < 16) {
    System.out.println("Bien");
} else {
    System.out.println("Très bien");
}`, { imports: "import java.util.Scanner;" }),
      },
    ],
  },

  {
    id: "j07",
    num: 7,
    lieu: "Le Moulin des boucles",
    sujet: "while, do-while, for, break, continue",
    intro: "« Le moulin tourne tant qu'il reste du grain. Écris la condition d'arrêt, sinon il moudra jusqu'à la fin des temps. »",
    cours: `
<h2>while : tant que</h2>
<pre class="bloc">int stock = 3;
while (stock &gt; 0) {
    System.out.println("Je mouds, il reste " + stock);
    stock--;
}</pre>
<h2>do … while : au moins une fois</h2>
<pre class="bloc">do {
    // s'exécute une fois, puis tant que la condition est vraie
} while (condition);</pre>
<h2>for : compter</h2>
<pre class="bloc">for (int i = 1; i &lt;= 5; i++) {
    System.out.println("Tour " + i);
}</pre>
<p>Les trois parties : départ (<code>int i = 1</code>), condition pour continuer (<code>i &lt;= 5</code>), pas (<code>i++</code>).</p>
<h2>break et continue</h2>
<p><code>break</code> sort de la boucle tout de suite ; <code>continue</code> passe directement au tour suivant.</p>
<h2>Boucles imbriquées</h2>
<pre class="bloc">for (int ligne = 1; ligne &lt;= 3; ligne++) {
    for (int col = 1; col &lt;= 3; col++) {
        System.out.print(ligne * col + " ");
    }
    System.out.println();
}</pre>
<p class="piege">Une boucle dont la condition ne devient jamais fausse ne s'arrête pas. Ici, le site te proposera de recharger la page.</p>`,
    exemples: [
      { titre: "le moulin", code: dansMain(J`int stock = 3;
while (stock > 0) {
    System.out.println("Je mouds, il reste " + stock);
    stock--;
}
for (int ligne = 1; ligne <= 3; ligne++) {
    for (int col = 1; col <= 3; col++) {
        System.out.print(ligne * col + "\t");
    }
    System.out.println();
}`) },
    ],
    exercices: [
      {
        id: "j07-1",
        type: "sortie",
        question: "<p>Qu'affiche ce code ?</p>",
        code: dansMain(J`for (int i = 0; i < 5; i += 2) {
    System.out.print(i + " ");
}`),
        attendu: "0 2 4",
        explication: "i vaut 0, puis 2, puis 4 ; à 6 la condition <code>i &lt; 5</code> est fausse.",
      },
      {
        id: "j07-2",
        type: "qcm",
        question: "<p>Combien de fois « Moulin » est-il affiché ?</p>",
        code: J`int i = 10;
while (i > 0) {
    System.out.println("Moulin");
    i -= 3;
}`,
        choix: ["3", "4", "10", "une infinité"],
        bonne: 1,
        explication: "i vaut 10, 7, 4, 1 : quatre tours. Ensuite i vaut -2 et la boucle s'arrête.",
      },
      {
        id: "j07-3",
        type: "trous",
        question: "<p>Complète pour calculer 1 + 2 + … + 100 (le résultat est 5050).</p>",
        code: J`int somme = 0;
for (int i = [[1]]; i [[<=]] 100; i[[++|+=1]]) {
    somme [[+=]] i;
}
System.out.println(somme);`,
      },
      {
        id: "j07-4",
        type: "atelier",
        question: "<p>Lis un entier <code>n</code> et affiche sa table de multiplication de 1 à 10, sous la forme <code>7 x 1 = 7</code>.</p>",
        depart: dansMain("Scanner sc = new Scanner(System.in);\nint n = sc.nextInt();\n", { imports: "import java.util.Scanner;" }),
        entree: "7",
        attendu: Array.from({ length: 10 }, (_, i) => `7 x ${i + 1} = ${7 * (i + 1)}`).join("\n"),
        solution: dansMain(J`Scanner sc = new Scanner(System.in);
int n = sc.nextInt();
for (int i = 1; i <= 10; i++) {
    System.out.println(n + " x " + i + " = " + n * i);
}`, { imports: "import java.util.Scanner;" }),
      },
      {
        id: "j07-5",
        type: "atelier",
        question: "<p>Lis une hauteur <code>h</code> et dessine un triangle d'étoiles. Avec 4 :</p><pre class=\"bloc\">*\n**\n***\n****</pre>",
        depart: dansMain("Scanner sc = new Scanner(System.in);\nint h = sc.nextInt();\n", { imports: "import java.util.Scanner;" }),
        entree: "4",
        attendu: "*\n**\n***\n****",
        indice: "deux boucles imbriquées : la ligne numéro i contient i étoiles, puis un <code>println()</code>.",
        solution: dansMain(J`Scanner sc = new Scanner(System.in);
int h = sc.nextInt();
for (int i = 1; i <= h; i++) {
    for (int j = 0; j < i; j++) {
        System.out.print("*");
    }
    System.out.println();
}`, { imports: "import java.util.Scanner;" }),
      },
    ],
  },

  {
    id: "j08",
    num: 8,
    lieu: "L'Entrepôt des tableaux",
    sujet: "Tableaux à une et deux dimensions",
    intro: "« Dans l'entrepôt, les sacs sont alignés sur une étagère numérotée à partir de zéro. L'étagère a une taille fixe : on ne l'allonge pas. »",
    cours: `
<h2>Créer un tableau</h2>
<pre class="bloc">int[] sacs = new int[5];          // 5 cases valant 0
int[] poids = {12, 7, 31, 4};     // directement rempli
String[] noms = {"Moka", "Kona"};</pre>
<ul>
<li>Les cases vont de <code>0</code> à <code>longueur - 1</code>. La longueur : <code>poids.length</code> (sans parenthèses).</li>
<li>Lire : <code>poids[2]</code> vaut 31. Écrire : <code>poids[2] = 30;</code></li>
<li>La taille est fixée à la création. Pour une liste qui grandit, on verra <code>ArrayList</code> au chapitre 16.</li>
</ul>
<h2>Parcourir</h2>
<pre class="bloc">for (int i = 0; i &lt; poids.length; i++) {
    System.out.println("Case " + i + " : " + poids[i]);
}
for (int p : poids) {          // boucle « pour chaque »
    System.out.println(p);
}</pre>
<p><code>java.util.Arrays.toString(poids)</code> affiche tout le tableau : <code>[12, 7, 31, 4]</code>.</p>
<h2>Deux dimensions</h2>
<pre class="bloc">int[][] grille = new int[3][4];   // 3 lignes, 4 colonnes
grille[1][2] = 9;</pre>
<p class="piege">Lire ou écrire hors des bornes (<code>poids[4]</code> pour un tableau de 4 cases) provoque une <code>ArrayIndexOutOfBoundsException</code> à l'exécution.</p>`,
    exemples: [
      { titre: "l'étagère", code: dansMain(J`int[] poids = {12, 7, 31, 4};
int total = 0;
for (int p : poids) {
    total += p;
}
System.out.println("Tableau : " + Arrays.toString(poids));
System.out.println("Total : " + total);
int[][] grille = new int[3][4];
grille[1][2] = 9;
for (int[] ligne : grille) {
    System.out.println(Arrays.toString(ligne));
}`, { imports: "import java.util.Arrays;" }) },
    ],
    exercices: [
      {
        id: "j08-1",
        type: "sortie",
        question: "<p>Qu'affiche ce code ?</p>",
        code: dansMain(J`int[] t = {4, 8, 15, 16, 23, 42};
System.out.println(t.length);
System.out.println(t[2]);
System.out.println(t[t.length - 1]);`),
        attendu: "6\n15\n42",
      },
      {
        id: "j08-2",
        type: "qcm",
        question: "<p>Que se passe-t-il ?</p>",
        code: J`int[] t = new int[3];
t[3] = 5;`,
        choix: ["Le tableau grandit d'une case", "Une erreur de compilation", "Une <code>ArrayIndexOutOfBoundsException</code> à l'exécution", "Rien, la valeur est ignorée"],
        bonne: 2,
        explication: "Les cases valides sont 0, 1 et 2. Le compilateur ne vérifie pas les indices : l'erreur arrive à l'exécution.",
      },
      {
        id: "j08-3",
        type: "trous",
        question: "<p>Complète pour trouver le plus lourd des sacs.</p>",
        code: J`int[] sacs = {12, 7, 31, 4};
int max = sacs[ [[0]] ];
for (int i = 1; i < sacs.[[length]]; i++) {
    if (sacs[i] [[>]] max) {
        max = sacs[i];
    }
}
System.out.println(max);   // 31`,
      },
      {
        id: "j08-4",
        type: "atelier",
        question: "<p>Lis un entier <code>n</code>, puis <code>n</code> entiers que tu ranges dans un tableau. Affiche leur moyenne (en <code>double</code>) :</p><pre class=\"bloc\">Moyenne : 11.5</pre><p>pour les valeurs 10, 12, 15 et 9.</p>",
        depart: dansMain("Scanner sc = new Scanner(System.in);\nint n = sc.nextInt();\nint[] valeurs = new int[n];\n", { imports: "import java.util.Scanner;" }),
        entree: "4\n10\n12\n15\n9",
        attendu: "Moyenne : 11.5",
        indice: "remplis le tableau dans une boucle, additionne, puis divise par <code>(double) n</code> pour éviter la division entière.",
        solution: dansMain(J`Scanner sc = new Scanner(System.in);
int n = sc.nextInt();
int[] valeurs = new int[n];
for (int i = 0; i < n; i++) {
    valeurs[i] = sc.nextInt();
}
int somme = 0;
for (int v : valeurs) {
    somme += v;
}
System.out.println("Moyenne : " + (double) somme / n);`, { imports: "import java.util.Scanner;" }),
      },
    ],
  },

  {
    id: "j09",
    num: 9,
    lieu: "L'Atelier des recettes",
    sujet: "Méthodes : paramètres, retour, surcharge, récursivité",
    intro: "« Une recette bien écrite se réutilise : on lui donne des ingrédients, elle rend un plat. Ici, on les appelle méthodes. »",
    cours: `
<h2>Écrire une méthode</h2>
<pre class="bloc">static int carre(int n) {
    return n * n;
}</pre>
<ul>
<li><code>static</code> : la méthode appartient à la classe (on verra l'autre cas avec les objets).</li>
<li><code>int</code> : le type de ce qu'elle <strong>renvoie</strong> ; <code>void</code> si elle ne renvoie rien.</li>
<li><code>(int n)</code> : les <strong>paramètres</strong>, avec leur type.</li>
<li><code>return</code> renvoie la valeur et quitte la méthode.</li>
</ul>
<p>On l'appelle depuis <code>main</code> : <code>int x = carre(5);</code>. Les méthodes s'écrivent dans la classe, à côté de <code>main</code>, pas dedans.</p>
<h2>Maintenant, main se lit</h2>
<p><code>public static void main(String[] args)</code> : méthode publique, de classe, qui ne renvoie rien, et qui reçoit un tableau de textes.</p>
<h2>Passage par valeur</h2>
<p>Java copie la valeur des paramètres : modifier un <code>int</code> reçu ne change pas la variable de l'appelant. (Pour un tableau ou un objet, c'est la référence qui est copiée : le contenu, lui, peut être modifié.)</p>
<h2>Surcharge</h2>
<p>Deux méthodes peuvent porter le même nom si leurs paramètres diffèrent : <code>aire(int cote)</code> et <code>aire(int largeur, int hauteur)</code>.</p>
<h2>Récursivité</h2>
<pre class="bloc">static int factorielle(int n) {
    if (n &lt;= 1) return 1;          // cas d'arrêt
    return n * factorielle(n - 1);  // la méthode s'appelle elle-même
}</pre>`,
    exemples: [
      { titre: "des recettes", code: J`public class Main {
    static int carre(int n) {
        return n * n;
    }

    static void saluer(String nom) {
        System.out.println("Bienvenue, " + nom);
    }

    static int aire(int cote) { return cote * cote; }
    static int aire(int largeur, int hauteur) { return largeur * hauteur; }

    public static void main(String[] args) {
        saluer("voyageur");
        System.out.println(carre(9));
        System.out.println(aire(3) + " et " + aire(3, 5));
    }
}` },
    ],
    exercices: [
      {
        id: "j09-1",
        type: "qcm",
        question: "<p>Que renvoie la méthode <code>static boolean estPair(int n)</code> ?</p>",
        choix: ["un <code>int</code>", "un <code>boolean</code>", "rien", "un <code>String</code>"],
        bonne: 1,
        explication: "Le type écrit juste avant le nom est le type de retour.",
      },
      {
        id: "j09-2",
        type: "sortie",
        question: "<p>Qu'affiche ce programme ?</p>",
        code: J`public class Main {
    static int doubler(int x) {
        x = x * 2;
        return x;
    }

    public static void main(String[] args) {
        int a = 5;
        int b = doubler(a);
        System.out.println(a + " " + b);
    }
}`,
        attendu: "5 10",
        explication: "La méthode travaille sur une copie de <code>a</code> : <code>a</code> reste 5.",
      },
      {
        id: "j09-3",
        type: "trous",
        question: "<p>Complète la méthode.</p>",
        code: J`static [[int]] carre(int n) {
    [[return]] n * n;
}`,
      },
      {
        id: "j09-4",
        type: "atelier",
        question: "<p>Écris la méthode <code>factorielle</code> (5! = 5 × 4 × 3 × 2 × 1). Le <code>main</code> est déjà écrit et doit afficher :</p><pre class=\"bloc\">120\n3628800</pre>",
        depart: J`public class Main {
    static int factorielle(int n) {
        // à toi : boucle ou récursivité
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(factorielle(5));
        System.out.println(factorielle(10));
    }
}`,
        attendu: "120\n3628800",
        solution: J`public class Main {
    static int factorielle(int n) {
        if (n <= 1) return 1;
        return n * factorielle(n - 1);
    }

    public static void main(String[] args) {
        System.out.println(factorielle(5));
        System.out.println(factorielle(10));
    }
}`,
      },
      {
        id: "j09-5",
        type: "atelier",
        question: "<p>Écris <code>estPremier(int n)</code> : vrai si <code>n</code> n'est divisible que par 1 et par lui-même (et <code>n</code> ≥ 2). Le <code>main</code> affiche les nombres premiers jusqu'à 30 :</p><pre class=\"bloc\">2 3 5 7 11 13 17 19 23 29</pre>",
        depart: J`public class Main {
    static boolean estPremier(int n) {
        // à toi
        return false;
    }

    public static void main(String[] args) {
        for (int i = 2; i <= 30; i++) {
            if (estPremier(i)) {
                System.out.print(i + " ");
            }
        }
        System.out.println();
    }
}`,
        attendu: "2 3 5 7 11 13 17 19 23 29",
        indice: "essaie tous les diviseurs <code>d</code> de 2 à <code>n - 1</code> : si <code>n % d == 0</code>, ce n'est pas premier.",
        solution: J`public class Main {
    static boolean estPremier(int n) {
        if (n < 2) return false;
        for (int d = 2; d * d <= n; d++) {
            if (n % d == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        for (int i = 2; i <= 30; i++) {
            if (estPremier(i)) {
                System.out.print(i + " ");
            }
        }
        System.out.println();
    }
}`,
      },
    ],
  },
];
