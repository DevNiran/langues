Cours.lecon("neerlandais", {
  id: "c1-u03-l02",
  titre: "Les proverbes",
  objectifs: ["Retenir des proverbes", "Trouver l'équivalent français", "Les citer à moitié"],
  vocabulaire: [
    { id: "nl.het-spreekwoord", en: "het spreekwoord", fr: "le proverbe", exemple: { en: "Dat is een oud spreekwoord.", fr: "C'est un vieux proverbe." } },
    { id: "nl.oost-west-thuis-best", en: "oost west, thuis best", fr: "on n'est bien que chez soi", exemple: { en: "Eindelijk thuis. Oost west, thuis best.", fr: "Enfin à la maison. On n'est bien que chez soi." } },
    { id: "nl.wagen", en: "wagen", fr: "oser, risquer", exemple: { en: "Wie niet waagt, die niet wint.", fr: "Qui ne risque rien n'a rien." } },
    { id: "nl.de-boom", en: "de boom", fr: "l'arbre", exemple: { en: "Hoge bomen vangen veel wind.", fr: "Les grands arbres prennent beaucoup de vent." } },
    { id: "nl.blaffen", en: "blaffen", fr: "aboyer", exemple: { en: "Blaffende honden bijten niet.", fr: "Chien qui aboie ne mord pas." } },
    { id: "nl.de-gewoonte", en: "de gewoonte", fr: "l'habitude", exemple: { en: "Hij citeert uit gewoonte spreekwoorden.", fr: "Il cite des proverbes par habitude." } },
  ],
  grammaire: `## Avec leur équivalent
| Néerlandais | Français |
|---|---|
| *De appel valt niet ver van de boom.* | Tel père, tel fils. |
| *Beter laat dan nooit.* | Mieux vaut tard que jamais. |
| *Beter één vogel in de hand dan tien in de lucht.* | Un tiens vaut mieux que deux tu l'auras. |
| *Uit het oog, uit het hart.* | Loin des yeux, loin du cœur. |
| *De morgenstond heeft goud in de mond.* | L'avenir appartient à ceux qui se lèvent tôt. |
| *Als het kalf verdronken is, dempt men de put.* | On ferme le puits quand le veau s'est noyé : trop tard ! |

## Leur grammaire
- le verbe tombe souvent : *Oost west, thuis best.*
- ***Wie** …, **die** …* : celui qui…, celui-là…

## La première moitié suffit
*Beter laat…* ; *Uit het oog…* : l'autre complète dans sa tête. On les amène par *Zoals het spreekwoord zegt: …*`,
  exercices: [
    { type: "trous", question: "Oost west, ___ best.", indice: "chez soi", reponses: ["thuis"] },
    { type: "paires", paires: [["het spreekwoord", "le proverbe"], ["oost west, thuis best", "on n'est bien que chez soi"], ["wagen", "oser, risquer"], ["de boom", "l'arbre"], ["blaffen", "aboyer"]] },
    { type: "trous", question: "Wie niet ___, die niet wint.", indice: "tente", reponses: ["waagt"] },
    { type: "ordre", question: "C'est un vieux proverbe.", mots: ["Dat", "is", "een", "oud", "spreekwoord."], reponses: ["Dat is een oud spreekwoord."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« De appel valt niet ver van de boom. »", options: ["Tel père, tel fils.", "La récolte est bonne.", "Mieux vaut prévenir que guérir."], reponse: "Tel père, tel fils." },
    { type: "dictee", audio: "Eindelijk thuis. Oost west, thuis best.", traduction: "Enfin à la maison. On n'est bien que chez soi.", reponses: ["Eindelijk thuis. Oost west, thuis best."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Uit het oog, … »", options: ["uit het hart", "in de hand", "thuis best"], reponse: "uit het hart" },
    { type: "ecoute", audio: "Wie niet waagt, die niet wint.", traduction: "Qui ne risque rien n'a rien.", options: ["Wie niet waagt, die niet wint.", "Hoge bomen vangen veel wind.", "Blaffende honden bijten niet."], reponse: "Wie niet waagt, die niet wint." },
    { type: "traduction", sens: "fr-en", question: "Mieux vaut tard que jamais.", reponses: ["Beter laat dan nooit."] },
    { type: "ordre", question: "Il cite des proverbes par habitude.", mots: ["Hij", "citeert", "uit", "gewoonte", "spreekwoorden."], reponses: ["Hij citeert uit gewoonte spreekwoorden."] },
    { type: "dictee", audio: "Blaffende honden bijten niet.", traduction: "Chien qui aboie ne mord pas.", reponses: ["Blaffende honden bijten niet."] },
  ],
});
