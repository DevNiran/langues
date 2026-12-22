Cours.lecon("neerlandais", {
  id: "a1-u05-l01",
  titre: "Mijn familie",
  objectifs: ["Nommer sa famille", "Parler de ses proches", "Lever l'ambiguïté de neef et vriend"],
  vocabulaire: [
    { id: "nl.de-moeder", en: "de moeder", fr: "la mère", exemple: { en: "Mijn moeder heet Anneke.", fr: "Ma mère s'appelle Anneke." } },
    { id: "nl.de-vader", en: "de vader", fr: "le père", exemple: { en: "Mijn vader werkt veel.", fr: "Mon père travaille beaucoup." } },
    { id: "nl.de-ouders", en: "de ouders", fr: "les parents", exemple: { en: "Mijn ouders wonen in Breda.", fr: "Mes parents habitent à Breda." } },
    { id: "nl.de-broer", en: "de broer", fr: "le frère", exemple: { en: "Mijn broer is twaalf.", fr: "Mon frère a douze ans." } },
    { id: "nl.de-dochter", en: "de dochter", fr: "la fille (enfant)", exemple: { en: "Onze dochter studeert in Leiden.", fr: "Notre fille étudie à Leyde." } },
    { id: "nl.de-opa", en: "de opa", fr: "le grand-père / le papi", exemple: { en: "Opa komt zondag eten.", fr: "Papi vient manger dimanche." } },
  ],
  grammaire: `## La famille
| Masculin | Féminin |
|---|---|
| *vader, papa* | *moeder, mama* |
| *broer* | *zus* |
| *zoon* | *dochter* |
| *opa* | *oma* |
| *oom* | *tante* |
| *neef* cousin **ou** neveu | *nicht* cousine **ou** nièce |

*de ouders* (parents), *de grootouders* (grands-parents), *de kinderen* (enfants)

## Vriend
- *mijn vriend* = mon copain (en couple, souvent)
- *een vriend **van mij*** = un ami

*mijn man* = mon mari ; *mijn vrouw* = ma femme`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« mijn neef » peut être", options: ["mon cousin ou mon neveu", "mon oncle", "mon neuvième"], reponse: "mon cousin ou mon neveu" },
    { type: "paires", paires: [["de moeder", "la mère"], ["de vader", "le père"], ["de ouders", "les parents"], ["de broer", "le frère"], ["de dochter", "la fille (enfant)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ma sœur »", options: ["mijn zus", "mijn zoon", "mijn nicht"], reponse: "mijn zus" },
    { type: "ordre", question: "Ma mère s'appelle Anneke.", mots: ["Mijn", "moeder", "heet", "Anneke."], reponses: ["Mijn moeder heet Anneke."] },
    { type: "trous", question: "Mijn ___ wonen in Breda.", indice: "parents", reponses: ["ouders"] },
    { type: "dictee", audio: "Mijn vader werkt veel.", traduction: "Mon père travaille beaucoup.", reponses: ["Mijn vader werkt veel."] },
    { type: "traduction", sens: "fr-en", question: "J'ai une sœur.", reponses: ["Ik heb een zus."] },
    { type: "ecoute", audio: "Mijn ouders wonen in Breda.", traduction: "Mes parents habitent à Breda.", options: ["Mijn ouders wonen in Breda.", "Mijn broer is twaalf.", "Onze dochter studeert in Leiden."], reponse: "Mijn ouders wonen in Breda." },
    { type: "traduction", sens: "fr-en", question: "Mon frère a douze ans.", reponses: ["Mijn broer is twaalf. / Mijn broer is twaalf jaar."] },
    { type: "ordre", question: "Papi vient manger dimanche.", mots: ["Opa", "komt", "zondag", "eten."], reponses: ["Opa komt zondag eten."] },
    { type: "dictee", audio: "Onze dochter studeert in Leiden.", traduction: "Notre fille étudie à Leyde.", reponses: ["Onze dochter studeert in Leiden."] },
  ],
});
