Cours.lecon("espagnol", {
  id: "a1-u03-l02",
  titre: "Les nombres de 20 à 1000",
  objectifs: ["Compter jusqu'à 100", "Placer le « y »", "Lire les centaines"],
  vocabulaire: [
    { id: "es.treinta", en: "treinta", fr: "trente", exemple: { en: "Hay treinta sillas.", fr: "Il y a trente chaises." } },
    { id: "es.cien", en: "cien", fr: "cent", exemple: { en: "Cuesta cien euros.", fr: "Ça coûte cent euros." } },
    { id: "es.veintidos", en: "veintidós", fr: "vingt-deux", exemple: { en: "Vivo en el número veintidós.", fr: "J'habite au numéro vingt-deux." } },
    { id: "es.setenta", en: "setenta", fr: "soixante-dix", exemple: { en: "Son setenta euros.", fr: "Ça fait soixante-dix euros." } },
    { id: "es.quinientos", en: "quinientos", fr: "cinq cents", note: "Irrégulier !", exemple: { en: "La entrada cuesta quinientos pesos.", fr: "L'entrée coûte cinq cents pesos." } },
    { id: "es.mil", en: "mil", fr: "mille", exemple: { en: "El pueblo tiene mil habitantes.", fr: "Le village a mille habitants." } },
  ],
  grammaire: `## Les dizaines
| | | |
|---|---|---|
| 20 *veinte* | 50 *cincuenta* | 80 *ochenta* |
| 30 *treinta* | 60 *sesenta* | 90 *noventa* |
| 40 *cuarenta* | 70 *setenta* | 100 *cien* |

70 et 90 sont réguliers : pas de « soixante-dix » !

## Entre les dizaines
- 21 à 29 en un mot : *veintiuno*, *veintidós*
- à partir de 31, avec **y** : *treinta **y** uno*, *cuarenta **y** cinco*

## Les centaines
*cien* tout rond, ***ciento*** quand un nombre suit : *ciento veinte*.

| | |
|---|---|
| 200 *doscientos* | 500 ***quinientos*** |
| 300 *trescientos* | 700 ***setecientos*** |
| 400 *cuatrocientos* | 900 ***novecientos*** |

Elles s'accordent : *doscient**as** personas*. Pas de **y** après les centaines : *ciento cinco*.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "45", options: ["cuarenta y cinco", "cuarentacinco", "cincuenta y cuatro"], reponse: "cuarenta y cinco" },
    { type: "paires", paires: [["treinta", "trente"], ["cien", "cent"], ["veintidós", "vingt-deux"], ["setenta", "soixante-dix"], ["quinientos", "cinq cents"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "70", options: ["setenta", "sesenta", "siete diez"], reponse: "setenta" },
    { type: "ordre", question: "Il y a trente chaises.", mots: ["Hay", "treinta", "sillas."], reponses: ["Hay treinta sillas."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "500", options: ["quinientos", "cincocientos", "cincuenta"], reponse: "quinientos" },
    { type: "dictee", audio: "Cuesta cien euros.", traduction: "Ça coûte cent euros.", reponses: ["Cuesta cien euros."] },
    { type: "trous", question: "treinta ___ dos", indice: "et", reponses: ["y"] },
    { type: "ecoute", audio: "Vivo en el número veintidós.", traduction: "J'habite au numéro vingt-deux.", options: ["Vivo en el número veintidós.", "Son setenta euros.", "La entrada cuesta quinientos pesos."], reponse: "Vivo en el número veintidós." },
    { type: "traduction", sens: "fr-en", question: "cent vingt", reponses: ["ciento veinte"] },
    { type: "ordre", question: "Le village a mille habitants.", mots: ["El", "pueblo", "tiene", "mil", "habitantes."], reponses: ["El pueblo tiene mil habitantes."] },
    { type: "dictee", audio: "La entrada cuesta quinientos pesos.", traduction: "L'entrée coûte cinq cents pesos.", reponses: ["La entrada cuesta quinientos pesos."] },
  ],
});
