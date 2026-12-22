Cours.lecon("espagnol", {
  id: "a1-u03-l02",
  titre: "De 20 à 100 et l'âge",
  objectifs: ["Compter jusqu'à 100", "Dire son âge", "Demander l'âge"],
  vocabulaire: [
    { id: "es.tengo-anos", en: "tengo … años", fr: "j'ai … ans", exemple: { en: "Tengo treinta años.", fr: "J'ai trente ans." } },
    { id: "es.cuantos-anos-tienes", en: "¿cuántos años tienes?", fr: "quel âge as-tu ?", exemple: { en: "¿Cuántos años tienes tú?", fr: "Quel âge as-tu, toi ?" } },
    { id: "es.treinta", en: "treinta", fr: "trente", exemple: { en: "Hay treinta sillas.", fr: "Il y a trente chaises." } },
    { id: "es.cincuenta", en: "cincuenta", fr: "cinquante", exemple: { en: "Mi madre tiene cincuenta años.", fr: "Ma mère a cinquante ans." } },
    { id: "es.cien", en: "cien", fr: "cent", exemple: { en: "Cuesta cien euros.", fr: "Ça coûte cent euros." } },
    { id: "es.el-cumpleanos", en: "el cumpleaños", fr: "l'anniversaire", exemple: { en: "Hoy es mi cumpleaños.", fr: "Aujourd'hui, c'est mon anniversaire." } },
  ],
  grammaire: `## Les dizaines
*veinte* 20, *treinta* 30, *cuarenta* 40, *cincuenta* 50, *sesenta* 60, *setenta* 70, *ochenta* 80, *noventa* 90, *cien* 100

## Entre les dizaines
- 21 à 29 en un mot : *veintiuno*, *veintidós*
- à partir de 31, avec **y** : *treinta **y** uno*, *cuarenta **y** cinco*

70 et 90 sont réguliers : pas de « soixante-dix » !

## L'âge : tener
*¿Cuántos años **tienes**? — **Tengo** veinte años.* Comme en français, on « a » des années.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "45", options: ["cuarenta y cinco", "cuarentacinco", "cincuenta y cuatro"], reponse: "cuarenta y cinco" },
    { type: "paires", paires: [["tengo … años", "j'ai … ans"], ["¿cuántos años tienes?", "quel âge as-tu ?"], ["treinta", "trente"], ["cincuenta", "cinquante"], ["cien", "cent"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "70", options: ["setenta", "sesenta", "siete diez"], reponse: "setenta" },
    { type: "ordre", question: "J'ai trente ans.", mots: ["Tengo", "treinta", "años."], reponses: ["Tengo treinta años."] },
    { type: "trous", question: "Tengo treinta ___ dos años.", indice: "et", reponses: ["y"] },
    { type: "dictee", audio: "¿Cuántos años tienes tú?", traduction: "Quel âge as-tu, toi ?", reponses: ["¿Cuántos años tienes tú?"] },
    { type: "traduction", sens: "fr-en", question: "J'ai vingt ans.", reponses: ["Tengo veinte años. / Yo tengo veinte años."] },
    { type: "ecoute", audio: "Hay treinta sillas.", traduction: "Il y a trente chaises.", options: ["Hay treinta sillas.", "Mi madre tiene cincuenta años.", "Cuesta cien euros."], reponse: "Hay treinta sillas." },
    { type: "traduction", sens: "fr-en", question: "Quel âge as-tu ?", reponses: ["¿Cuántos años tienes?"] },
    { type: "ordre", question: "Aujourd'hui, c'est mon anniversaire.", mots: ["Hoy", "es", "mi", "cumpleaños."], reponses: ["Hoy es mi cumpleaños."] },
    { type: "dictee", audio: "Cuesta cien euros.", traduction: "Ça coûte cent euros.", reponses: ["Cuesta cien euros."] },
  ],
});
