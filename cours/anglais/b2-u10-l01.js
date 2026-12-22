Cours.lecon("anglais", {
  id: "b2-u10-l01",
  titre: "Royaume-Uni ou États-Unis ?",
  objectifs: ["Reconnaître les mots de chaque variante", "Connaître les différences d'orthographe", "Rester cohérent"],
  vocabulaire: [
    { id: "en.flat", en: "flat", fr: "appartement (mot britannique)", note: "États-Unis : apartment.", exemple: { en: "They live in a tiny flat.", fr: "Ils vivent dans un tout petit appartement." } },
    { id: "en.lift", en: "lift", fr: "ascenseur (mot britannique)", note: "États-Unis : elevator.", exemple: { en: "The lift is out of order.", fr: "L'ascenseur est en panne." } },
    { id: "en.queue", en: "queue", fr: "file d'attente (mot britannique)", note: "États-Unis : line. Se prononce « kiou ».", exemple: { en: "There was a long queue outside.", fr: "Il y avait une longue file d'attente dehors." } },
    { id: "en.holiday", en: "holiday", fr: "vacances (mot britannique)", note: "États-Unis : vacation.", exemple: { en: "Where are you going on holiday?", fr: "Où vas-tu en vacances ?" } },
    { id: "en.truck", en: "truck", fr: "camion (mot américain)", note: "Royaume-Uni : lorry.", exemple: { en: "A truck was blocking the road.", fr: "Un camion bloquait la route." } },
    { id: "en.gas", en: "gas", fr: "essence (mot américain)", note: "Royaume-Uni : petrol.", exemple: { en: "We need to stop for gas.", fr: "Il faut s'arrêter prendre de l'essence." } },
    { id: "en.fall-b2-u10-l01", en: "fall", fr: "automne (mot américain)", note: "Royaume-Uni : autumn.", exemple: { en: "The trees are beautiful in the fall.", fr: "Les arbres sont magnifiques en automne." } },
    { id: "en.cookie", en: "cookie", fr: "biscuit (mot américain)", note: "Royaume-Uni : biscuit.", exemple: { en: "Do you want a cookie?", fr: "Tu veux un biscuit ?" } },
  ],
  grammaire: `## Le vocabulaire
| Français | Royaume-Uni | États-Unis |
|---|---|---|
| appartement | *flat* | *apartment* |
| pantalon | *trousers* | *pants* |
| frites | *chips* | *fries* |
| chips | *crisps* | *chips* |
| football | *football* | *soccer* |
| métro | *underground* | *subway* |

**Prudence** : *pants* veut dire « slip » au Royaume-Uni !

## L'orthographe
| Royaume-Uni | États-Unis |
|---|---|
| *colour* | *color* |
| *centre* | *center* |
| *organise* | *organize* |
| *travelling* | *traveling* |

## La prononciation
- Le **r** final : prononcé aux États-Unis (*car*), muet à Londres.
- Le **t** entre voyelles : presque « d » aux États-Unis (*water*).

## La grammaire
- UK : *Have you got…?* — US : *Do you have…?*
- UK : *at the weekend* — US : *on the weekend*
- US : *gotten*, participe de *get* — UK : *got*

## Le bon réflexe
Les deux sont corrects. Choisissez-en une et gardez-la dans un même texte.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À New York, « ascenseur » :", options: ["elevator", "lift", "raiser"], reponse: "elevator" },
    { type: "paires", paires: [["flat", "appartement (mot britannique)"], ["lift", "ascenseur (mot britannique)"], ["queue", "file d'attente (mot britannique)"], ["holiday", "vacances (mot britannique)"], ["truck", "camion (mot américain)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À Londres, « chips » désigne", options: ["des frites", "des chips", "des copeaux"], reponse: "des frites" },
    { type: "ordre", question: "Ils vivent dans un tout petit appartement.", mots: ["They", "live", "in", "a", "tiny", "flat."], reponses: ["They live in a tiny flat."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Orthographe américaine :", options: ["center", "centre", "centere"], reponse: "center" },
    { type: "dictee", audio: "The lift is out of order.", traduction: "L'ascenseur est en panne.", reponses: ["The lift is out of order."] },
    { type: "trous", question: "In Britain, people spell it « col___ ».", indice: "color, version UK", reponses: ["our"] },
    { type: "ecoute", audio: "There was a long queue outside.", traduction: "Il y avait une longue file d'attente dehors.", options: ["There was a long queue outside.", "Where are you going on holiday?", "A truck was blocking the road."], reponse: "There was a long queue outside." },
    { type: "trous", question: "British people say « autumn », Americans say « ___ ».", indice: "automne", reponses: ["fall"] },
    { type: "ordre", question: "Tu veux un biscuit ?", mots: ["Do", "you", "want", "a", "cookie?"], reponses: ["Do you want a cookie?"] },
    { type: "traduction", sens: "fr-en", question: "Où vas-tu en vacances ?", reponses: ["Where are you going on holiday? / Where are you going on vacation?"] },
    { type: "dictee", audio: "The trees are beautiful in the fall.", traduction: "Les arbres sont magnifiques en automne.", reponses: ["The trees are beautiful in the fall."] },
  ],
});
