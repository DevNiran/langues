Cours.lecon("espagnol", {
  id: "a1-u07-l03",
  titre: "Me levanto : la routine",
  objectifs: ["Raconter sa routine", "Conjuguer les pronominaux", "Placer le pronom"],
  vocabulaire: [
    { id: "es.levantarse", en: "levantarse", fr: "se lever", exemple: { en: "Me levanto a las siete.", fr: "Je me lève à sept heures." } },
    { id: "es.ducharse", en: "ducharse", fr: "se doucher", exemple: { en: "¿Te duchas por la mañana?", fr: "Tu te douches le matin ?" } },
    { id: "es.acostarse", en: "acostarse", fr: "se coucher", exemple: { en: "Nos acostamos muy tarde.", fr: "Nous nous couchons très tard." } },
    { id: "es.desayunar", en: "desayunar", fr: "prendre le petit-déjeuner", exemple: { en: "Desayuno café con leche.", fr: "Je prends un café au lait au petit-déjeuner." } },
    { id: "es.cenar", en: "cenar", fr: "dîner", exemple: { en: "En España cenan tarde.", fr: "En Espagne, on dîne tard." } },
    { id: "es.despues", en: "después", fr: "ensuite / après", exemple: { en: "Después salgo de casa.", fr: "Ensuite, je sors de la maison." } },
  ],
  grammaire: `## Les verbes pronominaux
| | levantarse |
|---|---|
| yo | ***me** levanto* |
| tú | ***te** levantas* |
| él, ella | ***se** levanta* |
| nosotros | ***nos** levantamos* |
| vosotros | ***os** levantáis* |
| ellos | ***se** levantan* |

À l'infinitif, le pronom se **colle** : *Voy a levantar**me**.*

## Avec diphtongue
*acostarse → me ac**ue**sto*, *despertarse → me desp**ie**rto*, *vestirse → me v**i**sto*

## Les repas espagnols
*el desayuno* (matin), *la comida* (vers 14 h), *la merienda*, *la cena* (vers 21 h)`,
  exercices: [
    { type: "trous", question: "___ levanto a las siete.", indice: "me", reponses: ["Me"] },
    { type: "paires", paires: [["levantarse", "se lever"], ["ducharse", "se doucher"], ["acostarse", "se coucher"], ["desayunar", "prendre le petit-déjeuner"], ["cenar", "dîner"]] },
    { type: "trous", question: "Ellos ___ acuestan tarde.", indice: "se", reponses: ["se"] },
    { type: "ordre", question: "Je me lève à sept heures.", mots: ["Me", "levanto", "a", "las", "siete."], reponses: ["Me levanto a las siete."] },
    { type: "traduction", sens: "fr-en", question: "Je me douche le matin.", reponses: ["Me ducho por la mañana. / Me ducho en la mañana."] },
    { type: "dictee", audio: "¿Te duchas por la mañana?", traduction: "Tu te douches le matin ?", reponses: ["¿Te duchas por la mañana?"] },
    { type: "traduction", sens: "fr-en", question: "À quelle heure te lèves-tu ?", reponses: ["¿A qué hora te levantas?"] },
    { type: "ecoute", audio: "Nos acostamos muy tarde.", traduction: "Nous nous couchons très tard.", options: ["Nos acostamos muy tarde.", "Desayuno café con leche.", "En España cenan tarde."], reponse: "Nos acostamos muy tarde." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« je me couche »", options: ["me acuesto", "me acosto", "acuéstome"], reponse: "me acuesto" },
    { type: "ordre", question: "Ensuite, je sors de la maison.", mots: ["Después", "salgo", "de", "casa."], reponses: ["Después salgo de casa."] },
    { type: "dictee", audio: "En España cenan tarde.", traduction: "En Espagne, on dîne tard.", reponses: ["En España cenan tarde."] },
  ],
});
