Cours.lecon("italien", {
  id: "c1-u06-l01",
  titre: "Ragazzino, librone, tempaccio",
  objectifs: ["Nuancer avec un suffixe", "Reconnaître les faux diminutifs", "Sentir la tendresse ou le mépris"],
  vocabulaire: [
    { id: "it.un-attimino", en: "un attimino", fr: "un petit instant", exemple: { en: "Aspetta un attimino.", fr: "Attends un petit instant." } },
    { id: "it.un-gattino", en: "un gattino", fr: "un chaton", exemple: { en: "Che carino quel gattino!", fr: "Qu'il est mignon, ce chaton !" } },
    { id: "it.un-librone", en: "un librone", fr: "un gros livre", exemple: { en: "Ha letto un librone di mille pagine.", fr: "Il a lu un pavé de mille pages." } },
    { id: "it.un-tempaccio", en: "un tempaccio", fr: "un sale temps", exemple: { en: "Che tempaccio oggi!", fr: "Quel sale temps aujourd'hui !" } },
    { id: "it.una-parolaccia", en: "una parolaccia", fr: "un gros mot", exemple: { en: "Non si dicono le parolacce!", fr: "On ne dit pas de gros mots !" } },
    { id: "it.benone", en: "benone", fr: "très bien", exemple: { en: "Oggi sto proprio benone.", fr: "Aujourd'hui, je vais vraiment très bien." } },
  ],
  grammaire: `## Quatre couleurs
| Suffixe | Idée | Exemple |
|---|---|---|
| *-ino, -etto, -ello* | petit, tendre | *casetta, fratellino, finestrella* |
| *-one* | grand, gros | *portone, nasone* |
| *-accio* | mauvais, laid | *ragazzaccio, giornataccia* |
| *-uccio, -uzzo* | tendre ou mesquin | *caruccio, avvocatuccio* |

Avec *-one*, un nom féminin devient souvent masculin : *una donna → un donnone*, *la palla → il pallone*.

## Adjectifs et adverbes
*bene → ben**ino**, ben**one*** ; *piano → pian**ino*** ; *giallo → giall**ino*** (jaune pâle) ; *pigro → pigr**one*** (gros paresseux) ; *poco → poch**ino***

## Les faux diminutifs
| Mot | Sens réel |
|---|---|
| *il mattone* | la brique (pas un grand matin !) |
| *il tacchino* | la dinde (pas un petit talon) |
| *il cavalletto* | le chevalet |
| *lo spaghetto* | un spaghetti (petite ficelle, *spago*) |
| *la rosetta* | un petit pain |

## Les verbes aussi
*mangi**ucchi**are* grignoter ; *dorm**icchi**are* somnoler ; *cant**icchi**are* fredonner ; *salt**ell**are* sautiller`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Che tempaccio! »", options: ["Quel sale temps !", "Quel beau temps !", "Il est tard !"], reponse: "Quel sale temps !" },
    { type: "paires", paires: [["un attimino", "un petit instant"], ["un gattino", "un chaton"], ["un librone", "un gros livre"], ["un tempaccio", "un sale temps"], ["una parolaccia", "un gros mot"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« mattone »", options: ["brique", "grand matin", "gros fou"], reponse: "brique" },
    { type: "ordre", question: "Attends un petit instant.", mots: ["Aspetta", "un", "attimino."], reponses: ["Aspetta un attimino."] },
    { type: "trous", question: "Un grosso libro è un libr___.", indice: "gros", reponses: ["one"] },
    { type: "dictee", audio: "Che carino quel gattino!", traduction: "Qu'il est mignon, ce chaton !", reponses: ["Che carino quel gattino!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« canticchiare »", options: ["fredonner", "chanter très fort", "mal chanter en public"], reponse: "fredonner" },
    { type: "ecoute", audio: "Ha letto un librone di mille pagine.", traduction: "Il a lu un pavé de mille pages.", options: ["Ha letto un librone di mille pagine.", "Che tempaccio oggi!", "Non si dicono le parolacce!"], reponse: "Ha letto un librone di mille pagine." },
    { type: "traduction", sens: "fr-en", question: "Attends un petit instant.", reponses: ["Aspetta un attimino. / Aspetta un attimo. / Aspetta un momentino."] },
    { type: "ordre", question: "Aujourd'hui, je vais vraiment très bien.", mots: ["Oggi", "sto", "proprio", "benone."], reponses: ["Oggi sto proprio benone."] },
    { type: "dictee", audio: "Non si dicono le parolacce!", traduction: "On ne dit pas de gros mots !", reponses: ["Non si dicono le parolacce!"] },
  ],
});
