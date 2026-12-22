Cours.lecon("russe", {
  id: "b1-u03-l01",
  titre: "Если бы, чтобы",
  objectifs: ["Exprimer un souhait", "Imaginer une hypothèse", "Employer чтобы"],
  vocabulaire: [
    { id: "ru.ya-by-khotel", en: "я бы хотел", fr: "je voudrais (homme)", note: "Une femme : я бы хотела.", exemple: { en: "Я бы хотел отдохнуть.", fr: "J'aimerais me reposer." } },
    { id: "ru.yesli-by", en: "если бы", fr: "si (irréel)", exemple: { en: "Если бы я знал, я бы пришёл.", fr: "Si j'avais su, je serais venu." } },
    { id: "ru.chtoby", en: "чтобы", fr: "pour / pour que", exemple: { en: "Я звоню, чтобы спросить.", fr: "J'appelle pour demander." } },
    { id: "ru.khochu-chtoby", en: "хочу, чтобы", fr: "je veux que", exemple: { en: "Я хочу, чтобы ты пришёл.", fr: "Je veux que tu viennes." } },
    { id: "ru.na-tvoyom-meste", en: "на твоём месте", fr: "à ta place", exemple: { en: "На твоём месте я бы подождал.", fr: "À ta place, j'attendrais." } },
    { id: "ru.luchshe-by", en: "лучше бы", fr: "il vaudrait mieux", exemple: { en: "Лучше бы ты молчал.", fr: "Tu ferais mieux de te taire." } },
  ],
  grammaire: `## Un mot suffit : бы + passé
*Я **бы пошёл** в кино.* — J'irais au cinéma, **ou** je serais allé au cinéma. Le contexte décide !

## Réel ou irréel
| Réel | Irréel |
|---|---|
| *если* + futur | *если **бы*** + passé, passé + **бы** |
| *Если будет время, я приду.* | *Если **бы** было время, я **бы** пришёл.* |

## Чтобы
| Même sujet | Sujets différents |
|---|---|
| *чтобы* + **infinitif** | *чтобы* + **passé** |
| *Я учусь, чтобы **знать**.* | *Я хочу, чтобы ты **знал**.* |

Après *хотеть, просить* (demander), *важно* (important).

## Politesse
*Вы **не могли бы** мне помочь?* — Pourriez-vous m'aider ?`,
  exercices: [
    { type: "trous", question: "Я ___ хотел чай.", indice: "(conditionnel)", reponses: ["бы"] },
    { type: "paires", paires: [["я бы хотел", "je voudrais (homme)"], ["если бы", "si (irréel)"], ["чтобы", "pour / pour que"], ["хочу, чтобы", "je veux que"], ["на твоём месте", "à ta place"]] },
    { type: "trous", question: "Я хочу, ___ ты пришёл.", indice: "que", reponses: ["чтобы"] },
    { type: "ordre", question: "J'aimerais me reposer.", mots: ["Я", "бы", "хотел", "отдохнуть."], reponses: ["Я бы хотел отдохнуть."] },
    { type: "trous", question: "Я хочу, чтобы ты ___ (знать). (homme)", indice: "saches", reponses: ["знал"] },
    { type: "dictee", audio: "Если бы я знал, я бы пришёл.", traduction: "Si j'avais su, je serais venu.", reponses: ["Если бы я знал, я бы пришёл."] },
    { type: "traduction", sens: "fr-en", question: "Si j'avais su, je serais venu.", reponses: ["Если бы я знал, я бы пришёл. / Если бы я знала, я бы пришла."] },
    { type: "ecoute", audio: "Я звоню, чтобы спросить.", traduction: "J'appelle pour demander.", options: ["Я звоню, чтобы спросить.", "Я хочу, чтобы ты пришёл.", "На твоём месте я бы подождал."], reponse: "Я звоню, чтобы спросить." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Я бы пошёл »", options: ["j'irais / je serais allé", "je suis allé", "j'irai"], reponse: "j'irais / je serais allé" },
    { type: "ordre", question: "Tu ferais mieux de te taire.", mots: ["Лучше", "бы", "ты", "молчал."], reponses: ["Лучше бы ты молчал."] },
    { type: "dictee", audio: "На твоём месте я бы подождал.", traduction: "À ta place, j'attendrais.", reponses: ["На твоём месте я бы подождал."] },
  ],
});
