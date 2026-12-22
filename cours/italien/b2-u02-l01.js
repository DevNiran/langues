Cours.lecon("italien", {
  id: "b2-u02-l01",
  titre: "Les hypothèses",
  objectifs: ["Distinguer trois hypothèses", "Refaire le passé", "Varier les conjonctions"],
  vocabulaire: [
    { id: "it.se-avessi-saputo", en: "se avessi saputo", fr: "si j'avais su", exemple: { en: "Se avessi saputo, sarei venuto.", fr: "Si j'avais su, je serais venu." } },
    { id: "it.a-meno-che", en: "a meno che", fr: "à moins que", exemple: { en: "Vengo a meno che non piova.", fr: "Je viens à moins qu'il ne pleuve." } },
    { id: "it.purche", en: "purché", fr: "pourvu que", exemple: { en: "Va bene, purché tu sia puntuale.", fr: "D'accord, pourvu que tu sois ponctuel." } },
    { id: "it.nel-caso", en: "nel caso", fr: "au cas où", exemple: { en: "Nel caso piova, prendo l'ombrello.", fr: "Au cas où il pleuvrait, je prends le parapluie." } },
    { id: "it.altrimenti", en: "altrimenti", fr: "sinon", exemple: { en: "Sbrigati, altrimenti perdiamo il treno.", fr: "Dépêche-toi, sinon on rate le train." } },
    { id: "it.a-patto-che", en: "a patto che", fr: "à condition que", exemple: { en: "Te lo presto a patto che tu lo restituisca.", fr: "Je te le prête à condition que tu le rendes." } },
  ],
  grammaire: `## Les trois types
| Type | Se… | Résultat |
|---|---|---|
| réel | *Se **ho** tempo,* | ***vengo / verrò**.* |
| possible, irréel | *Se **avessi** tempo,* | ***verrei**.* |
| irréel du passé | *Se **avessi avuto** tempo,* | ***sarei venuto**.* |

## Mélange
*Se **avessi studiato**, ora **avrei** un lavoro.*

## À l'oral
On entend *Se **sapevo**, **venivo**.* (deux imparfaits) : familier, très courant.

## Jamais de conditionnel après se
« Se **avrei** tempo » est la faute la plus moquée d'Italie.`,
  exercices: [
    { type: "trous", question: "Se ___ saputo, sarei venuto. (io)", indice: "avais", reponses: ["avessi"] },
    { type: "paires", paires: [["se avessi saputo", "si j'avais su"], ["a meno che", "à moins que"], ["purché", "pourvu que"], ["nel caso", "au cas où"], ["altrimenti", "sinon"]] },
    { type: "trous", question: "Vengo a ___ che non piova.", indice: "à moins", reponses: ["meno"] },
    { type: "ordre", question: "Si j'avais su, je serais venu.", mots: ["Se", "avessi", "saputo,", "sarei", "venuto."], reponses: ["Se avessi saputo, sarei venuto."] },
    { type: "traduction", sens: "fr-en", question: "Si j'ai le temps, je viendrai.", reponses: ["Se ho tempo, verrò. / Se ho tempo, vengo. / Se avrò tempo, verrò."] },
    { type: "dictee", audio: "Vengo a meno che non piova.", traduction: "Je viens à moins qu'il ne pleuve.", reponses: ["Vengo a meno che non piova."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "La faute célèbre :", options: ["Se avrei tempo", "Se avessi tempo", "Se ho tempo"], reponse: "Se avrei tempo" },
    { type: "ecoute", audio: "Va bene, purché tu sia puntuale.", traduction: "D'accord, pourvu que tu sois ponctuel.", options: ["Va bene, purché tu sia puntuale.", "Nel caso piova, prendo l'ombrello.", "Sbrigati, altrimenti perdiamo il treno."], reponse: "Va bene, purché tu sia puntuale." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Se sapevo, venivo. »", options: ["familier : si j'avais su, je serais venu", "je savais venir", "si je sais, je viens"], reponse: "familier : si j'avais su, je serais venu" },
    { type: "ordre", question: "Je te le prête à condition que tu le rendes.", mots: ["Te", "lo", "presto", "a", "patto", "che", "tu", "lo", "restituisca."], reponses: ["Te lo presto a patto che tu lo restituisca."] },
    { type: "dictee", audio: "Sbrigati, altrimenti perdiamo il treno.", traduction: "Dépêche-toi, sinon on rate le train.", reponses: ["Sbrigati, altrimenti perdiamo il treno."] },
  ],
});
