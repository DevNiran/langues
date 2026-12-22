Cours.lecon("anglais", {
  id: "a2-u04-l02",
  titre: "Been ou gone ?",
  objectifs: ["Distinguer been et gone", "Dire où l'on est déjà allé", "Dire que quelqu'un est parti"],
  vocabulaire: [
    { id: "en.have-been-to", en: "have been to", fr: "être allé à (et revenu)", exemple: { en: "I've been to Japan twice.", fr: "Je suis allé deux fois au Japon." } },
    { id: "en.have-gone-to", en: "have gone to", fr: "être parti à (et y être)", exemple: { en: "She's gone to the bank.", fr: "Elle est partie à la banque." } },
    { id: "en.abroad", en: "abroad", fr: "à l'étranger", note: "Pas de « to » : go abroad.", exemple: { en: "Have you ever been abroad?", fr: "Es-tu déjà allé à l'étranger ?" } },
    { id: "en.trip", en: "trip", fr: "voyage (court)", exemple: { en: "It was a short trip.", fr: "C'était un court voyage." } },
    { id: "en.country", en: "country", fr: "pays / campagne", exemple: { en: "I've been to ten countries.", fr: "Je suis allé dans dix pays." } },
    { id: "en.come-back", en: "come back", fr: "revenir", exemple: { en: "He hasn't come back yet.", fr: "Il n'est pas encore revenu." } },
    { id: "en.everyone", en: "everyone", fr: "tout le monde", note: "Suivi du singulier : everyone has.", exemple: { en: "Everyone has gone home.", fr: "Tout le monde est rentré." } },
    { id: "en.museum", en: "museum", fr: "musée", exemple: { en: "We've been to this museum.", fr: "Nous sommes déjà allés dans ce musée." } },
  ],
  grammaire: `## Allé et revenu, ou parti ?
| Phrase | Où est-il ? |
|---|---|
| *He's **been** to London.* | il y est allé, il est revenu |
| *He's **gone** to London.* | il y est encore |

## Conséquence logique
Pour parler de soi, c'est presque toujours *been* : *I've been to Rome.*

## La préposition
*been **to** Paris*, *gone **to** work*, mais sans *to* : *gone **home***, *been **abroad***, *been **there***.

## 's = is ou has ?
- *She's gone.* = *She **has** gone.*
- *She's tired.* = *She **is** tired.*

S'il y a un participe comme *been* ou *gone*, c'est le plus souvent *has*.`,
  exercices: [
    { type: "trous", question: "I've ___ to Japan twice.", indice: "allé et revenu", reponses: ["been"] },
    { type: "paires", paires: [["have been to", "être allé à (et revenu)"], ["have gone to", "être parti à (et y être)"], ["abroad", "à l'étranger"], ["trip", "voyage (court)"], ["country", "pays / campagne"]] },
    { type: "trous", question: "Where's Tom? He's ___ to the bank.", indice: "parti", reponses: ["gone"] },
    { type: "ordre", question: "Je suis allé deux fois au Japon.", mots: ["I've", "been", "to", "Japan", "twice."], reponses: ["I've been to Japan twice."] },
    { type: "trous", question: "Have you ever been ___ Italy?", indice: "préposition", reponses: ["to"] },
    { type: "dictee", audio: "She's gone to the bank.", traduction: "Elle est partie à la banque.", reponses: ["She's gone to the bank. / She has gone to the bank."] },
    { type: "traduction", sens: "fr-en", question: "Je suis allé à Londres trois fois.", reponses: ["I've been to London three times. / I have been to London three times."] },
    { type: "ecoute", audio: "Have you ever been abroad?", traduction: "Es-tu déjà allé à l'étranger ?", options: ["Have you ever been abroad?", "It was a short trip.", "I've been to ten countries."], reponse: "Have you ever been abroad?" },
    { type: "traduction", sens: "fr-en", question: "Tout le monde est rentré à la maison.", reponses: ["Everyone has gone home. / Everybody has gone home."] },
    { type: "ordre", question: "Nous sommes déjà allés dans ce musée.", mots: ["We've", "been", "to", "this", "museum."], reponses: ["We've been to this museum."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Anna n'est pas là, elle est partie au travail. »", options: ["She's gone to work.", "She's been to work.", "She's go to work."], reponse: "She's gone to work." },
    { type: "dictee", audio: "Everyone has gone home.", traduction: "Tout le monde est rentré.", reponses: ["Everyone has gone home."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Es-tu déjà allé à l'étranger ? »", options: ["Have you ever been abroad?", "Have you ever been to abroad?", "Did you ever gone abroad?"], reponse: "Have you ever been abroad?" },
  ],
});
