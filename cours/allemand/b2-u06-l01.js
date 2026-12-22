Cours.lecon("allemand", {
  id: "b2-u06-l01",
  titre: "Le participe adjectivé",
  objectifs: ["Employer un participe comme adjectif", "Distinguer les deux participes", "Lire une phrase dense"],
  vocabulaire: [
    { id: "de.das-gekaufte-buch", en: "das gekaufte Buch", fr: "le livre acheté", exemple: { en: "Das gekaufte Buch ist spannend.", fr: "Le livre acheté est passionnant." } },
    { id: "de.das-schlafende-kind", en: "das schlafende Kind", fr: "l'enfant qui dort", exemple: { en: "Weck das schlafende Kind nicht.", fr: "Ne réveille pas l'enfant qui dort." } },
    { id: "de.kochend", en: "kochend", fr: "bouillant", exemple: { en: "Vorsicht, kochendes Wasser!", fr: "Attention, eau bouillante !" } },
    { id: "de.geschlossen", en: "geschlossen", fr: "fermé", exemple: { en: "Hinter geschlossenen Türen.", fr: "Derrière des portes closes." } },
    { id: "de.folgend", en: "folgend", fr: "suivant", exemple: { en: "Lesen Sie den folgenden Text.", fr: "Lisez le texte suivant." } },
    { id: "de.bekannt", en: "bekannt", fr: "connu", exemple: { en: "Sie ist eine bekannte Sängerin.", fr: "C'est une chanteuse connue." } },
  ],
  grammaire: `## Deux participes, deux idées
| Participe | Sens | Forme |
|---|---|---|
| I | en train de | infinitif + **d** : *schlafen**d*** |
| II | fait, subi | *gekauft, geschrieben* |

- *das **kochende** Wasser* — l'eau qui bout
- *das **gekochte** Ei* — l'œuf cuit

Ils prennent les terminaisons de l'adjectif.

## La grande spécialité de l'écrit
Tout se glisse entre l'article et le nom :

*das [gestern von meinem Bruder **gekaufte**] Buch* = le livre acheté hier par mon frère

## La méthode
1. article → 2. sautez au **nom** → 3. lisez le participe → 4. remontez les détails

À l'oral, on préfère une relative : *das Buch, das mein Bruder gestern gekauft hat*.`,
  exercices: [
    { type: "trous", question: "das schlafen___ Kind", indice: "qui dort (terminaison complète : -d + -e)", reponses: ["de"] },
    { type: "paires", paires: [["das gekaufte Buch", "le livre acheté"], ["das schlafende Kind", "l'enfant qui dort"], ["kochend", "bouillant"], ["geschlossen", "fermé"], ["folgend", "suivant"]] },
    { type: "trous", question: "der gekauft___ Tisch", indice: "terminaison", reponses: ["e"] },
    { type: "ordre", question: "Le livre acheté est passionnant.", mots: ["Das", "gekaufte", "Buch", "ist", "spannend."], reponses: ["Das gekaufte Buch ist spannend."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« das kochende Wasser »", options: ["l'eau qui bout", "l'eau cuite", "l'eau de cuisine"], reponse: "l'eau qui bout" },
    { type: "dictee", audio: "Weck das schlafende Kind nicht.", traduction: "Ne réveille pas l'enfant qui dort.", reponses: ["Weck das schlafende Kind nicht."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« der von allen gelobte Film »", options: ["le film loué par tous", "le film loué à tous", "tous louent un film"], reponse: "le film loué par tous" },
    { type: "ecoute", audio: "Vorsicht, kochendes Wasser!", traduction: "Attention, eau bouillante !", options: ["Vorsicht, kochendes Wasser!", "Hinter geschlossenen Türen.", "Lesen Sie den folgenden Text."], reponse: "Vorsicht, kochendes Wasser!" },
    { type: "traduction", sens: "fr-en", question: "Lisez le texte suivant.", reponses: ["Lesen Sie den folgenden Text."] },
    { type: "ordre", question: "C'est une chanteuse connue.", mots: ["Sie", "ist", "eine", "bekannte", "Sängerin."], reponses: ["Sie ist eine bekannte Sängerin."] },
    { type: "dictee", audio: "Lesen Sie den folgenden Text.", traduction: "Lisez le texte suivant.", reponses: ["Lesen Sie den folgenden Text."] },
  ],
});
