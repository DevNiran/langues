Cours.lecon("anglais", {
  id: "a1-u06-l02",
  titre: "Ma journée : la routine",
  objectifs: ["Raconter sa journée", "Mettre les actions dans l'ordre", "Donner l'heure de chaque action"],
  vocabulaire: [
    { id: "en.wake-up", en: "wake up", fr: "se réveiller", exemple: { en: "I wake up at seven.", fr: "Je me réveille à sept heures." } },
    { id: "en.get-up", en: "get up", fr: "se lever", exemple: { en: "She gets up very early.", fr: "Elle se lève très tôt." } },
    { id: "en.get-dressed", en: "get dressed", fr: "s'habiller", exemple: { en: "I get dressed after breakfast.", fr: "Je m'habille après le petit-déjeuner." } },
    { id: "en.leave-home", en: "leave home", fr: "partir de la maison", exemple: { en: "We leave home at half past eight.", fr: "Nous partons de la maison à huit heures et demie." } },
    { id: "en.go-home", en: "go home", fr: "rentrer à la maison", note: "Pas de « to » : go home.", exemple: { en: "He goes home at six.", fr: "Il rentre à la maison à six heures." } },
    { id: "en.cook", en: "cook", fr: "cuisiner", exemple: { en: "My father cooks dinner.", fr: "Mon père prépare le dîner." } },
    { id: "en.go-to-bed", en: "go to bed", fr: "aller se coucher", exemple: { en: "I go to bed at eleven.", fr: "Je vais me coucher à onze heures." } },
    { id: "en.then", en: "then", fr: "puis / ensuite", exemple: { en: "Then I have a shower.", fr: "Ensuite, je prends une douche." } },
  ],
  grammaire: `## Pas de verbe pronominal
Le français dit « **me** lever », « **me** laver ». L'anglais n'ajoute rien :
- *I get up.* — Je me lève.
- *She wakes up.* — Elle se réveille.

## Mettre dans l'ordre
| Mot | Sens |
|---|---|
| *first* | d'abord |
| *then* | ensuite |
| *after that* | après cela |
| *finally* | enfin |

## At, in, on
- *at seven* — à sept heures ; *at night* — la nuit
- *in the morning* — le matin
- *on Monday* — le lundi

## Go home, sans to
*I go to work*, *I go to bed*, mais *I go home*.`,
  exercices: [
    { type: "trous", question: "I get up ___ seven.", indice: "préposition", reponses: ["at"] },
    { type: "paires", paires: [["wake up", "se réveiller"], ["get up", "se lever"], ["get dressed", "s'habiller"], ["leave home", "partir de la maison"], ["go home", "rentrer à la maison"]] },
    { type: "trous", question: "She works ___ the morning.", indice: "préposition", reponses: ["in"] },
    { type: "ordre", question: "Je me réveille à sept heures.", mots: ["I", "wake", "up", "at", "seven."], reponses: ["I wake up at seven."] },
    { type: "traduction", sens: "fr-en", question: "Je me lève à sept heures.", reponses: ["I get up at seven. / I get up at seven o'clock. / I get up at 7."] },
    { type: "dictee", audio: "She gets up very early.", traduction: "Elle se lève très tôt.", reponses: ["She gets up very early."] },
    { type: "traduction", sens: "fr-en", question: "Il rentre à la maison à six heures.", reponses: ["He goes home at six. / He goes home at six o'clock. / He goes home at 6."] },
    { type: "ecoute", audio: "I get dressed after breakfast.", traduction: "Je m'habille après le petit-déjeuner.", options: ["I get dressed after breakfast.", "We leave home at half past eight.", "He goes home at six."], reponse: "I get dressed after breakfast." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je me réveille. »", options: ["I wake up.", "I wake me up.", "I am wake up."], reponse: "I wake up.", explication: "L'anglais n'ajoute pas « me »." },
    { type: "ordre", question: "Ensuite, je prends une douche.", mots: ["Then", "I", "have", "a", "shower."], reponses: ["Then I have a shower."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je rentre à la maison. »", options: ["I go home.", "I go to home.", "I go at home."], reponse: "I go home." },
    { type: "dictee", audio: "I go to bed at eleven.", traduction: "Je vais me coucher à onze heures.", reponses: ["I go to bed at eleven."] },
    { type: "traduction", sens: "en-fr", question: "I go to bed at eleven.", reponses: ["Je vais me coucher à onze heures. / Je vais au lit à onze heures. / Je me couche à onze heures."] },
  ],
});
