Cours.lecon("allemand", {
  id: "b1-u07-l02",
  titre: "Er war gegangen : le plus-que-parfait",
  objectifs: ["Former le plus-que-parfait", "Situer une action avant une autre", "Choisir hatte ou war"],
  vocabulaire: [
    { id: "de.hatte-vergessen", en: "hatte vergessen", fr: "avait oublié", exemple: { en: "Ich hatte meinen Schlüssel vergessen.", fr: "J'avais oublié ma clé." } },
    { id: "de.war-gegangen", en: "war gegangen", fr: "était parti", exemple: { en: "Als ich kam, war er schon gegangen.", fr: "Quand je suis arrivé, il était déjà parti." } },
    { id: "de.abfahren", en: "abfahren", fr: "partir (train, bus)", exemple: { en: "Der Zug war schon abgefahren.", fr: "Le train était déjà parti." } },
    { id: "de.vorher", en: "vorher", fr: "avant, auparavant", exemple: { en: "Ich hatte ihn nie vorher gesehen.", fr: "Je ne l'avais jamais vu auparavant." } },
    { id: "de.zuerst", en: "zuerst", fr: "d'abord", exemple: { en: "Zuerst hatte er nichts gesagt.", fr: "D'abord, il n'avait rien dit." } },
    { id: "de.bereits", en: "bereits", fr: "déjà", exemple: { en: "Sie hatten bereits gegessen.", fr: "Ils avaient déjà mangé." } },
  ],
  grammaire: `## Hatte ou war + participe
| Parfait | Plus-que-parfait |
|---|---|
| *ich **habe** gegessen* | *ich **hatte** gegessen* |
| *ich **bin** gegangen* | *ich **war** gegangen* |

L'auxiliaire est le même qu'au parfait ; seul son temps change.

## Le passé du passé
| Avant | Ensuite |
|---|---|
| *Der Zug **war abgefahren**.* | *Ich **kam** an.* |

*Als ich **ankam**, **war** der Zug schon **abgefahren**.*

## Avec nachdem
*Nachdem sie **gegessen hatten**, **gingen** sie spazieren.*

## Dans la subordonnée, l'auxiliaire à la fin
*…, weil ich den Schlüssel vergessen **hatte**.*`,
  exercices: [
    { type: "trous", question: "Ich ___ meinen Schlüssel vergessen.", indice: "avais", reponses: ["hatte"] },
    { type: "paires", paires: [["hatte vergessen", "avait oublié"], ["war gegangen", "était parti"], ["abfahren", "partir (train, bus)"], ["vorher", "avant, auparavant"], ["zuerst", "d'abord"]] },
    { type: "trous", question: "Er ___ schon gegangen.", indice: "était", reponses: ["war"] },
    { type: "ordre", question: "J'avais oublié ma clé.", mots: ["Ich", "hatte", "meinen", "Schlüssel", "vergessen."], reponses: ["Ich hatte meinen Schlüssel vergessen."] },
    { type: "traduction", sens: "fr-en", question: "Le train était déjà parti. (abfahren)", reponses: ["Der Zug war schon abgefahren. / Der Zug war bereits abgefahren."] },
    { type: "dictee", audio: "Als ich kam, war er schon gegangen.", traduction: "Quand je suis arrivé, il était déjà parti.", reponses: ["Als ich kam, war er schon gegangen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Nachdem sie gegessen ___, gingen sie. »", options: ["hatten", "haben", "waren"], reponse: "hatten" },
    { type: "ecoute", audio: "Der Zug war schon abgefahren.", traduction: "Le train était déjà parti.", options: ["Der Zug war schon abgefahren.", "Ich hatte ihn nie vorher gesehen.", "Zuerst hatte er nichts gesagt."], reponse: "Der Zug war schon abgefahren." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« …, weil ich ihn vergessen »", options: ["hatte", "habe gehabt", "war"], reponse: "hatte" },
    { type: "ordre", question: "Ils avaient déjà mangé.", mots: ["Sie", "hatten", "bereits", "gegessen."], reponses: ["Sie hatten bereits gegessen."] },
    { type: "dictee", audio: "Zuerst hatte er nichts gesagt.", traduction: "D'abord, il n'avait rien dit.", reponses: ["Zuerst hatte er nichts gesagt."] },
  ],
});
