Cours.lecon("japonais", {
  id: "a1-u05-l03",
  titre: "Les compteurs",
  objectifs: ["Compter des objets", "Compter des personnes", "Reconnaître les compteurs courants"],
  vocabulaire: [
    { id: "ja.hitotsu", en: "ひとつ", rom: "hitotsu", fr: "un (objet)", exemple: { en: "りんごを ひとつ ください。", rom: "ringo o hitotsu kudasai.", fr: "Une pomme, s'il vous plaît." } },
    { id: "ja.futatsu", en: "ふたつ", rom: "futatsu", fr: "deux (objets)", exemple: { en: "ケーキを ふたつ かいます。", rom: "kēki o futatsu kaimasu.", fr: "J'achète deux gâteaux." } },
    { id: "ja.hitori", en: "ひとり", rom: "hitori", fr: "une personne / seul(e)", exemple: { en: "ひとりで たべます。", rom: "hitori de tabemasu.", fr: "Je mange seul." } },
    { id: "ja.futari", en: "ふたり", rom: "futari", fr: "deux personnes", exemple: { en: "こどもが ふたり います。", rom: "kodomo ga futari imasu.", fr: "J'ai deux enfants." } },
    { id: "ja.nin", en: "にん", rom: "nin", fr: "(compteur de personnes)", note: "À partir de trois.", exemple: { en: "さんにんです。", rom: "sannin desu.", fr: "Nous sommes trois." } },
    { id: "ja.mai", en: "まい", rom: "mai", fr: "(compteur d'objets plats)", exemple: { en: "きっぷを にまい ください。", rom: "kippu o nimai kudasai.", fr: "Deux billets, s'il vous plaît." } },
  ],
  grammaire: `## Pourquoi des compteurs ?
Comme « deux **feuilles** de papier » : en japonais, on fait cela pour **tout**.

## Le compteur passe-partout
| | | |
|---|---|---|
| 1 *ひとつ* hitotsu | 2 *ふたつ* futatsu | 3 *みっつ* mittsu |
| 4 *よっつ* yottsu | 5 *いつつ* itsutsu | 6 *むっつ* muttsu |
| 7 *ななつ* nanatsu | 8 *やっつ* yattsu | 9 *ここのつ* kokonotsu |
| 10 *とお* tō | | |

Avec lui, on se débrouille partout.

## Les plus utiles
| Compteur | Pour | Exemple |
|---|---|---|
| *〜にん* -nin | personnes | *さんにん* |
| *〜まい* -mai | plat | *にまい* |
| *〜ほん* -hon | long | *いっぽん* ippon |
| *〜さつ* -satsu | livres | *いっさつ* issatsu |
| *〜ひき* -hiki | petits animaux | *いっぴき* ippiki |
| *〜はい* -hai | verres | *いっぱい* ippai |

## La place
objet + *を* + **nombre** + verbe : *りんごを **ふたつ** ください。*`,
  romanisation: {"ふたり":"futari","ふたつ":"futatsu","ににん":"ninin","まい":"mai","にん":"nin","ほん":"hon","りんごを ひとつ ください。":"ringo o hitotsu kudasai","りんご ひとつ ください。":"ringo hitotsu kudasai"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Deux personnes", options: ["ふたり", "ふたつ", "ににん"], reponse: "ふたり" },
    { type: "paires", paires: [["ひとつ", "un (objet)"], ["ふたつ", "deux (objets)"], ["ひとり", "une personne / seul(e)"], ["ふたり", "deux personnes"], ["にん", "(compteur de personnes)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour compter des billets", options: ["まい", "にん", "ほん"], reponse: "まい" },
    { type: "ordre", question: "Une pomme, s'il vous plaît.", mots: ["りんごを", "ひとつ", "ください。"], reponses: ["りんごを ひとつ ください。"] },
    { type: "traduction", sens: "fr-en", question: "Une pomme, s'il vous plaît.", reponses: ["りんごを ひとつ ください。 / りんごを一つください / りんご ひとつ ください。"] },
    { type: "dictee", audio: "ケーキを ふたつ かいます。", traduction: "J'achète deux gâteaux.", reponses: ["ケーキを ふたつ かいます。"] },
    { type: "trous", question: "さん___です。(au restaurant)", indice: "personnes", reponses: ["にん / 人"] },
    { type: "ecoute", audio: "こどもが ふたり います。", traduction: "J'ai deux enfants.", options: ["こどもが ふたり います。", "きっぷを にまい ください。", "ひとりで たべます。"], reponse: "こどもが ふたり います。" },
    { type: "trous", question: "ケーキを ___ かいます。", indice: "deux", reponses: ["ふたつ / 二つ"] },
    { type: "ordre", question: "Je mange seul.", mots: ["ひとりで", "たべます。"], reponses: ["ひとりで たべます。"] },
    { type: "dictee", audio: "きっぷを にまい ください。", traduction: "Deux billets, s'il vous plaît.", reponses: ["きっぷを にまい ください。"] },
  ],
});
