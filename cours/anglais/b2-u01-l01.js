Cours.lecon("anglais", {
  id: "b2-u01-l01",
  titre: "I had already left : le plus-que-parfait",
  objectifs: ["Remonter plus loin dans le passé", "Mettre deux actions dans l'ordre", "Utiliser had been + -ing"],
  vocabulaire: [
    { id: "en.had-left", en: "had left", fr: "était parti", exemple: { en: "The train had already left.", fr: "Le train était déjà parti." } },
    { id: "en.by-the-time", en: "by the time", fr: "le temps que / quand", exemple: { en: "By the time I arrived, they had eaten.", fr: "Quand je suis arrivé, ils avaient déjà mangé." } },
    { id: "en.realise", en: "realise", fr: "se rendre compte", exemple: { en: "I realised I had forgotten my keys.", fr: "Je me suis rendu compte que j'avais oublié mes clés." } },
    { id: "en.never-before", en: "never before", fr: "jamais auparavant", exemple: { en: "I had never seen snow before.", fr: "Je n'avais jamais vu la neige auparavant." } },
    { id: "en.once-b2-u01-l01", en: "once", fr: "une fois que", exemple: { en: "Once she had finished, she went out.", fr: "Une fois qu'elle eut fini, elle sortit." } },
    { id: "en.had-been-waiting", en: "had been waiting", fr: "attendait (depuis)", exemple: { en: "We had been waiting for hours.", fr: "Nous attendions depuis des heures." } },
    { id: "en.previously", en: "previously", fr: "auparavant", exemple: { en: "He had previously worked in Berlin.", fr: "Il avait auparavant travaillé à Berlin." } },
    { id: "en.turn-out", en: "turn out", fr: "s'avérer", exemple: { en: "It turned out he had lied.", fr: "Il s'est avéré qu'il avait menti." } },
  ],
  grammaire: `## Had + participe passé
Le « passé du passé » : *When I arrived, the film **had started**.*

## L'ordre compte
| Phrase | Ce qui s'est passé |
|---|---|
| *When I arrived, she **left**.* | j'arrive, puis elle part |
| *When I arrived, she **had left**.* | elle était déjà partie |

## Had been + -ing : la durée
*I was tired because I **had been working** all day.* — …parce que j'avais travaillé toute la journée.

## Pas besoin d'en abuser
Si *before* ou *after* rend l'ordre clair, le prétérit suffit : *She left before I arrived.*

## 'd = had ou would ?
- *He'd gone* → participe : *had*
- *He'd go* → base verbale : *would*`,
  exercices: [
    { type: "trous", question: "When I arrived, the film ___ already started.", indice: "auxiliaire", reponses: ["had"] },
    { type: "paires", paires: [["had left", "était parti"], ["by the time", "le temps que / quand"], ["realise", "se rendre compte"], ["never before", "jamais auparavant"], ["once", "une fois que"]] },
    { type: "trous", question: "I had never ___ (see) snow before.", indice: "voir", reponses: ["seen"] },
    { type: "ordre", question: "Le train était déjà parti.", mots: ["The", "train", "had", "already", "left."], reponses: ["The train had already left."] },
    { type: "trous", question: "We had been ___ (wait) for hours.", indice: "attendre", reponses: ["waiting"] },
    { type: "dictee", audio: "By the time I arrived, they had eaten.", traduction: "Quand je suis arrivé, ils avaient déjà mangé.", reponses: ["By the time I arrived, they had eaten."] },
    { type: "traduction", sens: "fr-en", question: "Le train était déjà parti.", reponses: ["The train had already left. / The train had already gone."] },
    { type: "ecoute", audio: "I realised I had forgotten my keys.", traduction: "Je me suis rendu compte que j'avais oublié mes clés.", options: ["I realised I had forgotten my keys.", "I had never seen snow before.", "Once she had finished, she went out."], reponse: "I realised I had forgotten my keys." },
    { type: "traduction", sens: "fr-en", question: "J'avais oublié mes clés.", reponses: ["I had forgotten my keys. / I'd forgotten my keys. / I had forgotten my key."] },
    { type: "ordre", question: "Il s'est avéré qu'il avait menti.", mots: ["It", "turned", "out", "he", "had", "lied."], reponses: ["It turned out he had lied."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« He'd go » : 'd =", options: ["would", "had", "did"], reponse: "would" },
    { type: "dictee", audio: "He had previously worked in Berlin.", traduction: "Il avait auparavant travaillé à Berlin.", reponses: ["He had previously worked in Berlin."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Elle est partie AVANT mon arrivée :", options: ["When I arrived, she had left.", "When I arrived, she left.", "When I had arrived, she leaves."], reponse: "When I arrived, she had left." },
  ],
});
