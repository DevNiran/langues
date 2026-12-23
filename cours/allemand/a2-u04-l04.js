Cours.lecon("allemand", {
  id: "a2-u04-l04",
  titre: "Weißt du, wo sie wohnt?",
  objectifs: ["Poser une question indirecte", "Conjuguer wissen", "Distinguer wissen, kennen, können"],
  vocabulaire: [
    { id: "de.wissen", en: "wissen", fr: "savoir", exemple: { en: "Weißt du, wo sie wohnt?", fr: "Sais-tu où elle habite ?" } },
    { id: "de.kennen", en: "kennen", fr: "connaître", exemple: { en: "Ich kenne diese Stadt gut.", fr: "Je connais bien cette ville." } },
    { id: "de.sagen", en: "sagen", fr: "dire", exemple: { en: "Sag mir, was du denkst.", fr: "Dis-moi ce que tu penses." } },
    { id: "de.konnen-sie-mir-sagen", en: "können Sie mir sagen", fr: "pouvez-vous me dire", exemple: { en: "Können Sie mir sagen, wo die Bank ist?", fr: "Pouvez-vous me dire où est la banque ?" } },
    { id: "de.verstehen", en: "verstehen", fr: "comprendre", exemple: { en: "Ich verstehe nicht, warum er lacht.", fr: "Je ne comprends pas pourquoi il rit." } },
    { id: "de.wie-lange", en: "wie lange", fr: "combien de temps", exemple: { en: "Weißt du, wie lange es dauert?", fr: "Sais-tu combien de temps ça dure ?" } },
  ],
  grammaire: `## Le mot en w- sert de lien, verbe à la fin
| Question directe | Question indirecte |
|---|---|
| *Wann **kommt** der Zug?* | *Weißt du, **wann** der Zug **kommt**?* |
| *Wo **ist** die Bank?* | *Sagen Sie mir, **wo** die Bank **ist**.* |
| *Was **machst** du?* | *Ich frage mich, **was** du **machst**.* |

C'est aussi **plus poli** qu'une question directe.

## Wissen, irrégulier
| | |
|---|---|
| ich, er | *weiß* |
| du | *weißt* |
| wir, sie, Sie | *wissen* |
| ihr | *wisst* |

## Trois verbes à ne pas confondre
| Verbe | Sens | Exemple |
|---|---|---|
| *wissen* | savoir un fait | *Ich **weiß** es nicht.* |
| *kennen* | connaître | *Ich **kenne** Paul.* |
| *können* | savoir faire | *Ich **kann** schwimmen.* |`,
  exercices: [
    { type: "traduction", sens: "fr-en", question: "Sais-tu où elle habite ?", reponses: ["Weißt du, wo sie wohnt?"] },
    { type: "paires", paires: [["wissen", "savoir"], ["kennen", "connaître"], ["sagen", "dire"], ["können Sie mir sagen", "pouvez-vous me dire"], ["verstehen", "comprendre"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je connais Paul. »", options: ["Ich kenne Paul.", "Ich weiß Paul.", "Ich kann Paul."], reponse: "Ich kenne Paul." },
    { type: "ordre", question: "Sais-tu où elle habite ?", mots: ["Weißt", "du,", "wo", "sie", "wohnt?"], reponses: ["Weißt du, wo sie wohnt?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Weißt du, wann… »", options: ["der Zug kommt", "kommt der Zug", "der kommt Zug"], reponse: "der Zug kommt" },
    { type: "dictee", audio: "Ich kenne diese Stadt gut.", traduction: "Je connais bien cette ville.", reponses: ["Ich kenne diese Stadt gut."] },
    { type: "trous", question: "Ich ___ es nicht.", indice: "sais", reponses: ["weiß"] },
    { type: "ecoute", audio: "Sag mir, was du denkst.", traduction: "Dis-moi ce que tu penses.", options: ["Sag mir, was du denkst.", "Können Sie mir sagen, wo die Bank ist?", "Ich verstehe nicht, warum er lacht."], reponse: "Sag mir, was du denkst." },
    { type: "trous", question: "Ich ___ schwimmen. (savoir faire)", indice: "sais", reponses: ["kann"] },
    { type: "ordre", question: "Sais-tu combien de temps ça dure ?", mots: ["Weißt", "du,", "wie", "lange", "es", "dauert?"], reponses: ["Weißt du, wie lange es dauert?"] },
    { type: "dictee", audio: "Ich verstehe nicht, warum er lacht.", traduction: "Je ne comprends pas pourquoi il rit.", reponses: ["Ich verstehe nicht, warum er lacht."] },
  ],
});
