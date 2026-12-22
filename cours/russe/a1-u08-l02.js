Cours.lecon("russe", {
  id: "a1-u08-l02",
  titre: "Parler de quelque chose : о + prépositionnel",
  objectifs: ["Parler d'un sujet", "Employer о et об", "Connaître les pronoms au prépositionnel"],
  vocabulaire: [
    { id: "ru.o", en: "о", fr: "de / au sujet de", exemple: { en: "Мы говорим о фильме.", fr: "Nous parlons du film." } },
    { id: "ru.obo-mne", en: "обо мне", fr: "de moi", exemple: { en: "Не думай обо мне.", fr: "Ne pense pas à moi." } },
    { id: "ru.o-tebe", en: "о тебе", fr: "de toi", exemple: { en: "Я часто думаю о тебе.", fr: "Je pense souvent à toi." } },
    { id: "ru.pogoda", en: "погода", fr: "temps (météo)", exemple: { en: "Они говорят о погоде.", fr: "Ils parlent du temps." } },
    { id: "ru.mechtat", en: "мечтать", fr: "rêver", exemple: { en: "Она мечтает о море.", fr: "Elle rêve de la mer." } },
    { id: "ru.rasskaz", en: "рассказ", fr: "récit / nouvelle", exemple: { en: "Это рассказ о войне.", fr: "C'est un récit sur la guerre." } },
  ],
  grammaire: `## О + prépositionnel
*говорить о…* (parler de), *думать о…* (penser à), *мечтать о…* (rêver de), *книга о…* (un livre sur)

Devant а, э, и, о, у : ***об*** — *об Анне, об этом*

## Les pronoms
| | |
|---|---|
| *обо мне* | de moi |
| *о тебе* | de toi |
| *о нём / о ней* | de lui / d'elle |
| *о нас* | de nous |
| *о вас* | de vous |
| *о них* | d'eux |

## О чём, о ком ?
- *О **чём** ты думаешь?* — À quoi penses-tu ?
- *О **ком** ты думаешь?* — À qui penses-tu ?

## L'adjectif au prépositionnel
*в нов**ом** доме, в нов**ой** школе*`,
  exercices: [
    { type: "trous", question: "Мы говорим о ___ (фильм).", indice: "film", reponses: ["фильме"] },
    { type: "paires", paires: [["о", "de / au sujet de"], ["обо мне", "de moi"], ["о тебе", "de toi"], ["погода", "temps (météo)"], ["мечтать", "rêver"]] },
    { type: "trous", question: "Я думаю о ___.", indice: "toi", reponses: ["тебе"] },
    { type: "ordre", question: "Nous parlons du film.", mots: ["Мы", "говорим", "о", "фильме."], reponses: ["Мы говорим о фильме."] },
    { type: "trous", question: "Книга ___ Анне", indice: "sur (devant а)", reponses: ["об"] },
    { type: "dictee", audio: "Не думай обо мне.", traduction: "Ne pense pas à moi.", reponses: ["Не думай обо мне."] },
    { type: "traduction", sens: "fr-en", question: "À quoi penses-tu ?", reponses: ["О чём ты думаешь?"] },
    { type: "ecoute", audio: "Я часто думаю о тебе.", traduction: "Je pense souvent à toi.", options: ["Я часто думаю о тебе.", "Они говорят о погоде.", "Она мечтает о море."], reponse: "Я часто думаю о тебе." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Nous parlons de lui. »", options: ["Мы говорим о нём.", "Мы говорим о он.", "Мы говорим о ней."], reponse: "Мы говорим о нём." },
    { type: "ordre", question: "C'est un récit sur la guerre.", mots: ["Это", "рассказ", "о", "войне."], reponses: ["Это рассказ о войне."] },
    { type: "dictee", audio: "Она мечтает о море.", traduction: "Elle rêve de la mer.", reponses: ["Она мечтает о море."] },
  ],
});
