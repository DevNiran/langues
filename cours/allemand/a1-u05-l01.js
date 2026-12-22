Cours.lecon("allemand", {
  id: "a1-u05-l01",
  titre: "Meine Familie",
  objectifs: ["Nommer sa famille", "Parler de ses proches", "Utiliser les diminutifs affectueux"],
  vocabulaire: [
    { id: "de.die-mutter", en: "die Mutter", fr: "la mère", exemple: { en: "Meine Mutter heißt Petra.", fr: "Ma mère s'appelle Petra." } },
    { id: "de.der-vater", en: "der Vater", fr: "le père", exemple: { en: "Mein Vater arbeitet viel.", fr: "Mon père travaille beaucoup." } },
    { id: "de.die-eltern", en: "die Eltern", fr: "les parents", exemple: { en: "Meine Eltern wohnen in Köln.", fr: "Mes parents habitent à Cologne." } },
    { id: "de.der-bruder", en: "der Bruder", fr: "le frère", exemple: { en: "Mein Bruder ist zwölf.", fr: "Mon frère a douze ans." } },
    { id: "de.die-tochter", en: "die Tochter", fr: "la fille (enfant)", exemple: { en: "Unsere Tochter studiert in Wien.", fr: "Notre fille étudie à Vienne." } },
    { id: "de.die-gro-eltern", en: "die Großeltern", fr: "les grands-parents", exemple: { en: "Die Großeltern kommen am Sonntag.", fr: "Les grands-parents viennent dimanche." } },
  ],
  grammaire: `## La famille
| Masculin | Féminin | Ensemble |
|---|---|---|
| *der Vater* | *die Mutter* | *die Eltern* |
| *der Bruder* | *die Schwester* | *die Geschwister* |
| *der Sohn* | *die Tochter* | *die Kinder* |
| *der Opa* | *die Oma* | *die Großeltern* |
| *der Onkel* | *die Tante* | |
| *der Cousin* | *die Cousine* | |

## Un mot précieux
*Geschwister* = frères **et** sœurs : *Hast du Geschwister?*

## Mann et Frau
*mein Mann* = mon mari ; *meine Frau* = ma femme. *mein Freund* peut vouloir dire « mon ami » ou « mon copain » ; *ein Freund **von mir*** = un ami.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« frères et sœurs »", options: ["Geschwister", "Brüder", "Gesichter"], reponse: "Geschwister" },
    { type: "paires", paires: [["die Mutter", "la mère"], ["der Vater", "le père"], ["die Eltern", "les parents"], ["der Bruder", "le frère"], ["die Tochter", "la fille (enfant)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« mon mari »", options: ["mein Mann", "mein Herr", "mein Mensch"], reponse: "mein Mann" },
    { type: "ordre", question: "Ma mère s'appelle Petra.", mots: ["Meine", "Mutter", "heißt", "Petra."], reponses: ["Meine Mutter heißt Petra."] },
    { type: "trous", question: "Meine ___ wohnen in Köln.", indice: "parents", reponses: ["Eltern"] },
    { type: "dictee", audio: "Mein Vater arbeitet viel.", traduction: "Mon père travaille beaucoup.", reponses: ["Mein Vater arbeitet viel."] },
    { type: "traduction", sens: "fr-en", question: "J'ai une sœur.", reponses: ["Ich habe eine Schwester."] },
    { type: "ecoute", audio: "Meine Eltern wohnen in Köln.", traduction: "Mes parents habitent à Cologne.", options: ["Meine Eltern wohnen in Köln.", "Mein Bruder ist zwölf.", "Unsere Tochter studiert in Wien."], reponse: "Meine Eltern wohnen in Köln." },
    { type: "traduction", sens: "fr-en", question: "Mon frère a douze ans.", reponses: ["Mein Bruder ist zwölf. / Mein Bruder ist zwölf Jahre alt."] },
    { type: "ordre", question: "Les grands-parents viennent dimanche.", mots: ["Die", "Großeltern", "kommen", "am", "Sonntag."], reponses: ["Die Großeltern kommen am Sonntag."] },
    { type: "dictee", audio: "Unsere Tochter studiert in Wien.", traduction: "Notre fille étudie à Vienne.", reponses: ["Unsere Tochter studiert in Wien."] },
  ],
});
