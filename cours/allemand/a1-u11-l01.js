Cours.lecon("allemand", {
  id: "a1-u11-l01",
  titre: "Ich spiele gern Fußball",
  objectifs: ["Dire ce qu'on aime faire", "Exprimer une préférence", "Choisir mögen ou gern"],
  vocabulaire: [
    { id: "de.gern", en: "gern", fr: "volontiers / aimer (+ verbe)", exemple: { en: "Ich spiele gern Fußball.", fr: "J'aime jouer au foot." } },
    { id: "de.lieber-a1-u11-l01", en: "lieber", fr: "plutôt / préférer", exemple: { en: "Ich trinke lieber Tee.", fr: "Je préfère boire du thé." } },
    { id: "de.am-liebsten", en: "am liebsten", fr: "le plus volontiers / préférer par-dessus tout", exemple: { en: "Am liebsten esse ich Pizza.", fr: "Ce que je préfère manger, c'est la pizza." } },
    { id: "de.mogen", en: "mögen", fr: "aimer (qqch, qqn)", exemple: { en: "Magst du Katzen?", fr: "Tu aimes les chats ?" } },
    { id: "de.das-hobby", en: "das Hobby", fr: "le loisir", exemple: { en: "Mein Hobby ist Kochen.", fr: "Mon loisir, c'est la cuisine." } },
    { id: "de.musik-horen", en: "Musik hören", fr: "écouter de la musique", exemple: { en: "Ich höre gern Musik.", fr: "J'aime écouter de la musique." } },
  ],
  grammaire: `## Aimer faire : verbe + gern
*Ich **koche gern**.* — J'aime cuisiner. (mot à mot : je cuisine volontiers)

| Degré | Exemple |
|---|---|
| ☺ | *Ich trinke **gern** Kaffee.* |
| ☺☺ | *Ich trinke **lieber** Tee.* |
| ☺☺☺ | *Ich trinke **am liebsten** Wasser.* |
| ☹ | *Ich trinke **nicht gern** Bier.* |

## Aimer quelque chose : mögen
*ich mag, du magst, er mag, wir mögen, ihr mögt, sie mögen* + **nom** : *Ich mag Hunde.*

## Aimer d'amour
*Ich **liebe** dich.* — *Ich **hab dich lieb**.* (tendresse) — *Das **gefällt** mir.* (ça me plaît)`,
  exercices: [
    { type: "trous", question: "Ich koche ___.", indice: "j'aime (volontiers)", reponses: ["gern / gerne"] },
    { type: "paires", paires: [["gern", "volontiers / aimer (+ verbe)"], ["lieber", "plutôt / préférer"], ["am liebsten", "le plus volontiers / préférer par-dessus tout"], ["mögen", "aimer (qqch, qqn)"], ["das Hobby", "le loisir"]] },
    { type: "trous", question: "Ich ___ Hunde. (mögen)", indice: "aime", reponses: ["mag"] },
    { type: "ordre", question: "J'aime jouer au foot.", mots: ["Ich", "spiele", "gern", "Fußball."], reponses: ["Ich spiele gern Fußball."] },
    { type: "traduction", sens: "fr-en", question: "J'aime lire.", reponses: ["Ich lese gern. / Ich lese gerne."] },
    { type: "dictee", audio: "Ich trinke lieber Tee.", traduction: "Je préfère boire du thé.", reponses: ["Ich trinke lieber Tee."] },
    { type: "traduction", sens: "fr-en", question: "Je préfère boire du thé.", reponses: ["Ich trinke lieber Tee."] },
    { type: "ecoute", audio: "Am liebsten esse ich Pizza.", traduction: "Ce que je préfère manger, c'est la pizza.", options: ["Am liebsten esse ich Pizza.", "Magst du Katzen?", "Mein Hobby ist Kochen."], reponse: "Am liebsten esse ich Pizza." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je n'aime pas danser. »", options: ["Ich tanze nicht gern.", "Ich mag nicht tanze.", "Ich tanze gern nicht."], reponse: "Ich tanze nicht gern." },
    { type: "ordre", question: "J'aime écouter de la musique.", mots: ["Ich", "höre", "gern", "Musik."], reponses: ["Ich höre gern Musik."] },
    { type: "dictee", audio: "Mein Hobby ist Kochen.", traduction: "Mon loisir, c'est la cuisine.", reponses: ["Mein Hobby ist Kochen."] },
  ],
});
