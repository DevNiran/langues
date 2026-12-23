Cours.lecon("italien", {
  id: "b2-u08-l01",
  titre: "Farsi tagliare i capelli : faire faire",
  objectifs: ["Dire « faire faire »", "Dire à qui on le fait faire", "Dire « laisser faire »"],
  vocabulaire: [
    { id: "it.far-riparare", en: "far riparare", fr: "faire réparer", exemple: { en: "Ho fatto riparare la macchina.", fr: "J'ai fait réparer la voiture." } },
    { id: "it.farsi-tagliare-i-capelli", en: "farsi tagliare i capelli", fr: "se faire couper les cheveux", exemple: { en: "Mi faccio tagliare i capelli domani.", fr: "Je me fais couper les cheveux demain." } },
    { id: "it.lasciare", en: "lasciare", fr: "laisser", exemple: { en: "Lasciami parlare, per favore!", fr: "Laisse-moi parler, s'il te plaît !" } },
    { id: "it.far-vedere", en: "far vedere", fr: "montrer", exemple: { en: "Fammi vedere le foto!", fr: "Montre-moi les photos !" } },
    { id: "it.far-sapere", en: "far sapere", fr: "faire savoir", exemple: { en: "Ti faccio sapere domani.", fr: "Je te tiens au courant demain." } },
    { id: "it.far-ridere", en: "far ridere", fr: "faire rire", exemple: { en: "Questo film mi fa ridere.", fr: "Ce film me fait rire." } },
  ],
  grammaire: `## Fare + infinitif
| Phrase | Sens |
|---|---|
| *Lavo la macchina.* | Je lave la voiture. |
| *Faccio **lavare** la macchina.* | Je fais laver la voiture. |

Rien ne se glisse entre *fare* et l'infinitif, sauf de petits mots comme *anche, sempre*.

## Par qui ?
Avec ***a*** ou ***da*** : *Faccio lavare la macchina **a** mio figlio / **da** un professionista.*

## Les pronoms montent devant fare
***La** faccio lavare.* — ***Gliela** faccio lavare.* À l'impératif, ils se collent : *Fa**mmi** vedere!*

## Pour soi : farsi
***Mi sono** fatto tagliare i capelli.* — Je me suis fait couper les cheveux (auxiliaire *essere*).

## Laisser
*Lascia**mi** dormire!* — *Lo lascio parlare.* — Je le laisse parler.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai fait réparer la voiture. »", options: ["Ho fatto riparare la macchina.", "Ho riparato fare la macchina.", "Ho fatto di riparare la macchina."], reponse: "Ho fatto riparare la macchina." },
    { type: "paires", paires: [["far riparare", "faire réparer"], ["farsi tagliare i capelli", "se faire couper les cheveux"], ["lasciare", "laisser"], ["far vedere", "montrer"], ["far sapere", "faire savoir"]] },
    { type: "trous", question: "Questo film mi ___ ridere.", indice: "fait", reponses: ["fa"] },
    { type: "ordre", question: "J'ai fait réparer la voiture.", mots: ["Ho", "fatto", "riparare", "la", "macchina."], reponses: ["Ho fatto riparare la macchina."] },
    { type: "trous", question: "___ parlare, per favore! (lasciare, tu)", indice: "laisse-moi", reponses: ["Lasciami"] },
    { type: "dictee", audio: "Mi faccio tagliare i capelli domani.", traduction: "Je me fais couper les cheveux demain.", reponses: ["Mi faccio tagliare i capelli domani."] },
    { type: "traduction", sens: "fr-en", question: "Montre-moi les photos !", reponses: ["Fammi vedere le foto!"] },
    { type: "ecoute", audio: "Lasciami parlare, per favore!", traduction: "Laisse-moi parler, s'il te plaît !", options: ["Lasciami parlare, per favore!", "Fammi vedere le foto!", "Ti faccio sapere domani."], reponse: "Lasciami parlare, per favore!" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« La voiture ? Je la fais laver. »", options: ["La faccio lavare.", "Faccio lavarela.", "Faccio la lavare."], reponse: "La faccio lavare." },
    { type: "ordre", question: "Ce film me fait rire.", mots: ["Questo", "film", "mi", "fa", "ridere."], reponses: ["Questo film mi fa ridere."] },
    { type: "dictee", audio: "Ti faccio sapere domani.", traduction: "Je te tiens au courant demain.", reponses: ["Ti faccio sapere domani."] },
  ],
});
