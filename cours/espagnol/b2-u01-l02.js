Cours.lecon("espagnol", {
  id: "b2-u01-l02",
  titre: "Habría sido mejor : le conditionnel passé",
  objectifs: ["Former le conditionnel passé", "Exprimer un regret", "Faire un reproche"],
  vocabulaire: [
    { id: "es.habria", en: "habría", fr: "aurais / aurait", exemple: { en: "Habría sido mejor esperar.", fr: "Il aurait mieux valu attendre." } },
    { id: "es.arrepentirse-de", en: "arrepentirse de", fr: "regretter", exemple: { en: "Me arrepiento de lo que dije.", fr: "Je regrette ce que j'ai dit." } },
    { id: "es.me-habria-gustado", en: "me habría gustado", fr: "j'aurais aimé", exemple: { en: "Me habría gustado conocerla.", fr: "J'aurais aimé la connaître." } },
    { id: "es.deberias-haber", en: "deberías haber", fr: "tu aurais dû", exemple: { en: "Deberías haber llamado antes.", fr: "Tu aurais dû appeler avant." } },
    { id: "es.podrias-haber", en: "podrías haber", fr: "tu aurais pu", exemple: { en: "Podrías haberme avisado.", fr: "Tu aurais pu me prévenir." } },
    { id: "es.que-lastima", en: "qué lástima", fr: "quel dommage", exemple: { en: "¡Qué lástima que no vinieras!", fr: "Quel dommage que tu ne sois pas venu !" } },
  ],
  grammaire: `## Haber au conditionnel + participe
| | |
|---|---|
| *habría* | *hablado* |
| *habrías* | *comido* |
| *habría* | *ido* |
| *habríamos* | *dicho* |
| *habríais* | *hecho* |
| *habrían* | *visto* |

Toujours *haber*, jamais d'accord : *Ella **habría venido**.*

## Hubiera, un sosie
À l'oral comme à l'écrit, *hubiera* remplace souvent *habría* : *Yo no lo **hubiera** hecho.*

## Reprocher, regretter
| Français | Espagnol |
|---|---|
| tu aurais dû | ***Deberías haber** venido.* |
| tu aurais pu | ***Podrías haber** llamado.* |
| j'aurais aimé | ***Me habría gustado** ir.* |

Le français dit « tu aurais **dû venir** » ; l'espagnol « tu devrais **être venu** ».

## Supposer au passé
***Serían** las diez cuando llegó.* — Il devait être dix heures. (conditionnel **simple**)`,
  exercices: [
    { type: "traduction", sens: "fr-en", question: "Je ne l'aurais pas fait.", reponses: ["No lo habría hecho. / Yo no lo habría hecho. / No lo hubiera hecho."] },
    { type: "paires", paires: [["habría", "aurais / aurait"], ["arrepentirse de", "regretter"], ["me habría gustado", "j'aurais aimé"], ["deberías haber", "tu aurais dû"], ["podrías haber", "tu aurais pu"]] },
    { type: "trous", question: "Me ___ gustado conocerla.", indice: "aurait", reponses: ["habría / hubiera"] },
    { type: "ordre", question: "Il aurait mieux valu attendre.", mots: ["Habría", "sido", "mejor", "esperar."], reponses: ["Habría sido mejor esperar."] },
    { type: "trous", question: "___ haber llamado antes. (deber, tú)", indice: "aurais dû", reponses: ["Deberías"] },
    { type: "dictee", audio: "Me arrepiento de lo que dije.", traduction: "Je regrette ce que j'ai dit.", reponses: ["Me arrepiento de lo que dije."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Podrías haberme avisado. »", options: ["Tu aurais pu me prévenir.", "Tu pourras me prévenir.", "Tu m'as peut-être prévenu."], reponse: "Tu aurais pu me prévenir." },
    { type: "ecoute", audio: "Me habría gustado conocerla.", traduction: "J'aurais aimé la connaître.", options: ["Me habría gustado conocerla.", "Deberías haber llamado antes.", "Podrías haberme avisado."], reponse: "Me habría gustado conocerla." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'aurais aimé y aller. »", options: ["Me habría gustado ir.", "Habría gustado ir yo.", "Me gustaría ido."], reponse: "Me habría gustado ir." },
    { type: "ordre", question: "Quel dommage que tu ne sois pas venu !", mots: ["¡Qué", "lástima", "que", "no", "vinieras!"], reponses: ["¡Qué lástima que no vinieras!"] },
    { type: "dictee", audio: "Podrías haberme avisado.", traduction: "Tu aurais pu me prévenir.", reponses: ["Podrías haberme avisado."] },
  ],
});
