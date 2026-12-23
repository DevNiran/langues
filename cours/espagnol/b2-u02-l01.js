Cours.lecon("espagnol", {
  id: "b2-u02-l01",
  titre: "Les hypothèses",
  objectifs: ["Distinguer trois types d'hypothèse", "Refaire le passé", "Remplacer si par d'autres mots"],
  vocabulaire: [
    { id: "es.si-hubiera-sabido", en: "si hubiera sabido", fr: "si j'avais su", exemple: { en: "Si lo hubiera sabido, habría venido.", fr: "Si je l'avais su, je serais venu." } },
    { id: "es.en-caso-de-que", en: "en caso de que", fr: "au cas où", exemple: { en: "En caso de que llueva, iremos en coche.", fr: "Au cas où il pleuvrait, nous irons en voiture." } },
    { id: "es.con-tal-de-que", en: "con tal de que", fr: "pourvu que", exemple: { en: "Te ayudo con tal de que trabajes.", fr: "Je t'aide pourvu que tu travailles." } },
    { id: "es.a-no-ser-que", en: "a no ser que", fr: "à moins que", exemple: { en: "Iré a no ser que llueva.", fr: "J'irai à moins qu'il ne pleuve." } },
    { id: "es.siempre-que", en: "siempre que", fr: "à condition que / chaque fois que", exemple: { en: "Puedes salir siempre que avises.", fr: "Tu peux sortir à condition de prévenir." } },
    { id: "es.de-haberlo-sabido", en: "de haberlo sabido", fr: "si je l'avais su", exemple: { en: "De haberlo sabido, no habría ido.", fr: "Si je l'avais su, je n'y serais pas allé." } },
  ],
  grammaire: `## Les trois niveaux
| Type | Si… | Résultat |
|---|---|---|
| possible | *Si **tengo** tiempo,* | ***iré**.* |
| irréel présent | *Si **tuviera** tiempo,* | ***iría**.* |
| irréel passé | *Si **hubiera tenido** tiempo,* | ***habría ido**.* |

## Mélange
*Si **hubiera estudiado**, ahora **tendría** trabajo.* — cause passée, résultat présent.

## Les autres conditions prennent le subjonctif
*en caso de que, con tal de que, a menos que, a no ser que, siempre que* + **subjonctif**

## Jamais
Après *si*, ni futur, ni conditionnel, ni subjonctif **présent** : « si venga » est faux.`,
  exercices: [
    { type: "trous", question: "Si lo ___ sabido, habría venido.", indice: "avais", reponses: ["hubiera / hubiese"] },
    { type: "paires", paires: [["si hubiera sabido", "si j'avais su"], ["en caso de que", "au cas où"], ["con tal de que", "pourvu que"], ["a no ser que", "à moins que"], ["siempre que", "à condition que / chaque fois que"]] },
    { type: "trous", question: "Iré a no ser que ___ (llover).", indice: "pleuve", reponses: ["llueva"] },
    { type: "ordre", question: "Si je l'avais su, je serais venu.", mots: ["Si", "lo", "hubiera", "sabido,", "habría", "venido."], reponses: ["Si lo hubiera sabido, habría venido."] },
    { type: "traduction", sens: "fr-en", question: "Si j'avais étudié, j'aurais du travail.", reponses: ["Si hubiera estudiado, tendría trabajo. / Si hubiese estudiado, tendría trabajo."] },
    { type: "dictee", audio: "En caso de que llueva, iremos en coche.", traduction: "Au cas où il pleuvrait, nous irons en voiture.", reponses: ["En caso de que llueva, iremos en coche."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle phrase est correcte ?", options: ["Si viene, se lo digo.", "Si venga, se lo digo.", "Si vendrá, se lo digo."], reponse: "Si viene, se lo digo." },
    { type: "ecoute", audio: "Te ayudo con tal de que trabajes.", traduction: "Je t'aide pourvu que tu travailles.", options: ["Te ayudo con tal de que trabajes.", "Iré a no ser que llueva.", "Puedes salir siempre que avises."], reponse: "Te ayudo con tal de que trabajes." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« de haberlo sabido » =", options: ["si je l'avais su", "pour le savoir", "sans le savoir"], reponse: "si je l'avais su" },
    { type: "ordre", question: "Si je l'avais su, je n'y serais pas allé.", mots: ["De", "haberlo", "sabido,", "no", "habría", "ido."], reponses: ["De haberlo sabido, no habría ido."] },
    { type: "dictee", audio: "Puedes salir siempre que avises.", traduction: "Tu peux sortir à condition de prévenir.", reponses: ["Puedes salir siempre que avises."] },
  ],
});
