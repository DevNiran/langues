Cours.lecon("espagnol", {
  id: "a1-u06-l02",
  titre: "Les verbes en -er et -ir",
  objectifs: ["Conjuguer les verbes en -er et -ir", "Voir leurs différences", "Parler du quotidien"],
  vocabulaire: [
    { id: "es.comer", en: "comer", fr: "manger", exemple: { en: "Comemos a las dos.", fr: "Nous mangeons à deux heures." } },
    { id: "es.beber", en: "beber", fr: "boire", exemple: { en: "Bebo mucha agua.", fr: "Je bois beaucoup d'eau." } },
    { id: "es.leer", en: "leer", fr: "lire", exemple: { en: "Mi hija lee mucho.", fr: "Ma fille lit beaucoup." } },
    { id: "es.escribir", en: "escribir", fr: "écrire", exemple: { en: "¿Escribes un mensaje?", fr: "Tu écris un message ?" } },
    { id: "es.abrir", en: "abrir", fr: "ouvrir", exemple: { en: "La tienda abre a las diez.", fr: "Le magasin ouvre à dix heures." } },
    { id: "es.aprender", en: "aprender", fr: "apprendre", exemple: { en: "Aprendo español en casa.", fr: "J'apprends l'espagnol à la maison." } },
  ],
  grammaire: `## Comer et vivir
| | -er | -ir |
|---|---|---|
| yo | *com**o*** | *viv**o*** |
| tú | *com**es*** | *viv**es*** |
| él, ella | *com**e*** | *viv**e*** |
| nosotros | *com**emos*** | *viv**imos*** |
| vosotros | *com**éis*** | *viv**ís*** |
| ellos | *com**en*** | *viv**en*** |

Les deux groupes ne diffèrent qu'avec **nosotros** et **vosotros**.

## Première personne irrégulière
*hacer → **hago***, *ver → **veo***, *saber → **sé***, *conocer → **conozco***, *salir → **salgo***`,
  exercices: [
    { type: "trous", question: "Nosotros ___ (vivir) en Lille.", indice: "habitons", reponses: ["vivimos"] },
    { type: "paires", paires: [["comer", "manger"], ["beber", "boire"], ["leer", "lire"], ["escribir", "écrire"], ["abrir", "ouvrir"]] },
    { type: "trous", question: "Ella ___ (beber) agua.", indice: "boit", reponses: ["bebe"] },
    { type: "ordre", question: "Nous mangeons à deux heures.", mots: ["Comemos", "a", "las", "dos."], reponses: ["Comemos a las dos."] },
    { type: "traduction", sens: "fr-en", question: "J'apprends l'espagnol.", reponses: ["Aprendo español. / Yo aprendo español. / Estoy aprendiendo español."] },
    { type: "dictee", audio: "Bebo mucha agua.", traduction: "Je bois beaucoup d'eau.", reponses: ["Bebo mucha agua."] },
    { type: "traduction", sens: "fr-en", question: "Ils mangent à deux heures.", reponses: ["Comen a las dos. / Ellos comen a las dos."] },
    { type: "ecoute", audio: "Mi hija lee mucho.", traduction: "Ma fille lit beaucoup.", options: ["Mi hija lee mucho.", "¿Escribes un mensaje?", "La tienda abre a las diez."], reponse: "Mi hija lee mucho." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« je sais »", options: ["sé", "sabo", "sabe"], reponse: "sé" },
    { type: "ordre", question: "J'apprends l'espagnol à la maison.", mots: ["Aprendo", "español", "en", "casa."], reponses: ["Aprendo español en casa."] },
    { type: "dictee", audio: "La tienda abre a las diez.", traduction: "Le magasin ouvre à dix heures.", reponses: ["La tienda abre a las diez."] },
  ],
});
