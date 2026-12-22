Cours.lecon("allemand", {
  id: "a1-u03-l02",
  titre: "De 20 à 100 et l'âge",
  objectifs: ["Compter jusqu'à 100", "Lire les nombres à l'envers", "Dire son âge"],
  vocabulaire: [
    { id: "de.wie-alt", en: "wie alt", fr: "quel âge", exemple: { en: "Wie alt bist du?", fr: "Quel âge as-tu ?" } },
    { id: "de.ich-bin-jahre-alt", en: "ich bin … Jahre alt", fr: "j'ai … ans", exemple: { en: "Ich bin dreißig Jahre alt.", fr: "J'ai trente ans." } },
    { id: "de.einundzwanzig", en: "einundzwanzig", fr: "vingt et un", exemple: { en: "Sie ist einundzwanzig.", fr: "Elle a vingt et un ans." } },
    { id: "de.funfzig", en: "fünfzig", fr: "cinquante", exemple: { en: "Mein Vater ist fünfzig.", fr: "Mon père a cinquante ans." } },
    { id: "de.hundert", en: "hundert", fr: "cent", exemple: { en: "Das kostet hundert Euro.", fr: "Ça coûte cent euros." } },
    { id: "de.der-geburtstag", en: "der Geburtstag", fr: "l'anniversaire", exemple: { en: "Heute ist mein Geburtstag.", fr: "Aujourd'hui, c'est mon anniversaire." } },
  ],
  grammaire: `## Les dizaines
*zwanzig* 20, *drei**ß**ig* 30, *vierzig* 40, *fünfzig* 50, *sechzig* 60, *siebzig* 70, *achtzig* 80, *neunzig* 90, *hundert* 100

## À l'envers !
On dit l'unité **d'abord**, en un seul mot :
- 21 = *ein**und**zwanzig* (un-et-vingt)
- 45 = *fünf**und**vierzig*
- 98 = *acht**und**neunzig*

Pour noter un numéro, écrivez l'unité puis la dizaine **devant**.

## L'âge avec être
*Ich **bin** zwanzig (Jahre alt).* — littéralement « je suis vingt ans vieux ».`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "45", options: ["fünfundvierzig", "vierundfünfzig", "vierzigfünf"], reponse: "fünfundvierzig" },
    { type: "paires", paires: [["wie alt", "quel âge"], ["ich bin … Jahre alt", "j'ai … ans"], ["einundzwanzig", "vingt et un"], ["fünfzig", "cinquante"], ["hundert", "cent"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "82", options: ["zweiundachtzig", "achtundzwanzig", "achtzigzwei"], reponse: "zweiundachtzig" },
    { type: "ordre", question: "Quel âge as-tu ?", mots: ["Wie", "alt", "bist", "du?"], reponses: ["Wie alt bist du?"] },
    { type: "trous", question: "Ich ___ dreißig Jahre alt.", indice: "ai", reponses: ["bin"] },
    { type: "dictee", audio: "Ich bin dreißig Jahre alt.", traduction: "J'ai trente ans.", reponses: ["Ich bin dreißig Jahre alt."] },
    { type: "traduction", sens: "fr-en", question: "Quel âge as-tu ?", reponses: ["Wie alt bist du?"] },
    { type: "ecoute", audio: "Sie ist einundzwanzig.", traduction: "Elle a vingt et un ans.", options: ["Sie ist einundzwanzig.", "Mein Vater ist fünfzig.", "Das kostet hundert Euro."], reponse: "Sie ist einundzwanzig." },
    { type: "traduction", sens: "fr-en", question: "J'ai vingt ans.", reponses: ["Ich bin zwanzig. / Ich bin zwanzig Jahre alt."] },
    { type: "ordre", question: "Aujourd'hui, c'est mon anniversaire.", mots: ["Heute", "ist", "mein", "Geburtstag."], reponses: ["Heute ist mein Geburtstag."] },
    { type: "dictee", audio: "Das kostet hundert Euro.", traduction: "Ça coûte cent euros.", reponses: ["Das kostet hundert Euro."] },
  ],
});
