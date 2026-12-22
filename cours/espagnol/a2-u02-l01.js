Cours.lecon("espagnol", {
  id: "a2-u02-l01",
  titre: "Comí, viví, hablé",
  objectifs: ["Raconter un fait terminé", "Conjuguer l'indefinido régulier", "Bien placer l'accent"],
  vocabulaire: [
    { id: "es.hable", en: "hablé", fr: "j'ai parlé / je parlai", exemple: { en: "Ayer hablé con Luis.", fr: "Hier, j'ai parlé avec Luis." } },
    { id: "es.comio", en: "comió", fr: "il a mangé / il mangea", exemple: { en: "Ana comió con nosotros.", fr: "Ana a mangé avec nous." } },
    { id: "es.ayer", en: "ayer", fr: "hier", exemple: { en: "Ayer llovió todo el día.", fr: "Hier, il a plu toute la journée." } },
    { id: "es.el-ano-pasado", en: "el año pasado", fr: "l'année dernière", exemple: { en: "El año pasado viví en Quito.", fr: "L'année dernière, j'ai vécu à Quito." } },
    { id: "es.hace-dos-dias", en: "hace dos días", fr: "il y a deux jours", exemple: { en: "Llegaron hace dos días.", fr: "Ils sont arrivés il y a deux jours." } },
    { id: "es.nacer", en: "nacer", fr: "naître", exemple: { en: "Nací en 1998.", fr: "Je suis né en 1998." } },
  ],
  grammaire: `## Les terminaisons
| | hablar | comer / vivir |
|---|---|---|
| yo | *habl**é*** | *com**í*** |
| tú | *habl**aste*** | *com**iste*** |
| él, ella | *habl**ó*** | *com**ió*** |
| nosotros | *habl**amos*** | *com**imos*** |
| vosotros | *habl**asteis*** | *com**isteis*** |
| ellos | *habl**aron*** | *com**ieron*** |

## L'accent change tout
*hablo* (je parle) / *habló* (il a parlé)

## Un temps de tous les jours
C'est notre passé simple par la forme, mais il est **très courant à l'oral** : *ayer, la semana pasada, en 2010*.`,
  exercices: [
    { type: "trous", question: "Ayer yo ___ (comer) pescado.", indice: "ai mangé", reponses: ["comí"] },
    { type: "paires", paires: [["hablé", "j'ai parlé / je parlai"], ["comió", "il a mangé / il mangea"], ["ayer", "hier"], ["el año pasado", "l'année dernière"], ["hace dos días", "il y a deux jours"]] },
    { type: "trous", question: "Ellos ___ (hablar) mucho.", indice: "ont parlé", reponses: ["hablaron"] },
    { type: "ordre", question: "Hier, j'ai parlé avec Luis.", mots: ["Ayer", "hablé", "con", "Luis."], reponses: ["Ayer hablé con Luis."] },
    { type: "traduction", sens: "fr-en", question: "Je suis né en France.", reponses: ["Nací en Francia."] },
    { type: "dictee", audio: "Ana comió con nosotros.", traduction: "Ana a mangé avec nous.", reponses: ["Ana comió con nosotros."] },
    { type: "traduction", sens: "fr-en", question: "Hier, j'ai travaillé.", reponses: ["Ayer trabajé."] },
    { type: "ecoute", audio: "Ayer llovió todo el día.", traduction: "Hier, il a plu toute la journée.", options: ["Ayer llovió todo el día.", "El año pasado viví en Quito.", "Llegaron hace dos días."], reponse: "Ayer llovió todo el día." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il a parlé. »", options: ["Habló.", "Hablo.", "Hable."], reponse: "Habló." },
    { type: "ordre", question: "Je suis né en 1998.", mots: ["Nací", "en", "1998."], reponses: ["Nací en 1998."] },
    { type: "dictee", audio: "Llegaron hace dos días.", traduction: "Ils sont arrivés il y a deux jours.", reponses: ["Llegaron hace dos días."] },
  ],
});
