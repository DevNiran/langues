Cours.lecon("italien", {
  id: "a1-u03-l03",
  titre: "Avere : avoir, et dire son âge",
  objectifs: ["Conjuguer avere", "Dire son âge", "Dire qu'on a faim ou froid"],
  vocabulaire: [
    { id: "it.avere", en: "avere", fr: "avoir", exemple: { en: "Avete una macchina?", fr: "Vous avez une voiture ?" } },
    { id: "it.ho-anni", en: "ho … anni", fr: "j'ai … ans", exemple: { en: "Ho trent'anni.", fr: "J'ai trente ans." } },
    { id: "it.quanti-anni-hai", en: "quanti anni hai?", fr: "quel âge as-tu ?", exemple: { en: "Scusa, quanti anni hai?", fr: "Excuse-moi, quel âge as-tu ?" } },
    { id: "it.ho-fame", en: "ho fame", fr: "j'ai faim", exemple: { en: "Ho fame e ho sete.", fr: "J'ai faim et j'ai soif." } },
    { id: "it.il-compleanno", en: "il compleanno", fr: "l'anniversaire", exemple: { en: "Oggi è il mio compleanno.", fr: "Aujourd'hui, c'est mon anniversaire." } },
    { id: "it.avere-ragione", en: "avere ragione", fr: "avoir raison", exemple: { en: "Hai ragione, è tardi.", fr: "Tu as raison, il est tard." } },
  ],
  grammaire: `## Avere
| | |
|---|---|
| io | *ho* |
| tu | *hai* |
| lui, lei, Lei | *ha* |
| noi | *abbiamo* |
| voi | *avete* |
| loro | *hanno* |

Le **h** ne se prononce pas : il distingue *ho* (j'ai) de *o* (ou), *hanno* (ils ont) de *anno* (année).

## L'âge
Comme en français, on **a** un âge : *Ho vent'anni.* À une personne qu'on vouvoie : *Quanti anni **ha**?*

## Avoir faim, soif, froid
*ho fame, ho sete, ho freddo, ho caldo, ho sonno* (sommeil), *ho paura, ho fretta* (je suis pressé), *ho ragione, ho torto*`,
  exercices: [
    { type: "trous", question: "Io ___ venti anni.", indice: "ai", reponses: ["ho"] },
    { type: "paires", paires: [["avere", "avoir"], ["ho … anni", "j'ai … ans"], ["quanti anni hai?", "quel âge as-tu ?"], ["ho fame", "j'ai faim"], ["il compleanno", "l'anniversaire"]] },
    { type: "trous", question: "Loro ___ fame.", indice: "ont", reponses: ["hanno"] },
    { type: "ordre", question: "Vous avez une voiture ?", mots: ["Avete", "una", "macchina?"], reponses: ["Avete una macchina?"] },
    { type: "traduction", sens: "fr-en", question: "Quel âge as-tu ?", reponses: ["Quanti anni hai?"] },
    { type: "dictee", audio: "Scusa, quanti anni hai?", traduction: "Excuse-moi, quel âge as-tu ?", reponses: ["Scusa, quanti anni hai?"] },
    { type: "traduction", sens: "fr-en", question: "J'ai froid.", reponses: ["Ho freddo. / Io ho freddo."] },
    { type: "ecoute", audio: "Ho fame e ho sete.", traduction: "J'ai faim et j'ai soif.", options: ["Ho fame e ho sete.", "Oggi è il mio compleanno.", "Hai ragione, è tardi."], reponse: "Ho fame e ho sete." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ho fretta »", options: ["je suis pressé", "j'ai froid", "j'ai peur"], reponse: "je suis pressé" },
    { type: "ordre", question: "Tu as raison, il est tard.", mots: ["Hai", "ragione,", "è", "tardi."], reponses: ["Hai ragione, è tardi."] },
    { type: "dictee", audio: "Oggi è il mio compleanno.", traduction: "Aujourd'hui, c'est mon anniversaire.", reponses: ["Oggi è il mio compleanno."] },
  ],
});
