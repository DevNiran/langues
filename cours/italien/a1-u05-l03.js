Cours.lecon("italien", {
  id: "a1-u05-l03",
  titre: "Andare, fare, venire, stare",
  objectifs: ["Maîtriser quatre irréguliers", "Dire où l'on va", "Employer fare dans ses expressions"],
  vocabulaire: [
    { id: "it.andare", en: "andare", fr: "aller", exemple: { en: "Vado al lavoro in bici.", fr: "Je vais au travail à vélo." } },
    { id: "it.fare", en: "fare", fr: "faire", exemple: { en: "Che cosa fai stasera?", fr: "Que fais-tu ce soir ?" } },
    { id: "it.venire", en: "venire", fr: "venir", exemple: { en: "Vieni con noi?", fr: "Tu viens avec nous ?" } },
    { id: "it.stare", en: "stare", fr: "aller (santé) / rester", exemple: { en: "Sto a casa oggi.", fr: "Je reste à la maison aujourd'hui." } },
    { id: "it.fare-colazione", en: "fare colazione", fr: "prendre le petit-déjeuner", exemple: { en: "Facciamo colazione al bar.", fr: "Nous prenons le petit-déjeuner au bar." } },
    { id: "it.fa-freddo", en: "fa freddo", fr: "il fait froid", exemple: { en: "Oggi fa molto freddo.", fr: "Aujourd'hui, il fait très froid." } },
  ],
  grammaire: `## Par cœur
| | andare | fare | venire | stare |
|---|---|---|---|---|
| io | *vado* | *faccio* | *vengo* | *sto* |
| tu | *vai* | *fai* | *vieni* | *stai* |
| lui, lei | *va* | *fa* | *viene* | *sta* |
| noi | *andiamo* | *facciamo* | *veniamo* | *stiamo* |
| voi | *andate* | *fate* | *venite* | *state* |
| loro | *vanno* | *fanno* | *vengono* | *stanno* |

## Andare a + infinitif
*Vado **a** mangiare.* — Je vais manger (je m'y rends). Ce n'est **pas** un futur proche : pour l'avenir, on dit *Domani mangio…*

## Fare partout
*fare una foto, fare la spesa* (les courses), *fare una passeggiata, fare la doccia*`,
  exercices: [
    { type: "trous", question: "Io ___ (andare) a casa.", indice: "vais", reponses: ["vado"] },
    { type: "paires", paires: [["andare", "aller"], ["fare", "faire"], ["venire", "venir"], ["stare", "aller (santé) / rester"], ["fare colazione", "prendre le petit-déjeuner"]] },
    { type: "trous", question: "Loro ___ (fare) la spesa.", indice: "font", reponses: ["fanno"] },
    { type: "ordre", question: "Je vais au travail à vélo.", mots: ["Vado", "al", "lavoro", "in", "bici."], reponses: ["Vado al lavoro in bici."] },
    { type: "trous", question: "Tu ___ (venire) con noi?", indice: "viens", reponses: ["vieni"] },
    { type: "dictee", audio: "Che cosa fai stasera?", traduction: "Que fais-tu ce soir ?", reponses: ["Che cosa fai stasera?"] },
    { type: "traduction", sens: "fr-en", question: "Que fais-tu ce soir ?", reponses: ["Che cosa fai stasera? / Che fai stasera? / Cosa fai stasera?"] },
    { type: "ecoute", audio: "Vieni con noi?", traduction: "Tu viens avec nous ?", options: ["Vieni con noi?", "Sto a casa oggi.", "Facciamo colazione al bar."], reponse: "Vieni con noi?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« faire les courses (nourriture) »", options: ["fare la spesa", "fare i corsi", "fare le corse"], reponse: "fare la spesa" },
    { type: "ordre", question: "Aujourd'hui, il fait très froid.", mots: ["Oggi", "fa", "molto", "freddo."], reponses: ["Oggi fa molto freddo."] },
    { type: "dictee", audio: "Facciamo colazione al bar.", traduction: "Nous prenons le petit-déjeuner au bar.", reponses: ["Facciamo colazione al bar."] },
  ],
});
