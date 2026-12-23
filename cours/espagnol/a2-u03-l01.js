Cours.lecon("espagnol", {
  id: "a2-u03-l01",
  titre: "Comía, era, iba",
  objectifs: ["Décrire le passé", "Conjuguer l'imparfait", "Parler de ses habitudes d'enfance"],
  vocabulaire: [
    { id: "es.era", en: "era", fr: "j'étais / il était (ser)", exemple: { en: "Cuando era niño, vivía aquí.", fr: "Quand j'étais enfant, j'habitais ici." } },
    { id: "es.tenia", en: "tenía", fr: "j'avais / il avait", exemple: { en: "Mi abuelo tenía un caballo.", fr: "Mon grand-père avait un cheval." } },
    { id: "es.iba", en: "iba", fr: "j'allais / il allait", exemple: { en: "Iba al colegio a pie.", fr: "J'allais à l'école à pied." } },
    { id: "es.jugar", en: "jugar", fr: "jouer", exemple: { en: "Jugábamos en la calle.", fr: "Nous jouions dans la rue." } },
    { id: "es.antes", en: "antes", fr: "avant", exemple: { en: "Antes fumaba mucho.", fr: "Avant, je fumais beaucoup." } },
    { id: "es.habia", en: "había", fr: "il y avait", exemple: { en: "Había mucha gente.", fr: "Il y avait beaucoup de monde." } },
  ],
  grammaire: `## Presque tout est régulier
| | hablar | comer / vivir |
|---|---|---|
| yo | *habl**aba*** | *com**ía*** |
| tú | *habl**abas*** | *com**ías*** |
| él, ella | *habl**aba*** | *com**ía*** |
| nosotros | *habl**ábamos*** | *com**íamos*** |
| vosotros | *habl**abais*** | *com**íais*** |
| ellos | *habl**aban*** | *com**ían*** |

## Trois irréguliers seulement
- ser : *era, eras, era, éramos, erais, eran*
- ir : *iba, ibas, iba, íbamos, ibais, iban*
- ver : *veía, veías…*

## Emploi : comme l'imparfait français
Description, habitude, situation : *Siempre **comíamos** a las dos.*`,
  exercices: [
    { type: "trous", question: "Cuando ___ (ser, yo) niño…", indice: "j'étais", reponses: ["era"] },
    { type: "paires", paires: [["era", "j'étais / il était (ser)"], ["tenía", "j'avais / il avait"], ["iba", "j'allais / il allait"], ["jugar", "jouer"], ["antes", "avant"]] },
    { type: "trous", question: "Antes nosotros ___ (vivir) en Lima.", indice: "habitions", reponses: ["vivíamos"] },
    { type: "ordre", question: "Quand j'étais enfant, j'habitais ici.", mots: ["Cuando", "era", "niño,", "vivía", "aquí."], reponses: ["Cuando era niño, vivía aquí."] },
    { type: "traduction", sens: "fr-en", question: "Il y avait beaucoup de monde.", reponses: ["Había mucha gente."] },
    { type: "dictee", audio: "Mi abuelo tenía un caballo.", traduction: "Mon grand-père avait un cheval.", reponses: ["Mi abuelo tenía un caballo."] },
    { type: "traduction", sens: "fr-en", question: "J'allais à l'école à pied.", reponses: ["Iba al colegio a pie. / Iba a la escuela a pie. / Iba andando al colegio."] },
    { type: "ecoute", audio: "Iba al colegio a pie.", traduction: "J'allais à l'école à pied.", options: ["Iba al colegio a pie.", "Jugábamos en la calle.", "Antes fumaba mucho."], reponse: "Iba al colegio a pie." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "imparfait de « ver » (yo)", options: ["veía", "vía", "vi"], reponse: "veía" },
    { type: "ordre", question: "Il y avait beaucoup de monde.", mots: ["Había", "mucha", "gente."], reponses: ["Había mucha gente."] },
    { type: "dictee", audio: "Antes fumaba mucho.", traduction: "Avant, je fumais beaucoup.", reponses: ["Antes fumaba mucho."] },
  ],
});
