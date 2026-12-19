Cours.lecon("allemand", {
  id: "a1-u01-l02",
  titre: "Wie geht's? Du et Sie",
  objectifs: ["Demander comment ça va et répondre", "Choisir entre « du » et « Sie »", "Renvoyer la question : und dir?"],
  vocabulaire: [
    { id: "de.wie-gehts", en: "wie geht's?", fr: "ça va ?", note: "Forme courte de « wie geht es? ». Avec tout le monde.", exemple: { en: "Hallo, Lukas, wie geht's?", fr: "Salut, Lukas, ça va ?" } },
    { id: "de.wie-geht-es-dir", en: "wie geht es dir?", fr: "comment vas-tu ?", note: "Avec « du » : amis, famille, collègues proches.", exemple: { en: "Hallo, Anna, wie geht es dir?", fr: "Salut, Anna, comment vas-tu ?" } },
    { id: "de.wie-geht-es-ihnen", en: "wie geht es Ihnen?", fr: "comment allez-vous ?", note: "Avec « Sie ». « Ihnen » prend une majuscule.", exemple: { en: "Guten Tag, Herr Schmidt, wie geht es Ihnen?", fr: "Bonjour, monsieur Schmidt, comment allez-vous ?" } },
    { id: "de.gut", en: "gut", fr: "bien", exemple: { en: "Mir geht es gut, danke.", fr: "Je vais bien, merci." } },
    { id: "de.sehr-gut", en: "sehr gut", fr: "très bien", exemple: { en: "Sehr gut, danke!", fr: "Très bien, merci !" } },
    { id: "de.es-geht", en: "es geht", fr: "ça peut aller", note: "Ni bien ni mal : « bof ».", exemple: { en: "Wie geht's? Es geht.", fr: "Ça va ? Ça peut aller." } },
    { id: "de.nicht-so-gut", en: "nicht so gut", fr: "pas très bien", exemple: { en: "Mir geht es nicht so gut.", fr: "Je ne vais pas très bien." } },
    { id: "de.schlecht", en: "schlecht", fr: "mal", note: "« sch » = « ch » français ; le « ch » final se souffle.", exemple: { en: "Mir geht es schlecht.", fr: "Je vais mal." } },
    { id: "de.danke", en: "danke", fr: "merci", note: "Le e final se prononce faiblement : « danke ».", exemple: { en: "Gut, danke.", fr: "Bien, merci." } },
    { id: "de.und-dir", en: "und dir?", fr: "et toi ?", exemple: { en: "Gut, danke. Und dir?", fr: "Bien, merci. Et toi ?" } },
    { id: "de.und-ihnen", en: "und Ihnen?", fr: "et vous ?", exemple: { en: "Sehr gut, danke. Und Ihnen?", fr: "Très bien, merci. Et vous ?" } },
    { id: "de.auch", en: "auch", fr: "aussi", note: "« au » se dit « aou ».", exemple: { en: "Mir geht es auch gut.", fr: "Moi aussi, je vais bien." } },
  ],
  grammaire: `## Demander comment ça va
- *Wie geht's?* — Ça va ? (avec tout le monde)
- *Wie geht es dir?* — Comment vas-tu ? (du)
- *Wie geht es Ihnen?* — Comment allez-vous ? (Sie)

Mot à mot : « comment ça va **à toi** / **à vous** ? ». Pour répondre : *Mir geht es gut* (« à moi, ça va bien »), ou simplement *gut*, *sehr gut*, *es geht*, *nicht so gut*, *schlecht*.

## Du ou Sie ?
**Sie** (vous de politesse) s'emploie **plus longtemps qu'en français** : au travail, avec les voisins, avec tout adulte inconnu. On attend souvent que l'autre propose le tutoiement.

| | Tutoiement | Vouvoiement |
|---|---|---|
| Comment vas-tu / allez-vous ? | *Wie geht es dir?* | *Wie geht es Ihnen?* |
| Et toi / et vous ? | *Und dir?* | *Und Ihnen?* |

**Sie** et **Ihnen** prennent toujours une **majuscule** quand ils veulent dire « vous ». Avec une minuscule, *sie* veut dire « elle » ou « ils ».

## Du plus mal au mieux
*schlecht* → *nicht so gut* → *es geht* → *gut* → *sehr gut*`,
  exercices: [
    { type: "paires", paires: [["gut", "bien"], ["schlecht", "mal"], ["auch", "aussi"], ["es geht", "ça peut aller"]] },
    { type: "qcm", question: "wie geht's?", audio: "wie geht's?", options: ["ça va ?", "comment tu t'appelles ?", "à demain"], reponse: "ça va ?" },
    { type: "qcm", consigne: "Vous saluez votre nouveau directeur. Que dites-vous ?", question: "Demander comment il va", options: ["Wie geht es Ihnen?", "Wie geht es dir?", "Und dir?"], reponse: "Wie geht es Ihnen?", explication: "Avec un supérieur, on vouvoie : « Sie » → « Ihnen »." },
    { type: "traduction", sens: "fr-en", question: "Bien, merci. Et toi ?", reponses: ["Gut, danke. Und dir?"] },
    { type: "traduction", sens: "en-fr", question: "Es geht, und dir?", reponses: ["Ça peut aller, et toi ? / Bof, et toi ? / Comme ci, comme ça, et toi ?"] },
    { type: "ecoute", audio: "Sehr gut, danke. Und Ihnen?", traduction: "Très bien, merci. Et vous ?", options: ["Sehr gut, danke. Und Ihnen?", "Sehr gut, danke. Und dir?", "Nicht so gut. Und Ihnen?"], reponse: "Sehr gut, danke. Und Ihnen?" },
    { type: "trous", question: "Hallo, Anna, wie geht es ___? (tutoiement)", indice: "à toi", reponses: ["dir"] },
    { type: "ordre", question: "Je vais bien, merci.", mots: ["Mir", "geht", "es", "gut,", "danke."], reponses: ["Mir geht es gut, danke."] },
    { type: "traduction", sens: "fr-en", question: "Salut, Lukas, ça va ?", reponses: ["Hallo, Lukas, wie geht's?"] },
    { type: "dictee", audio: "Mir geht es auch gut.", traduction: "Moi aussi, je vais bien.", reponses: ["Mir geht es auch gut."] },
    { type: "qcm", consigne: "Dans « Wie geht es Ihnen? », pourquoi « Ihnen » a-t-il une majuscule ?", question: "Ihnen", options: ["Il veut dire « vous » (politesse)", "Il commence une phrase", "C'est un nom"], reponse: "Il veut dire « vous » (politesse)" },
    { type: "trous", question: "Guten Tag, Frau Weber, wie geht es ___? (vouvoiement)", indice: "à vous", reponses: ["Ihnen"] },
    { type: "traduction", sens: "fr-en", question: "Je ne vais pas très bien.", reponses: ["Mir geht es nicht so gut."] },
    { type: "dictee", audio: "Gut, danke. Und dir?", traduction: "Bien, merci. Et toi ?", reponses: ["Gut, danke. Und dir?"] },
    { type: "traduction", sens: "en-fr", question: "Guten Tag, Herr Schmidt, wie geht es Ihnen?", reponses: ["Bonjour, monsieur Schmidt, comment allez-vous ?"] },
  ],
});
