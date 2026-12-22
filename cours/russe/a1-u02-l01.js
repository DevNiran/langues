Cours.lecon("russe", {
  id: "a1-u02-l01",
  titre: "L'accent tonique et la réduction des voyelles",
  objectifs: ["Repérer l'accent tonique", "Lire о et е sans accent", "Prononcer comme un Russe"],
  vocabulaire: [
    { id: "ru.moloko", en: "молоко", fr: "lait", note: "« ma-la-KO » : seul le dernier о se dit « o ».", exemple: { en: "Молоко очень холодное.", fr: "Le lait est très froid." } },
    { id: "ru.voda", en: "вода", fr: "eau", note: "« va-DA ».", exemple: { en: "Это холодная вода.", fr: "C'est de l'eau froide." } },
    { id: "ru.gorod", en: "город", fr: "ville", note: "« GO-rat » : le д final se dit « t ».", exemple: { en: "Это большой город.", fr: "C'est une grande ville." } },
    { id: "ru.khorosho", en: "хорошо", fr: "bien", note: "« kha-ra-CHO ».", exemple: { en: "Всё очень хорошо.", fr: "Tout va très bien." } },
    { id: "ru.okno", en: "окно", fr: "fenêtre", note: "« ak-NO ».", exemple: { en: "Вот моё окно.", fr: "Voici ma fenêtre." } },
    { id: "ru.reka", en: "река", fr: "rivière", note: "« ri-KA » : е sans accent se dit « i ».", exemple: { en: "Это очень красивая река.", fr: "C'est une très belle rivière." } },
  ],
  grammaire: `## Un seul accent par mot
Une syllabe est **forte et longue**, les autres sont faibles. L'accent n'est pas écrit : on l'apprend avec chaque mot. Dans les dictionnaires, il est noté ainsi : *молоко́*.

## Les voyelles faibles changent
| Lettre | Avec accent | Sans accent |
|---|---|---|
| **о** | « o » | « a » : *вода* « va-DA » |
| **е** | « yé » | « i » : *река* « ri-KA » |
| **я** | « ya » | « i » : *язык* « i-ZYK » |

**ё** porte **toujours** l'accent.

## Les consonnes finales durcissent
| Écrit | Se dit |
|---|---|
| б | p : *хлеб* « khliep » |
| д | t : *город* « GO-rat » |
| г | k : *друг* « drouk » |
| в | f : *Киев* « KI-yef » |`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« вода » se prononce", options: ["va-DA", "VO-da", "vo-DA"], reponse: "va-DA" },
    { type: "paires", paires: [["молоко", "lait"], ["вода", "eau"], ["город", "ville"], ["хорошо", "bien"], ["окно", "fenêtre"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« хлеб » (pain) finit par le son", options: ["p", "b", "bé"], reponse: "p" },
    { type: "ordre", question: "Le lait est très froid.", mots: ["Молоко", "очень", "холодное."], reponses: ["Молоко очень холодное."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle voyelle porte toujours l'accent ?", options: ["ё", "о", "е"], reponse: "ё" },
    { type: "dictee", audio: "Это холодная вода.", traduction: "C'est de l'eau froide.", reponses: ["Это холодная вода."] },
    { type: "trous", question: "Это большой ___.", indice: "ville", reponses: ["город"] },
    { type: "ecoute", audio: "Это большой город.", traduction: "C'est une grande ville.", options: ["Это большой город.", "Всё очень хорошо.", "Вот моё окно."], reponse: "Это большой город." },
    { type: "traduction", sens: "fr-en", question: "C'est bien.", reponses: ["Это хорошо."] },
    { type: "ordre", question: "C'est une très belle rivière.", mots: ["Это", "очень", "красивая", "река."], reponses: ["Это очень красивая река."] },
    { type: "dictee", audio: "Вот моё окно.", traduction: "Voici ma fenêtre.", reponses: ["Вот моё окно."] },
  ],
});
