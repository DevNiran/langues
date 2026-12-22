Cours.lecon("allemand", {
  id: "b1-u08-l01",
  titre: "Um… zu",
  objectifs: ["Exprimer un but", "Employer zu + infinitif", "Dire sans et au lieu de"],
  vocabulaire: [
    { id: "de.um-zu", en: "um … zu", fr: "pour (+ verbe)", exemple: { en: "Ich lerne, um besser zu sprechen.", fr: "J'apprends pour mieux parler." } },
    { id: "de.ohne-zu", en: "ohne … zu", fr: "sans (+ verbe)", exemple: { en: "Er ging, ohne etwas zu sagen.", fr: "Il partit sans rien dire." } },
    { id: "de.statt-zu", en: "statt … zu", fr: "au lieu de", exemple: { en: "Er spielt, statt zu arbeiten.", fr: "Il joue au lieu de travailler." } },
    { id: "de.versuchen", en: "versuchen", fr: "essayer", exemple: { en: "Ich versuche, dich zu verstehen.", fr: "J'essaie de te comprendre." } },
    { id: "de.es-macht-spa", en: "es macht Spaß", fr: "c'est amusant / ça fait plaisir", exemple: { en: "Es macht Spaß, hier zu wohnen.", fr: "C'est agréable d'habiter ici." } },
    { id: "de.lust-haben", en: "Lust haben", fr: "avoir envie", exemple: { en: "Hast du Lust, ins Kino zu gehen?", fr: "As-tu envie d'aller au cinéma ?" } },
  ],
  grammaire: `## Zu juste avant l'infinitif, à la fin
*Ich versuche, früh **zu** kommen.*

Verbe séparable : *zu* se glisse **dedans** : *auf**zu**stehen, an**zu**rufen*

## Quand ?
- après *versuchen, vergessen, anfangen, hoffen…*
- après *es ist schön, es macht Spaß, ich habe Zeit / Lust*

## Jamais de zu
après les **modaux**, *gehen, sehen, hören, lassen* : *Ich **muss** arbeiten.* — *Ich gehe **schwimmen**.*

## Um zu ou damit ?
| Même sujet | Sujets différents |
|---|---|
| *Ich spare, **um** ein Auto **zu** kaufen.* | *Ich spare, **damit** du studieren kannst.* |`,
  exercices: [
    { type: "trous", question: "Ich lerne, ___ besser zu sprechen.", indice: "pour", reponses: ["um"] },
    { type: "paires", paires: [["um … zu", "pour (+ verbe)"], ["ohne … zu", "sans (+ verbe)"], ["statt … zu", "au lieu de"], ["versuchen", "essayer"], ["es macht Spaß", "c'est amusant / ça fait plaisir"]] },
    { type: "trous", question: "Ich versuche, früh auf___stehen.", indice: "se lever", reponses: ["zu"] },
    { type: "ordre", question: "J'apprends pour mieux parler.", mots: ["Ich", "lerne,", "um", "besser", "zu", "sprechen."], reponses: ["Ich lerne, um besser zu sprechen."] },
    { type: "traduction", sens: "fr-en", question: "J'ai envie d'aller au cinéma.", reponses: ["Ich habe Lust, ins Kino zu gehen."] },
    { type: "dictee", audio: "Er ging, ohne etwas zu sagen.", traduction: "Il partit sans rien dire.", reponses: ["Er ging, ohne etwas zu sagen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle phrase est correcte ?", options: ["Ich muss heute arbeiten.", "Ich muss heute zu arbeiten.", "Ich muss zu heute arbeiten."], reponse: "Ich muss heute arbeiten." },
    { type: "ecoute", audio: "Er spielt, statt zu arbeiten.", traduction: "Il joue au lieu de travailler.", options: ["Er spielt, statt zu arbeiten.", "Ich versuche, dich zu verstehen.", "Es macht Spaß, hier zu wohnen."], reponse: "Er spielt, statt zu arbeiten." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« sans rien dire »", options: ["ohne etwas zu sagen", "ohne zu etwas sagen", "ohne etwas sagen zu"], reponse: "ohne etwas zu sagen" },
    { type: "ordre", question: "As-tu envie d'aller au cinéma ?", mots: ["Hast", "du", "Lust,", "ins", "Kino", "zu", "gehen?"], reponses: ["Hast du Lust, ins Kino zu gehen?"] },
    { type: "dictee", audio: "Es macht Spaß, hier zu wohnen.", traduction: "C'est agréable d'habiter ici.", reponses: ["Es macht Spaß, hier zu wohnen."] },
  ],
});
