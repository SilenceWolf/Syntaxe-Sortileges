/*
  © 2026 Louis Guillory (Silence Wolf) — Tous droits réservés
  Licence : Propriétaire — voir fichier LICENSE

  Chapitres 10 à 14 : la programmation orientée objet.
*/

import { J } from "./outils-contenu.js";

export const chapitresObjet = [
  {
    id: "j10",
    num: 10,
    lieu: "La Fonderie des classes",
    sujet: "Classes, objets, constructeurs, this",
    intro: "« À la fonderie, on coule d'abord un moule. Puis on en tire autant de pièces qu'on veut, chacune avec sa propre gravure. Le moule, c'est la classe ; les pièces, ce sont les objets. »",
    cours: `
<h2>Classe et objet</h2>
<p>Une <strong>classe</strong> décrit un modèle : ses <strong>attributs</strong> (ce qu'il sait) et ses <strong>méthodes</strong> (ce qu'il fait). Un <strong>objet</strong> est un exemplaire créé avec <code>new</code>.</p>
<pre class="bloc">class Sac {
    String origine;    // attributs
    int poids;

    Sac(String origine, int poids) {   // constructeur : même nom que la classe, pas de type de retour
        this.origine = origine;
        this.poids = poids;
    }

    String decrire() {                 // méthode d'instance (pas de static)
        return "Sac de " + origine + " (" + poids + " kg)";
    }
}

Sac s = new Sac("Kona", 9);
System.out.println(s.decrire());</pre>
<ul>
<li><code>this.origine</code> désigne l'attribut de l'objet ; <code>origine</code> seul, le paramètre.</li>
<li>Sans constructeur écrit, Java en fournit un vide. Dès que tu en écris un, celui-là disparaît.</li>
<li>Un seul <code>public class</code> par fichier ; les autres classes du même fichier s'écrivent sans <code>public</code>.</li>
</ul>
<h2>Références</h2>
<p>Une variable de type objet contient une <strong>référence</strong> (une flèche vers l'objet). <code>Sac b = a;</code> ne copie pas le sac : <code>a</code> et <code>b</code> désignent le même. Une référence qui ne désigne rien vaut <code>null</code> ; appeler une méthode dessus provoque une <code>NullPointerException</code>.</p>
<h2>toString</h2>
<p>Si tu écris une méthode <code>public String toString()</code>, <code>System.out.println(s)</code> l'utilise pour afficher l'objet.</p>`,
    exemples: [
      { titre: "la fonderie", code: J`class Sac {
    String origine;
    int poids;

    Sac(String origine, int poids) {
        this.origine = origine;
        this.poids = poids;
    }

    String decrire() {
        return "Sac de " + origine + " (" + poids + " kg)";
    }

    @Override
    public String toString() {
        return origine + "/" + poids;
    }
}

public class Main {
    public static void main(String[] args) {
        Sac a = new Sac("Kona", 9);
        Sac b = new Sac("Moka", 12);
        System.out.println(a.decrire());
        System.out.println(b);
        Sac c = a;
        c.poids = 1;
        System.out.println(a.decrire());
    }
}` },
    ],
    exercices: [
      {
        id: "j10-1",
        type: "qcm",
        question: "<p>Que fait <code>new Sac(\"Moka\", 5)</code> ?</p>",
        choix: ["Il déclare la classe <code>Sac</code>", "Il crée un objet de la classe <code>Sac</code> en appelant son constructeur", "Il appelle une méthode statique <code>Sac</code>", "Il copie un sac existant"],
        bonne: 1,
      },
      {
        id: "j10-2",
        type: "sortie",
        question: "<p>Qu'affiche ce programme ?</p>",
        code: J`class Compteur {
    int valeur;

    void incrementer() {
        valeur++;
    }
}

public class Main {
    public static void main(String[] args) {
        Compteur a = new Compteur();
        Compteur b = a;
        a.incrementer();
        b.incrementer();
        System.out.println(a.valeur);
    }
}`,
        attendu: "2",
        explication: "<code>b = a</code> ne crée pas de deuxième compteur : <code>a</code> et <code>b</code> désignent le même objet, incrémenté deux fois.",
      },
      {
        id: "j10-3",
        type: "trous",
        question: "<p>Complète la classe et la création de l'objet.</p>",
        code: J`class Potion {
    String nom;
    int puissance;

    Potion(String nom, int puissance) {
        [[this]].nom = nom;
        [[this]].puissance = puissance;
    }
}

Potion p = [[new]] Potion("Éveil", 3);`,
      },
      {
        id: "j10-4",
        type: "atelier",
        question: "<p>Écris la classe <code>Tasse</code> : attributs <code>contenu</code> (texte) et <code>volume</code> (entier, en ml), un constructeur, et une méthode <code>decrire()</code> qui renvoie par exemple <code>Tasse de café (250 ml)</code>. Le <code>main</code> doit afficher :</p><pre class=\"bloc\">Tasse de café (250 ml)\nTasse de thé (180 ml)</pre>",
        depart: J`class Tasse {
    // attributs, constructeur, méthode decrire()
}

public class Main {
    public static void main(String[] args) {
        Tasse a = new Tasse("café", 250);
        Tasse b = new Tasse("thé", 180);
        System.out.println(a.decrire());
        System.out.println(b.decrire());
    }
}`,
        attendu: "Tasse de café (250 ml)\nTasse de thé (180 ml)",
        solution: J`class Tasse {
    String contenu;
    int volume;

    Tasse(String contenu, int volume) {
        this.contenu = contenu;
        this.volume = volume;
    }

    String decrire() {
        return "Tasse de " + contenu + " (" + volume + " ml)";
    }
}

public class Main {
    public static void main(String[] args) {
        Tasse a = new Tasse("café", 250);
        Tasse b = new Tasse("thé", 180);
        System.out.println(a.decrire());
        System.out.println(b.decrire());
    }
}`,
      },
    ],
  },

  {
    id: "j11",
    num: 11,
    lieu: "Le Coffre-fort",
    sujet: "Encapsulation, private, getters et setters, static, final",
    intro: "« Le coffre de la guilde ne s'ouvre pas à la main : on passe par le guichet, qui vérifie chaque dépôt. »",
    cours: `
<h2>Cacher les attributs</h2>
<pre class="bloc">class Compte {
    private int solde;               // invisible hors de la classe

    public int getSolde() {          // lecture contrôlée
        return solde;
    }

    public void deposer(int montant) {
        if (montant &gt; 0) {           // la classe protège ses règles
            solde += montant;
        }
    }
}</pre>
<p><code>private</code> interdit l'accès direct (<code>c.solde = -500</code> ne compile plus). On passe par des méthodes publiques : les <strong>getters</strong> (<code>getX()</code>) et <strong>setters</strong> (<code>setX(...)</code>), qui peuvent refuser les valeurs absurdes. C'est l'<strong>encapsulation</strong>.</p>
<table class="simple">
<tr><th>Mot-clé</th><th>Visible depuis</th></tr>
<tr><td><code>private</code></td><td>la classe seulement</td></tr>
<tr><td>(rien)</td><td>le même paquetage</td></tr>
<tr><td><code>protected</code></td><td>le paquetage et les classes filles</td></tr>
<tr><td><code>public</code></td><td>partout</td></tr>
</table>
<h2>static : partagé par tous</h2>
<p>Un attribut <code>static</code> existe en un seul exemplaire pour toute la classe (par exemple un compteur d'objets créés). On l'utilise par le nom de la classe : <code>Sac.nombre</code>.</p>
<h2>final</h2>
<p>Un attribut <code>final</code> ne change plus après le constructeur. Les constantes s'écrivent <code>public static final double TVA = 0.2;</code></p>`,
    exemples: [
      { titre: "le guichet", code: J`class Compte {
    private int solde;
    private static int nombreDeComptes = 0;

    Compte() {
        nombreDeComptes++;
    }

    public int getSolde() { return solde; }

    public void deposer(int montant) {
        if (montant > 0) solde += montant;
    }

    public static int getNombreDeComptes() { return nombreDeComptes; }
}

public class Main {
    public static void main(String[] args) {
        Compte c = new Compte();
        c.deposer(100);
        c.deposer(-500);
        System.out.println(c.getSolde());
        new Compte();
        System.out.println(Compte.getNombreDeComptes() + " comptes");
    }
}` },
    ],
    exercices: [
      {
        id: "j11-1",
        type: "qcm",
        question: "<p>Pourquoi rendre un attribut <code>private</code> ?</p>",
        choix: ["Pour qu'il prenne moins de mémoire", "Pour que la classe contrôle comment il est lu et modifié", "Pour qu'il soit partagé entre tous les objets", "Parce que Java l'impose"],
        bonne: 1,
        explication: "La classe garde ses règles (un solde jamais négatif, un âge positif…) en obligeant à passer par ses méthodes.",
      },
      {
        id: "j11-2",
        type: "sortie",
        question: "<p>Qu'affiche ce programme ?</p>",
        code: J`class Sac {
    static int nombre = 0;

    Sac() {
        nombre++;
    }
}

public class Main {
    public static void main(String[] args) {
        new Sac();
        new Sac();
        Sac s = new Sac();
        System.out.println(Sac.nombre);
    }
}`,
        attendu: "3",
        explication: "<code>nombre</code> est <code>static</code> : un seul compteur partagé, incrémenté à chaque construction.",
      },
      {
        id: "j11-3",
        type: "trous",
        question: "<p>Complète le guichet.</p>",
        code: J`class Compte {
    [[private]] int solde;

    public int [[getSolde]]() {
        return solde;
    }

    public void deposer(int montant) {
        if (montant [[>]] 0) {
            solde += montant;
        }
    }
}`,
      },
      {
        id: "j11-4",
        type: "atelier",
        question: "<p>Écris la classe <code>Thermometre</code> avec un attribut <code>private double temperature</code>, un getter, et un setter qui <strong>ignore</strong> les valeurs sous -273.15 (le zéro absolu). Le <code>main</code> doit afficher <code>20.5</code>.</p>",
        depart: J`class Thermometre {
    // à toi
}

public class Main {
    public static void main(String[] args) {
        Thermometre t = new Thermometre();
        t.setTemperature(20.5);
        t.setTemperature(-500);
        System.out.println(t.getTemperature());
    }
}`,
        attendu: "20.5",
        solution: J`class Thermometre {
    private double temperature;

    public double getTemperature() {
        return temperature;
    }

    public void setTemperature(double temperature) {
        if (temperature >= -273.15) {
            this.temperature = temperature;
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Thermometre t = new Thermometre();
        t.setTemperature(20.5);
        t.setTemperature(-500);
        System.out.println(t.getTemperature());
    }
}`,
      },
    ],
  },

  {
    id: "j12",
    num: 12,
    lieu: "La Lignée des torréfacteurs",
    sujet: "Héritage : extends, super, redéfinition",
    intro: "« Chaque torréfacteur hérite du savoir de son maître, puis y ajoute sa touche. La lignée remonte jusqu'à l'Ancêtre de tous : Object. »",
    cours: `
<h2>extends</h2>
<pre class="bloc">class Boisson {
    protected String nom;

    Boisson(String nom) { this.nom = nom; }

    String decrire() { return nom; }
}

class Cafe extends Boisson {          // Cafe hérite de Boisson
    int sucres;

    Cafe(String nom, int sucres) {
        super(nom);                    // appelle le constructeur du parent (en première ligne)
        this.sucres = sucres;
    }

    @Override
    String decrire() {                 // redéfinition
        return super.decrire() + " avec " + sucres + " sucre(s)";
    }
}</pre>
<ul>
<li>La classe fille récupère les attributs et méthodes du parent, et peut en ajouter.</li>
<li><code>super(...)</code> appelle le constructeur du parent ; <code>super.methode()</code>, la version du parent.</li>
<li><code>@Override</code> demande au compilateur de vérifier que tu redéfinis bien une méthode existante.</li>
<li>Une classe n'a qu'<strong>un seul</strong> parent direct. Toutes descendent de <code>Object</code> (d'où <code>toString</code>, <code>equals</code>…).</li>
</ul>
<h2>Une fille est aussi un parent</h2>
<p><code>Boisson b = new Cafe("Moka", 2);</code> est permis : un café <em>est une</em> boisson. Et <code>b.decrire()</code> appelle la version de <code>Cafe</code>. C'est le début du polymorphisme.</p>`,
    exemples: [
      { titre: "la lignée", code: J`class Boisson {
    protected String nom;

    Boisson(String nom) { this.nom = nom; }

    String decrire() { return nom; }
}

class Cafe extends Boisson {
    int sucres;

    Cafe(String nom, int sucres) {
        super(nom);
        this.sucres = sucres;
    }

    @Override
    String decrire() {
        return super.decrire() + " avec " + sucres + " sucre(s)";
    }
}

public class Main {
    public static void main(String[] args) {
        Boisson eau = new Boisson("Eau de source");
        Boisson moka = new Cafe("Moka", 2);
        System.out.println(eau.decrire());
        System.out.println(moka.decrire());
    }
}` },
    ],
    exercices: [
      {
        id: "j12-1",
        type: "sortie",
        question: "<p>Qu'affiche ce programme ?</p>",
        code: J`class Animal {
    String cri() { return "..."; }
}

class Chat extends Animal {
    @Override
    String cri() { return "Miaou"; }
}

public class Main {
    public static void main(String[] args) {
        Animal a = new Chat();
        System.out.println(a.cri());
    }
}`,
        attendu: "Miaou",
        explication: "La variable est de type <code>Animal</code>, mais l'objet est un <code>Chat</code> : c'est la méthode de l'objet qui est appelée.",
      },
      {
        id: "j12-2",
        type: "qcm",
        question: "<p>Une classe Java peut étendre directement…</p>",
        choix: ["une seule classe", "deux classes au plus", "autant de classes qu'on veut", "aucune, il faut une interface"],
        bonne: 0,
        explication: "Héritage simple : un seul <code>extends</code>. Pour combiner plusieurs comportements, on utilisera les interfaces (chapitre 14).",
      },
      {
        id: "j12-3",
        type: "trous",
        question: "<p>Complète l'héritage.</p>",
        code: J`class Cafe [[extends]] Boisson {
    int sucres;

    Cafe(String nom, int sucres) {
        [[super]](nom);
        this.sucres = sucres;
    }

    [[@Override]]
    String decrire() {
        return nom + " avec " + sucres + " sucre(s)";
    }
}`,
      },
      {
        id: "j12-4",
        type: "atelier",
        question: "<p>La classe <code>Personnage</code> est écrite. Écris <code>Mage</code>, qui en hérite, avec un attribut <code>mana</code> et une méthode <code>presenter()</code> qui réutilise celle du parent. Le <code>main</code> doit afficher :</p><pre class=\"bloc\">Ostro (30 PV)\nBréva (20 PV) - mana 50</pre>",
        depart: J`class Personnage {
    protected String nom;
    protected int pv;

    Personnage(String nom, int pv) {
        this.nom = nom;
        this.pv = pv;
    }

    String presenter() {
        return nom + " (" + pv + " PV)";
    }
}

// écris la classe Mage ici

public class Main {
    public static void main(String[] args) {
        Personnage guerrier = new Personnage("Ostro", 30);
        Personnage mage = new Mage("Bréva", 20, 50);
        System.out.println(guerrier.presenter());
        System.out.println(mage.presenter());
    }
}`,
        attendu: "Ostro (30 PV)\nBréva (20 PV) - mana 50",
        solution: J`class Personnage {
    protected String nom;
    protected int pv;

    Personnage(String nom, int pv) {
        this.nom = nom;
        this.pv = pv;
    }

    String presenter() {
        return nom + " (" + pv + " PV)";
    }
}

class Mage extends Personnage {
    private int mana;

    Mage(String nom, int pv, int mana) {
        super(nom, pv);
        this.mana = mana;
    }

    @Override
    String presenter() {
        return super.presenter() + " - mana " + mana;
    }
}

public class Main {
    public static void main(String[] args) {
        Personnage guerrier = new Personnage("Ostro", 30);
        Personnage mage = new Mage("Bréva", 20, 50);
        System.out.println(guerrier.presenter());
        System.out.println(mage.presenter());
    }
}`,
      },
    ],
  },

  {
    id: "j13",
    num: 13,
    lieu: "Le Marché des formes",
    sujet: "Polymorphisme et classes abstraites",
    intro: "« Au marché, on ne vend pas « une forme » : on vend des carrés, des cercles, des triangles. Mais tous savent dire leur aire. »",
    cours: `
<h2>Classe abstraite</h2>
<pre class="bloc">abstract class Forme {
    abstract double aire();          // pas de corps : chaque fille devra l'écrire

    String decrire() {               // une méthode normale est permise
        return "Forme d'aire " + aire();
    }
}

class Rectangle extends Forme {
    double largeur, hauteur;
    Rectangle(double l, double h) { largeur = l; hauteur = h; }
    double aire() { return largeur * hauteur; }
}</pre>
<ul>
<li>On ne peut pas faire <code>new Forme()</code> : une classe abstraite est un modèle incomplet.</li>
<li>Une classe fille non abstraite <strong>doit</strong> écrire toutes les méthodes abstraites.</li>
</ul>
<h2>Polymorphisme</h2>
<pre class="bloc">Forme[] formes = { new Rectangle(3, 4), new Triangle(6, 5) };
for (Forme f : formes) {
    System.out.println(f.aire());   // chaque objet utilise SA méthode
}</pre>
<p>Le même appel <code>f.aire()</code> fait des choses différentes selon l'objet réel : c'est la <strong>liaison dynamique</strong>.</p>
<h2>instanceof</h2>
<pre class="bloc">if (f instanceof Rectangle r) {   // teste ET convertit (Java 16+)
    System.out.println(r.largeur);
}</pre>`,
    exemples: [
      { titre: "le marché", code: J`abstract class Forme {
    abstract double aire();
    abstract String nom();
}

class Rectangle extends Forme {
    double largeur, hauteur;
    Rectangle(double l, double h) { largeur = l; hauteur = h; }
    double aire() { return largeur * hauteur; }
    String nom() { return "rectangle"; }
}

class Cercle extends Forme {
    double rayon;
    Cercle(double r) { rayon = r; }
    double aire() { return Math.PI * rayon * rayon; }
    String nom() { return "cercle"; }
}

public class Main {
    public static void main(String[] args) {
        Forme[] formes = { new Rectangle(3, 4), new Cercle(1) };
        for (Forme f : formes) {
            System.out.println(f.nom() + " : " + Math.round(f.aire() * 100) / 100.0);
        }
    }
}` },
    ],
    exercices: [
      {
        id: "j13-1",
        type: "qcm",
        question: "<p><code>Forme</code> est une classe abstraite. Que se passe-t-il avec <code>Forme f = new Forme();</code> ?</p>",
        choix: ["Ça crée une forme vide", "Erreur de compilation", "Erreur à l'exécution", "Ça crée une forme d'aire 0"],
        bonne: 1,
        explication: "Une classe abstraite ne s'instancie pas. En revanche <code>Forme f = new Rectangle(1, 2);</code> est permis.",
      },
      {
        id: "j13-2",
        type: "sortie",
        question: "<p>Qu'affiche ce programme ?</p>",
        code: J`abstract class Forme {
    abstract String nom();
}

class Carre extends Forme {
    String nom() { return "carré"; }
}

class Rond extends Forme {
    String nom() { return "rond"; }
}

public class Main {
    public static void main(String[] args) {
        Forme[] fs = { new Carre(), new Rond(), new Carre() };
        for (Forme f : fs) {
            System.out.print(f.nom() + " ");
        }
    }
}`,
        attendu: "carré rond carré",
      },
      {
        id: "j13-3",
        type: "trous",
        question: "<p>Complète pour n'afficher la largeur que si la forme est un rectangle.</p>",
        code: J`for (Forme f : formes) {
    if (f [[instanceof]] Rectangle r) {
        System.out.println("Largeur : " + [[r]].largeur);
    }
}`,
      },
      {
        id: "j13-4",
        type: "atelier",
        question: "<p>Complète <code>Rectangle</code> et <code>Triangle</code> (aire = base × hauteur / 2) pour que le <code>main</code> affiche :</p><pre class=\"bloc\">Aire totale : 27.0</pre>",
        depart: J`abstract class Forme {
    abstract double aire();
}

class Rectangle extends Forme {
    double largeur, hauteur;
    Rectangle(double largeur, double hauteur) {
        this.largeur = largeur;
        this.hauteur = hauteur;
    }
    // aire()
}

class Triangle extends Forme {
    // attributs, constructeur, aire()
}

public class Main {
    public static void main(String[] args) {
        Forme[] formes = { new Rectangle(3, 4), new Triangle(6, 5) };
        double total = 0;
        for (Forme f : formes) {
            total += f.aire();
        }
        System.out.println("Aire totale : " + total);
    }
}`,
        attendu: "Aire totale : 27.0",
        solution: J`abstract class Forme {
    abstract double aire();
}

class Rectangle extends Forme {
    double largeur, hauteur;
    Rectangle(double largeur, double hauteur) {
        this.largeur = largeur;
        this.hauteur = hauteur;
    }
    double aire() { return largeur * hauteur; }
}

class Triangle extends Forme {
    double base, hauteur;
    Triangle(double base, double hauteur) {
        this.base = base;
        this.hauteur = hauteur;
    }
    double aire() { return base * hauteur / 2; }
}

public class Main {
    public static void main(String[] args) {
        Forme[] formes = { new Rectangle(3, 4), new Triangle(6, 5) };
        double total = 0;
        for (Forme f : formes) {
            total += f.aire();
        }
        System.out.println("Aire totale : " + total);
    }
}`,
      },
    ],
  },

  {
    id: "j14",
    num: 14,
    lieu: "Le Pacte des guildes",
    sujet: "Interfaces, méthodes default, Comparable",
    intro: "« Pour entrer dans une guilde, on signe son pacte : “je sais voler”, “je sais nager”. On peut signer plusieurs pactes, mais il faut tenir chaque promesse. »",
    cours: `
<h2>Une interface est un contrat</h2>
<pre class="bloc">interface Volant {
    void voler();                     // public et abstraite par défaut
}

interface Nageur {
    void nager();
}

class Canard implements Volant, Nageur {   // plusieurs contrats possibles
    public void voler() { System.out.println("Le canard vole"); }
    public void nager() { System.out.println("Le canard nage"); }
}</pre>
<ul>
<li>Une classe <code>implements</code> autant d'interfaces qu'elle veut, mais n'<code>extends</code> qu'une classe.</li>
<li>Les méthodes implémentées doivent être <code>public</code>.</li>
<li>On peut typer une variable par l'interface : <code>Volant v = new Canard();</code></li>
<li>Une méthode <code>default</code> a un corps : les classes en héritent sans rien écrire.</li>
</ul>
<h2>Classe abstraite ou interface ?</h2>
<p>Classe abstraite : un parent commun avec de l'état (des attributs). Interface : une capacité que des classes sans lien peuvent partager.</p>
<h2>Comparable : apprendre à trier</h2>
<pre class="bloc">class Sac implements Comparable&lt;Sac&gt; {
    int poids;
    public int compareTo(Sac autre) {
        return Integer.compare(this.poids, autre.poids);  // négatif, 0 ou positif
    }
}
Arrays.sort(sacs);   // trie avec compareTo</pre>`,
    exemples: [
      { titre: "le pacte", code: J`interface Volant {
    void voler();
    default String devise() { return "Toujours plus haut"; }
}

interface Nageur {
    void nager();
}

class Canard implements Volant, Nageur {
    public void voler() { System.out.println("Le canard vole"); }
    public void nager() { System.out.println("Le canard nage"); }
}

public class Main {
    public static void main(String[] args) {
        Canard c = new Canard();
        c.voler();
        c.nager();
        Volant v = c;
        System.out.println(v.devise());
    }
}` },
    ],
    exercices: [
      {
        id: "j14-1",
        type: "qcm",
        question: "<p>Combien d'interfaces une classe peut-elle implémenter ?</p>",
        choix: ["une seule", "deux", "autant qu'elle veut", "aucune si elle a déjà un parent"],
        bonne: 2,
      },
      {
        id: "j14-2",
        type: "trous",
        question: "<p>Complète. Indice : une méthode d'interface est toujours publique.</p>",
        code: J`interface Volant {
    void voler();
}

class Dragon [[implements]] Volant {
    [[public]] void voler() {
        System.out.println("Le dragon s'envole");
    }
}`,
        explication: "Sans <code>public</code>, le compilateur refuse : on ne peut pas réduire la visibilité promise par l'interface.",
      },
      {
        id: "j14-3",
        type: "sortie",
        question: "<p>Qu'affiche ce programme ?</p>",
        code: J`interface Salueur {
    String nom();

    default String saluer() {
        return "Bonjour " + nom();
    }
}

class Mentor implements Salueur {
    public String nom() { return "Bréva"; }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Mentor().saluer());
    }
}`,
        attendu: "Bonjour Bréva",
      },
      {
        id: "j14-4",
        type: "atelier",
        question: "<p>Fais implémenter <code>Comparable&lt;Sac&gt;</code> à la classe <code>Sac</code> pour trier par poids croissant. Le <code>main</code> doit afficher :</p><pre class=\"bloc\">Java Kona Moka</pre>",
        depart: J`import java.util.Arrays;

class Sac {
    String origine;
    int poids;

    Sac(String origine, int poids) {
        this.origine = origine;
        this.poids = poids;
    }
}

public class Main {
    public static void main(String[] args) {
        Sac[] sacs = { new Sac("Moka", 12), new Sac("Java", 5), new Sac("Kona", 9) };
        Arrays.sort(sacs);
        for (Sac s : sacs) {
            System.out.print(s.origine + " ");
        }
        System.out.println();
    }
}`,
        attendu: "Java Kona Moka",
        indice: "<code>class Sac implements Comparable&lt;Sac&gt;</code> et une méthode <code>public int compareTo(Sac autre)</code>.",
        solution: J`import java.util.Arrays;

class Sac implements Comparable<Sac> {
    String origine;
    int poids;

    Sac(String origine, int poids) {
        this.origine = origine;
        this.poids = poids;
    }

    public int compareTo(Sac autre) {
        return Integer.compare(this.poids, autre.poids);
    }
}

public class Main {
    public static void main(String[] args) {
        Sac[] sacs = { new Sac("Moka", 12), new Sac("Java", 5), new Sac("Kona", 9) };
        Arrays.sort(sacs);
        for (Sac s : sacs) {
            System.out.print(s.origine + " ");
        }
        System.out.println();
    }
}`,
      },
    ],
  },
];
