Cours.lecon("espagnol", {
  id: "a1-u01-l03",
  titre: "Les sons de l'espagnol",
  objectifs: ["Prononcer les voyelles pures, sans nasale", "Dire la jota, le r roulé et le ñ", "Placer l'accent tonique au bon endroit"],
  vocabulaire: [
    { id: "es.casa", en: "casa", fr: "maison", note: "Le a final se prononce clairement : « kassa ». En espagnol, aucune voyelle n'est muette.", exemple: { en: "Mi casa es grande.", fr: "Ma maison est grande." } },
    { id: "es.grande", en: "grande", fr: "grand", note: "Le e final se prononce : « grandé ». Et « gran » sans nasale : g-r-a-n.", exemple: { en: "Es una casa grande.", fr: "C'est une grande maison." } },
    { id: "es.uno", en: "uno", fr: "un", note: "Le u se dit toujours « ou » : « ouno ».", exemple: { en: "Tengo uno.", fr: "J'en ai un." } },
    { id: "es.jamon", en: "jamón", fr: "jambon", note: "La jota : un « r » raclé du fond de la gorge, comme le « ch » allemand de « Bach ». Accent sur « món ».", exemple: { en: "Me gusta el jamón.", fr: "J'aime le jambon." } },
    { id: "es.gente", en: "gente", fr: "les gens", note: "G devant e ou i = même son que la jota : « khente ».", exemple: { en: "Hay mucha gente.", fr: "Il y a beaucoup de monde." } },
    { id: "es.pero", en: "pero", fr: "mais", note: "Un seul r entre deux voyelles : la langue frappe une fois, comme un d rapide.", exemple: { en: "Pero no.", fr: "Mais non." } },
    { id: "es.perro", en: "perro", fr: "chien", note: "rr = r roulé, plusieurs battements de langue. « pero » (mais) et « perro » (chien) sont deux mots différents !", exemple: { en: "Tengo un perro.", fr: "J'ai un chien." } },
    { id: "es.espana", en: "España", fr: "Espagne", note: "ñ = « gn ». Le mot commence par « es » : jamais « Spagne ».", exemple: { en: "Vivo en España.", fr: "J'habite en Espagne." } },
    { id: "es.vino", en: "vino", fr: "vin", note: "b et v se prononcent pareil : « bino », lèvres presque fermées.", exemple: { en: "Un vino, por favor.", fr: "Un vin, s'il vous plaît." } },
    { id: "es.cerveza", en: "cerveza", fr: "bière", note: "En Espagne, ce, ci et z se disent comme le « th » anglais de « think ». En Amérique latine, comme un s.", exemple: { en: "Una cerveza, por favor.", fr: "Une bière, s'il vous plaît." } },
    { id: "es.calle", en: "calle", fr: "rue", note: "ll = « y » : « kayé ».", exemple: { en: "Es mi calle.", fr: "C'est ma rue." } },
    { id: "es.cafe", en: "café", fr: "café", note: "L'accent écrit montre la syllabe forte : ca-FÉ.", exemple: { en: "Un café, por favor.", fr: "Un café, s'il vous plaît." } },
  ],
  grammaire: `## Cinq voyelles, toujours pures
L'espagnol n'a que **cinq voyelles** : a, e, i, o, u. Elles se prononcent **toujours de la même façon**, sans jamais devenir muettes ni nasales.

| Lettre | Son | Exemple |
|---|---|---|
| a | « a » | *casa* |
| e | « é » (jamais muet) | *grande* |
| i | « i » | *vino* |
| o | « o » | *pero* |
| u | « ou » | *uno* |

Le piège du francophone : les **nasales**. Dans *gran*, *bien*, *son*, on dit la voyelle, **puis** un vrai **n**, comme en français dans « bonne ».

## Les consonnes qui changent
- **j**, et **g** devant e / i : son raclé de la gorge. *jamón*, *gente*.
- **r** simple entre voyelles : un seul battement (*pero*, mais). **rr**, ou **r** en début de mot : roulé (*perro*, chien).
- **ñ** : « gn ». *España*.
- **ll** et **y** : « y » de « yeux ». *calle*.
- **b = v** : même son. *vino* se dit « bino ».
- **h** : toujours muet.
- **z**, **ce**, **ci** : « th » anglais en Espagne, « s » en Amérique latine. *cerveza*.

## L'accent tonique
Chaque mot a une syllabe plus forte. La règle :
- Mot terminé par une **voyelle, n ou s** : accent sur l'**avant-dernière** syllabe. *CA-sa*, *GRAN-de*.
- Terminé par une **autre consonne** : sur la **dernière**. *es-pa-ÑOL*.
- Sinon, un **accent écrit** indique la syllabe forte : *ca-FÉ*, *ja-MÓN*.

L'accent écrit ne change pas le son de la voyelle (contrairement au français é / è) : il dit seulement **où appuyer**.`,
  exercices: [
    { type: "ecoute", audio: "perro", traduction: "chien", options: ["perro", "pero"], reponse: "perro", explication: "« perro » (chien) : r roulé. « pero » (mais) : un seul battement." },
    { type: "ecoute", audio: "pero", traduction: "mais", options: ["perro", "pero"], reponse: "pero" },
    { type: "qcm", consigne: "Comment se prononce le u de « uno » ?", question: "uno", audio: "uno", options: ["« ou »", "« u » comme en français", "il est muet"], reponse: "« ou »" },
    { type: "qcm", consigne: "Dans « hola », le h se prononce…", question: "hola", audio: "hola", options: ["jamais", "comme en anglais", "comme la jota"], reponse: "jamais" },
    { type: "paires", paires: [["casa", "maison"], ["perro", "chien"], ["calle", "rue"], ["gente", "les gens"]] },
    { type: "dictee", audio: "jamón", traduction: "jambon", reponses: ["jamón"], explication: "Le son raclé s'écrit j. L'accent sur ó montre la syllabe forte." },
    { type: "traduction", sens: "fr-en", question: "Un café, s'il vous plaît.", reponses: ["Un café, por favor."] },
    { type: "ecoute", audio: "Vivo en España.", traduction: "J'habite en Espagne.", options: ["Vivo en España.", "Bebo en España.", "Vino de España."], reponse: "Vivo en España." },
    { type: "trous", question: "Tengo un ___. (chien)", indice: "chien", reponses: ["perro"] },
    { type: "qcm", consigne: "Dans « vino », le v se prononce…", question: "vino", audio: "vino", options: ["comme un b", "comme le v français", "comme un f"], reponse: "comme un b" },
    { type: "dictee", audio: "Hay mucha gente.", traduction: "Il y a beaucoup de monde.", reponses: ["Hay mucha gente."] },
    { type: "qcm", consigne: "Où est la syllabe forte de « grande » ?", question: "grande", audio: "grande", options: ["GRAN-de", "gran-DE"], reponse: "GRAN-de", explication: "Le mot finit par une voyelle : accent sur l'avant-dernière syllabe." },
    { type: "traduction", sens: "fr-en", question: "Une bière, s'il vous plaît.", reponses: ["Una cerveza, por favor."] },
    { type: "dictee", audio: "Es mi calle.", traduction: "C'est ma rue.", reponses: ["Es mi calle."] },
    { type: "trous", question: "Es una casa ___. (grande)", indice: "grande", reponses: ["grande"] },
  ],
});
