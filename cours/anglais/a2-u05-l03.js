Cours.lecon("anglais", {
  id: "a2-u05-l03",
  titre: "Mustn't ou don't have to ?",
  objectifs: ["Séparer interdiction et absence d'obligation", "Lire les panneaux", "Demander si c'est permis"],
  vocabulaire: [
    { id: "en.mustn-t", en: "mustn't", fr: "ne pas devoir (interdit)", note: "Le premier t est muet : « meussent ».", exemple: { en: "You mustn't touch that!", fr: "Il ne faut pas toucher ça !" } },
    { id: "en.don-t-have-to", en: "don't have to", fr: "ne pas être obligé de", exemple: { en: "You don't have to come.", fr: "Tu n'es pas obligé de venir." } },
    { id: "en.allowed", en: "allowed", fr: "autorisé", exemple: { en: "You're not allowed to park here.", fr: "Vous n'avez pas le droit de vous garer ici." } },
    { id: "en.forbidden", en: "forbidden", fr: "interdit", exemple: { en: "Photos are forbidden in the museum.", fr: "Les photos sont interdites dans le musée." } },
    { id: "en.touch", en: "touch", fr: "toucher", exemple: { en: "Please don't touch the paintings.", fr: "Merci de ne pas toucher les tableaux." } },
    { id: "en.smoke", en: "smoke", fr: "fumer", exemple: { en: "You can't smoke in here.", fr: "On ne peut pas fumer ici." } },
    { id: "en.needn-t", en: "needn't", fr: "ne pas avoir besoin de", note: "Britannique.", exemple: { en: "You needn't worry about it.", fr: "Tu n'as pas à t'en inquiéter." } },
    { id: "en.secret", en: "secret", fr: "secret", exemple: { en: "You mustn't tell anyone my secret.", fr: "Tu ne dois dire mon secret à personne." } },
  ],
  grammaire: `## Deux sens opposés
| Forme | Sens |
|---|---|
| *You **mustn't** come.* | C'est **interdit** : ne viens pas ! |
| *You **don't have to** come.* | C'est **libre** : viens si tu veux. |

## Pourquoi c'est un piège
*must* et *have to* sont proches à l'affirmatif… mais leurs négations n'ont rien à voir.

## Interdire autrement
- *You can't park here.* — le plus courant à l'oral
- *You're not allowed to park here.*
- *No smoking* — défense de fumer

## Demander
*Am I allowed to…?* ou plus simplement *Can I…?*`,
  exercices: [
    { type: "trous", question: "It's free. You ___ have to pay.", indice: "absence d'obligation", reponses: ["don't / do not"] },
    { type: "paires", paires: [["mustn't", "ne pas devoir (interdit)"], ["don't have to", "ne pas être obligé de"], ["allowed", "autorisé"], ["forbidden", "interdit"], ["touch", "toucher"]] },
    { type: "trous", question: "Shh! You ___ tell anyone. It's a secret.", indice: "interdiction", reponses: ["mustn't / must not / can't"] },
    { type: "ordre", question: "Il ne faut pas toucher ça !", mots: ["You", "mustn't", "touch", "that!"], reponses: ["You mustn't touch that!"] },
    { type: "traduction", sens: "fr-en", question: "Tu n'es pas obligé de venir.", reponses: ["You don't have to come. / You needn't come. / You don't need to come. / You do not have to come. / You need not come. / You do not need to come."] },
    { type: "dictee", audio: "You don't have to come.", traduction: "Tu n'es pas obligé de venir.", reponses: ["You don't have to come. / You do not have to come."] },
    { type: "traduction", sens: "fr-en", question: "On ne peut pas fumer ici.", reponses: ["You can't smoke here. / You can't smoke in here. / You're not allowed to smoke here. / You cannot smoke here. / You cannot smoke in here. / You are not allowed to smoke here."] },
    { type: "ecoute", audio: "You're not allowed to park here.", traduction: "Vous n'avez pas le droit de vous garer ici.", options: ["You're not allowed to park here.", "Photos are forbidden in the museum.", "Please don't touch the paintings."], reponse: "You're not allowed to park here." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Demain c'est dimanche :", options: ["I don't have to get up early.", "I mustn't get up early.", "I haven't to get up early."], reponse: "I don't have to get up early." },
    { type: "ordre", question: "Tu ne dois dire mon secret à personne.", mots: ["You", "mustn't", "tell", "anyone", "my", "secret."], reponses: ["You mustn't tell anyone my secret."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« You mustn't touch it » veut dire :", options: ["N'y touche pas !", "Tu peux y toucher.", "Tu n'es pas obligé d'y toucher."], reponse: "N'y touche pas !" },
    { type: "dictee", audio: "You needn't worry about it.", traduction: "Tu n'as pas à t'en inquiéter.", reponses: ["You needn't worry about it. / You need not worry about it."] },
  ],
});
