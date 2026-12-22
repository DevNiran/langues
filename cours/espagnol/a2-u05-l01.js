Cours.lecon("espagnol", {
  id: "a2-u05-l01",
  titre: "Por ou para ?",
  objectifs: ["Choisir entre por et para", "Retenir la logique cause / but", "Connaître les expressions fixes"],
  vocabulaire: [
    { id: "es.para", en: "para", fr: "pour (but, destinataire)", exemple: { en: "Este regalo es para ti.", fr: "Ce cadeau est pour toi." } },
    { id: "es.por", en: "por", fr: "par / à cause de / pour", exemple: { en: "Gracias por tu ayuda.", fr: "Merci pour ton aide." } },
    { id: "es.por-la-manana", en: "por la mañana", fr: "le matin", exemple: { en: "Trabajo por la mañana.", fr: "Je travaille le matin." } },
    { id: "es.para-el-lunes", en: "para el lunes", fr: "pour lundi (délai)", exemple: { en: "Lo necesito para el lunes.", fr: "J'en ai besoin pour lundi." } },
    { id: "es.por-ejemplo", en: "por ejemplo", fr: "par exemple", exemple: { en: "Me gusta el arte, por ejemplo Goya.", fr: "J'aime l'art, par exemple Goya." } },
    { id: "es.por-fin", en: "por fin", fr: "enfin", exemple: { en: "¡Por fin has llegado!", fr: "Enfin, tu es arrivé !" } },
  ],
  grammaire: `## Para regarde devant, por regarde derrière
| para : le but | por : la cause, le passage |
|---|---|
| but : *Estudio **para** aprender.* | cause : *Lo hago **por** amor.* |
| destinataire : *es **para** ti* | remerciement : *gracias **por** todo* |
| destination : *el tren **para** Madrid* | à travers : *paseo **por** el parque* |
| délai : ***para** mañana* | moment : ***por** la noche* |
| opinion : ***para** mí* | échange, prix : ***por** diez euros* |

## Le test
« Dans le but de » → **para**. « À cause de » ou « par » → **por**.`,
  exercices: [
    { type: "trous", question: "Estudio ___ aprender.", indice: "pour (but)", reponses: ["para"] },
    { type: "paires", paires: [["para", "pour (but, destinataire)"], ["por", "par / à cause de / pour"], ["por la mañana", "le matin"], ["para el lunes", "pour lundi (délai)"], ["por ejemplo", "par exemple"]] },
    { type: "trous", question: "Gracias ___ todo.", indice: "pour", reponses: ["por"] },
    { type: "ordre", question: "Ce cadeau est pour toi.", mots: ["Este", "regalo", "es", "para", "ti."], reponses: ["Este regalo es para ti."] },
    { type: "trous", question: "Paseamos ___ el parque.", indice: "à travers", reponses: ["por"] },
    { type: "dictee", audio: "Gracias por tu ayuda.", traduction: "Merci pour ton aide.", reponses: ["Gracias por tu ayuda."] },
    { type: "traduction", sens: "fr-en", question: "Ce cadeau est pour toi.", reponses: ["Este regalo es para ti."] },
    { type: "ecoute", audio: "Trabajo por la mañana.", traduction: "Je travaille le matin.", options: ["Trabajo por la mañana.", "Lo necesito para el lunes.", "Me gusta el arte, por ejemplo Goya."], reponse: "Trabajo por la mañana." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« enfin ! »", options: ["¡por fin!", "¡para fin!", "¡al fin de!"], reponse: "¡por fin!" },
    { type: "ordre", question: "Enfin, tu es arrivé !", mots: ["¡Por", "fin", "has", "llegado!"], reponses: ["¡Por fin has llegado!"] },
    { type: "dictee", audio: "Me gusta el arte, por ejemplo Goya.", traduction: "J'aime l'art, par exemple Goya.", reponses: ["Me gusta el arte, por ejemplo Goya."] },
  ],
});
