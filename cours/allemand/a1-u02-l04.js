Cours.lecon("allemand", {
  id: "a1-u02-l04",
  titre: "Pays, nationalités, langues",
  objectifs: ["Dire d'où l'on vient", "Parler des langues", "Dire où l'on habite"],
  vocabulaire: [
    { id: "de.woher", en: "woher", fr: "d'où", exemple: { en: "Woher kommst du?", fr: "D'où viens-tu ?" } },
    { id: "de.kommen", en: "kommen", fr: "venir", exemple: { en: "Ich komme aus Belgien.", fr: "Je viens de Belgique." } },
    { id: "de.wohnen", en: "wohnen", fr: "habiter", exemple: { en: "Wir wohnen in Berlin.", fr: "Nous habitons à Berlin." } },
    { id: "de.sprechen", en: "sprechen", fr: "parler", exemple: { en: "Sprechen Sie Deutsch?", fr: "Parlez-vous allemand ?" } },
    { id: "de.deutsch", en: "Deutsch", fr: "allemand (langue)", exemple: { en: "Ich lerne seit März Deutsch.", fr: "J'apprends l'allemand depuis mars." } },
    { id: "de.die-schweiz", en: "die Schweiz", fr: "la Suisse", note: "Un des rares pays avec article.", exemple: { en: "Sie kommt aus der Schweiz.", fr: "Elle vient de Suisse." } },
  ],
  grammaire: `## Pays, personne, langue
| Pays | Lui | Elle | Langue |
|---|---|---|---|
| *Deutschland* | *Deutscher* | *Deutsche* | *Deutsch* |
| *Frankreich* | *Franzose* | *Französin* | *Französisch* |
| *Italien* | *Italiener* | *Italienerin* | *Italienisch* |
| *England* | *Engländer* | *Engländerin* | *Englisch* |

*Ich bin Franzose.* — sans article.

## Aus et in
- origine : ***aus** Frankreich*
- lieu : ***in** Frankreich, **in** Paris*

## Pays avec article
*die Schweiz, die Türkei, die USA* : *aus **der** Schweiz, in **den** USA*`,
  exercices: [
    { type: "trous", question: "Ich komme ___ Italien.", indice: "de", reponses: ["aus"] },
    { type: "paires", paires: [["woher", "d'où"], ["kommen", "venir"], ["wohnen", "habiter"], ["sprechen", "parler"], ["Deutsch", "allemand (langue)"]] },
    { type: "trous", question: "Wir wohnen ___ Berlin.", indice: "à", reponses: ["in"] },
    { type: "ordre", question: "D'où viens-tu ?", mots: ["Woher", "kommst", "du?"], reponses: ["Woher kommst du?"] },
    { type: "traduction", sens: "fr-en", question: "D'où viens-tu ?", reponses: ["Woher kommst du? / Woher bist du?"] },
    { type: "dictee", audio: "Ich komme aus Belgien.", traduction: "Je viens de Belgique.", reponses: ["Ich komme aus Belgien."] },
    { type: "traduction", sens: "fr-en", question: "Parlez-vous français ?", reponses: ["Sprechen Sie Französisch?"] },
    { type: "ecoute", audio: "Wir wohnen in Berlin.", traduction: "Nous habitons à Berlin.", options: ["Wir wohnen in Berlin.", "Sprechen Sie Deutsch?", "Ich lerne seit März Deutsch."], reponse: "Wir wohnen in Berlin." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Une Française", options: ["eine Französin", "eine Franzose", "eine Französisch"], reponse: "eine Französin" },
    { type: "ordre", question: "Elle vient de Suisse.", mots: ["Sie", "kommt", "aus", "der", "Schweiz."], reponses: ["Sie kommt aus der Schweiz."] },
    { type: "dictee", audio: "Ich lerne seit März Deutsch.", traduction: "J'apprends l'allemand depuis mars.", reponses: ["Ich lerne seit März Deutsch."] },
  ],
});
