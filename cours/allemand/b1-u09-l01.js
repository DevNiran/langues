Cours.lecon("allemand", {
  id: "b1-u09-l01",
  titre: "L'allemand de tous les jours",
  objectifs: ["Comprendre l'allemand familier", "Réagir naturellement", "Reconnaître les contractions"],
  vocabulaire: [
    { id: "de.na", en: "na", fr: "alors / eh bien", exemple: { en: "Na, wie geht's?", fr: "Alors, ça va ?" } },
    { id: "de.genau", en: "genau", fr: "exactement / voilà", exemple: { en: "Genau, das meine ich!", fr: "Exactement, c'est ce que je veux dire !" } },
    { id: "de.quatsch", en: "quatsch", fr: "n'importe quoi", exemple: { en: "Quatsch, das stimmt nicht!", fr: "N'importe quoi, ce n'est pas vrai !" } },
    { id: "de.egal", en: "egal", fr: "égal", exemple: { en: "Das ist mir völlig egal.", fr: "Ça m'est complètement égal." } },
    { id: "de.der-kumpel", en: "der Kumpel", fr: "le pote", exemple: { en: "Ich gehe mit einem Kumpel raus.", fr: "Je sors avec un pote." } },
    { id: "de.krass", en: "krass", fr: "dingue / énorme", exemple: { en: "Das ist ja echt krass!", fr: "C'est vraiment dingue !" } },
  ],
  grammaire: `## Les petits mots
| Mot | Usage |
|---|---|
| *na?* | alors, ça va ? |
| *na ja* | bof |
| *ach so* | ah, d'accord |
| *echt?* | vraiment ? |
| *eben* | justement |
| *tja* | eh ben… |

## Contractions
| Écrit | Oral |
|---|---|
| *Wie geht es dir?* | *Wie geht's?* |
| *Ich habe es.* | *Ich hab's.* |
| *eine* | *'ne* |
| *nicht* | *nich* |
| *ist es* | *isses* |

## Expressions
- *Ich verstehe nur Bahnhof.* — Je n'y comprends rien.
- *Das ist mir Wurst.* — Je m'en fiche.
- *Ich drücke dir die Daumen.* — Je croise les doigts pour toi.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Das ist mir Wurst. »", options: ["Je m'en fiche.", "C'est ma saucisse.", "J'ai faim."], reponse: "Je m'en fiche." },
    { type: "paires", paires: [["na", "alors / eh bien"], ["genau", "exactement / voilà"], ["quatsch", "n'importe quoi"], ["egal", "égal"], ["der Kumpel", "le pote"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ich drücke dir die Daumen. »", options: ["Je croise les doigts pour toi.", "Je te serre la main.", "Je te fais mal au pouce."], reponse: "Je croise les doigts pour toi." },
    { type: "ordre", question: "Alors, ça va ?", mots: ["Na,", "wie", "geht's?"], reponses: ["Na, wie geht's?"] },
    { type: "trous", question: "Ich verstehe nur ___.", indice: "je n'y comprends rien", reponses: ["Bahnhof"] },
    { type: "dictee", audio: "Genau, das meine ich!", traduction: "Exactement, c'est ce que je veux dire !", reponses: ["Genau, das meine ich!"] },
    { type: "traduction", sens: "fr-en", question: "Ça m'est égal.", reponses: ["Das ist mir egal. / Es ist mir egal."] },
    { type: "ecoute", audio: "Quatsch, das stimmt nicht!", traduction: "N'importe quoi, ce n'est pas vrai !", options: ["Quatsch, das stimmt nicht!", "Das ist mir völlig egal.", "Ich gehe mit einem Kumpel raus."], reponse: "Quatsch, das stimmt nicht!" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ach so! »", options: ["Ah, d'accord !", "Pas comme ça !", "Oh non !"], reponse: "Ah, d'accord !" },
    { type: "ordre", question: "C'est vraiment dingue !", mots: ["Das", "ist", "ja", "echt", "krass!"], reponses: ["Das ist ja echt krass!"] },
    { type: "dictee", audio: "Ich gehe mit einem Kumpel raus.", traduction: "Je sors avec un pote.", reponses: ["Ich gehe mit einem Kumpel raus."] },
  ],
});
