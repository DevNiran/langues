Cours.lecon("anglais", {
  id: "c2-u03-l01",
  titre: "Prononciation fine",
  objectifs: ["Entendre les sons qui disparaissent", "Comprendre les sons qui se transforment", "Changer le sens par l'accent"],
  vocabulaire: [
    { id: "en.next-week", en: "next week", fr: "la semaine prochaine", note: "Le t disparaît : « neks week ».", exemple: { en: "I'll see you next week.", fr: "Je te verrai la semaine prochaine." } },
    { id: "en.handbag", en: "handbag", fr: "sac à main", note: "On entend « hambag ».", exemple: { en: "She lost her handbag yesterday.", fr: "Elle a perdu son sac à main hier." } },
    { id: "en.did-you-c2-u03-l01", en: "did you", fr: "(as-tu)", note: "On entend « didjou ».", exemple: { en: "Did you see that car?", fr: "Tu as vu cette voiture ?" } },
    { id: "en.ten-people", en: "ten people", fr: "dix personnes", note: "Le n devient « m » : « tem people ».", exemple: { en: "There were only ten people.", fr: "Il n'y avait que dix personnes." } },
    { id: "en.fifteen", en: "fifteen", fr: "quinze", note: "Accent mobile : fifTEEN, mais FIFteen years.", exemple: { en: "She's fifteen years old.", fr: "Elle a quinze ans." } },
    { id: "en.fine", en: "fine", fr: "bien / très bien (selon le ton)", note: "Avec une voix descendante, c'est un reproche.", exemple: { en: "Fine, do what you want.", fr: "Très bien, fais ce que tu veux." } },
    { id: "en.actually-c2-u03-l01", en: "actually", fr: "en fait", exemple: { en: "I didn't actually say that.", fr: "En fait, je n'ai pas dit ça." } },
    { id: "en.tone-of-voice", en: "tone of voice", fr: "ton de la voix", exemple: { en: "Watch your tone of voice.", fr: "Surveille ton ton." } },
  ],
  grammaire: `## Trois phénomènes naturels
| Nom | Ce qui se passe | Exemple |
|---|---|---|
| élision | un son tombe | *next week* → « neks week » |
| assimilation | un son imite son voisin | *ten people* → « tem people » |
| fusion | deux sons se mélangent | *did you* → « didjou » |

## L'accent se déplace
Isolé : *fifTEEN*, *JapanESE*. Devant un nom accentué : *FIFteen people*, *JApanese food*. L'anglais évite deux accents qui se cognent.

## Un mot accentué, un autre sens
*I didn't say she stole it.*
- ***I** didn't…* : c'est quelqu'un d'autre qui l'a dit.
- *…say **she** stole it* : c'est une autre personne.
- *…she **stole** it* : elle l'a peut-être emprunté.

## L'intonation de l'attitude
| Mélodie | Effet |
|---|---|
| descend | certitude, fin |
| monte | question, doute |
| descend puis remonte | réserve : *It's… nice.* (mais…) |

Un *thank you* plat peut sembler froid ; variez la mélodie.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« neks week » =", options: ["next week", "neck's weak", "an extra week"], reponse: "next week" },
    { type: "paires", paires: [["next week", "la semaine prochaine"], ["handbag", "sac à main"], ["did you", "(as-tu)"], ["ten people", "dix personnes"], ["fifteen", "quinze"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« tem people » : le n devient m, c'est", options: ["une assimilation", "une élision", "une faute"], reponse: "une assimilation" },
    { type: "ordre", question: "Je te verrai la semaine prochaine.", mots: ["I'll", "see", "you", "next", "week."], reponses: ["I'll see you next week."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I didn't say SHE stole it. » sous-entend", options: ["c'est quelqu'un d'autre", "elle l'a acheté", "je l'ai crié"], reponse: "c'est quelqu'un d'autre" },
    { type: "dictee", audio: "She lost her handbag yesterday.", traduction: "Elle a perdu son sac à main hier.", reponses: ["She lost her handbag yesterday."] },
    { type: "trous", question: "« didjou » = did ___", indice: "mot complet", reponses: ["you"] },
    { type: "ecoute", audio: "Did you see that car?", traduction: "Tu as vu cette voiture ?", options: ["Did you see that car?", "There were only ten people.", "She's fifteen years old."], reponse: "Did you see that car?" },
    { type: "trous", question: "JapanESE, but ___ food. (accent au début)", indice: "même mot", reponses: ["Japanese"] },
    { type: "ordre", question: "Surveille ton ton.", mots: ["Watch", "your", "tone", "of", "voice."], reponses: ["Watch your tone of voice."] },
    { type: "traduction", sens: "fr-en", question: "Je te verrai la semaine prochaine.", reponses: ["I'll see you next week. / I will see you next week."] },
    { type: "dictee", audio: "I didn't actually say that.", traduction: "En fait, je n'ai pas dit ça.", reponses: ["I didn't actually say that. / I did not actually say that."] },
  ],
});
