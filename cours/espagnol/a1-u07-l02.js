Cours.lecon("espagnol", {
  id: "a1-u07-l02",
  titre: "Les jours et les mois",
  objectifs: ["Dire le jour", "Donner une date", "Parler des saisons"],
  vocabulaire: [
    { id: "es.el-lunes", en: "el lunes", fr: "lundi / le lundi", exemple: { en: "El lunes trabajo.", fr: "Lundi, je travaille." } },
    { id: "es.los-domingos", en: "los domingos", fr: "le dimanche (tous)", exemple: { en: "Los domingos como con mis padres.", fr: "Le dimanche, je mange avec mes parents." } },
    { id: "es.hoy", en: "hoy", fr: "aujourd'hui", exemple: { en: "Hoy es martes.", fr: "Aujourd'hui, c'est mardi." } },
    { id: "es.manana", en: "mañana", fr: "demain / le matin", exemple: { en: "Mañana es mi cumpleaños.", fr: "Demain, c'est mon anniversaire." } },
    { id: "es.enero", en: "enero", fr: "janvier", exemple: { en: "En enero hace frío.", fr: "En janvier, il fait froid." } },
    { id: "es.el-verano", en: "el verano", fr: "l'été", exemple: { en: "En verano vamos a la playa.", fr: "En été, nous allons à la plage." } },
  ],
  grammaire: `## Les jours
*lunes, martes, miércoles, jueves, viernes, sábado, domingo* — sans majuscule.
- ***el** lunes* — lundi (prochain ou dernier)
- ***los** lunes* — tous les lundis

## Les mois
*enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre*

## La date
*el 3 **de** mayo **de** 2025* — deux fois **de**.

## Les saisons
*la primavera*, *el verano*, *el otoño*, *el invierno*`,
  exercices: [
    { type: "trous", question: "___ lunes juego al fútbol. (chaque lundi)", indice: "tous les", reponses: ["Los"] },
    { type: "paires", paires: [["el lunes", "lundi / le lundi"], ["los domingos", "le dimanche (tous)"], ["hoy", "aujourd'hui"], ["mañana", "demain / le matin"], ["enero", "janvier"]] },
    { type: "trous", question: "el tres ___ mayo", indice: "de", reponses: ["de"] },
    { type: "ordre", question: "Lundi, je travaille.", mots: ["El", "lunes", "trabajo."], reponses: ["El lunes trabajo."] },
    { type: "traduction", sens: "fr-en", question: "Aujourd'hui, c'est jeudi.", reponses: ["Hoy es jueves."] },
    { type: "dictee", audio: "Los domingos como con mis padres.", traduction: "Le dimanche, je mange avec mes parents.", reponses: ["Los domingos como con mis padres."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "après « martes »", options: ["miércoles", "lunes", "jueves"], reponse: "miércoles" },
    { type: "ecoute", audio: "Hoy es martes.", traduction: "Aujourd'hui, c'est mardi.", options: ["Hoy es martes.", "Mañana es mi cumpleaños.", "En enero hace frío."], reponse: "Hoy es martes." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« en été »", options: ["en verano", "en invierno", "en otoño"], reponse: "en verano" },
    { type: "ordre", question: "En été, nous allons à la plage.", mots: ["En", "verano", "vamos", "a", "la", "playa."], reponses: ["En verano vamos a la playa."] },
    { type: "dictee", audio: "En enero hace frío.", traduction: "En janvier, il fait froid.", reponses: ["En enero hace frío."] },
  ],
});
