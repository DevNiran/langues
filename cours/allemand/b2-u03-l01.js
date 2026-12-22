Cours.lecon("allemand", {
  id: "b2-u03-l01",
  titre: "Hätte gemacht",
  objectifs: ["Refaire le passé", "Exprimer un regret", "Construire l'hypothèse irréelle"],
  vocabulaire: [
    { id: "de.hatte-gemacht", en: "hätte gemacht", fr: "aurais fait", exemple: { en: "Ich hätte das anders gemacht.", fr: "J'aurais fait ça autrement." } },
    { id: "de.ware-gekommen", en: "wäre gekommen", fr: "serais venu", exemple: { en: "Ich wäre gern gekommen.", fr: "Je serais volontiers venu." } },
    { id: "de.hatte-ich-gewusst", en: "hätte ich gewusst", fr: "si j'avais su", exemple: { en: "Hätte ich das gewusst!", fr: "Si j'avais su ça !" } },
    { id: "de.hatte-sollen", en: "hätte sollen", fr: "aurais dû", exemple: { en: "Du hättest anrufen sollen.", fr: "Tu aurais dû appeler." } },
    { id: "de.beinahe", en: "beinahe", fr: "presque / failli", exemple: { en: "Ich wäre beinahe gefallen.", fr: "J'ai failli tomber." } },
    { id: "de.als-ob", en: "als ob", fr: "comme si", exemple: { en: "Er tut, als ob er schliefe.", fr: "Il fait comme s'il dormait." } },
  ],
  grammaire: `## Hätte ou wäre + participe
Même auxiliaire qu'au parfait : *ich **hätte** gegessen, ich **wäre** gegangen*

## L'irréel du passé
*Wenn ich Zeit **gehabt hätte**, **wäre** ich **gekommen**.* — les deux côtés au Konjunktiv II passé.

Sans *wenn*, verbe en tête : ***Hätte** ich Zeit gehabt, …*

## J'aurais dû : deux infinitifs
| Français | Allemand |
|---|---|
| tu aurais dû appeler | *du **hättest** anrufen **sollen*** |
| j'aurais pu venir | *ich **hätte** kommen **können*** |

## J'ai failli
*Ich **wäre fast / beinahe** gefallen.*

## Als ob + Konjunktiv II
*Er tut, **als ob** er mich nicht **kennen würde**.*`,
  exercices: [
    { type: "trous", question: "Ich ___ das anders gemacht.", indice: "aurais", reponses: ["hätte"] },
    { type: "paires", paires: [["hätte gemacht", "aurais fait"], ["wäre gekommen", "serais venu"], ["hätte ich gewusst", "si j'avais su"], ["hätte sollen", "aurais dû"], ["beinahe", "presque / failli"]] },
    { type: "trous", question: "Ich ___ gern gekommen.", indice: "serais", reponses: ["wäre"] },
    { type: "ordre", question: "J'aurais fait ça autrement.", mots: ["Ich", "hätte", "das", "anders", "gemacht."], reponses: ["Ich hätte das anders gemacht."] },
    { type: "trous", question: "Du hättest anrufen ___.", indice: "dû", reponses: ["sollen"] },
    { type: "dictee", audio: "Ich wäre gern gekommen.", traduction: "Je serais volontiers venu.", reponses: ["Ich wäre gern gekommen."] },
    { type: "traduction", sens: "fr-en", question: "Si j'avais eu le temps, je serais venu.", reponses: ["Wenn ich Zeit gehabt hätte, wäre ich gekommen. / Hätte ich Zeit gehabt, wäre ich gekommen."] },
    { type: "ecoute", audio: "Hätte ich das gewusst!", traduction: "Si j'avais su ça !", options: ["Hätte ich das gewusst!", "Du hättest anrufen sollen.", "Ich wäre beinahe gefallen."], reponse: "Hätte ich das gewusst!" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai failli tomber. »", options: ["Ich wäre fast gefallen.", "Ich habe fast gefallen.", "Ich hatte fast gefallen."], reponse: "Ich wäre fast gefallen." },
    { type: "ordre", question: "Il fait comme s'il dormait.", mots: ["Er", "tut,", "als", "ob", "er", "schliefe."], reponses: ["Er tut, als ob er schliefe."] },
    { type: "dictee", audio: "Ich wäre beinahe gefallen.", traduction: "J'ai failli tomber.", reponses: ["Ich wäre beinahe gefallen."] },
  ],
});
