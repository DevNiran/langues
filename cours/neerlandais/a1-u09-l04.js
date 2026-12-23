Cours.lecon("neerlandais", {
  id: "a1-u09-l04",
  titre: "Een groot huis, een grote tuin : les adjectifs",
  objectifs: ["Accorder l'adjectif", "Retenir l'unique exception", "Dire les couleurs"],
  vocabulaire: [
    { id: "nl.een-groot-huis", en: "een groot huis", fr: "une grande maison", exemple: { en: "Zij hebben een groot huis.", fr: "Ils ont une grande maison." } },
    { id: "nl.een-grote-tuin", en: "een grote tuin", fr: "un grand jardin", exemple: { en: "We hebben een grote tuin.", fr: "Nous avons un grand jardin." } },
    { id: "nl.mooi", en: "mooi", fr: "beau", exemple: { en: "Wat een mooie dag!", fr: "Quelle belle journée !" } },
    { id: "nl.klein", en: "klein", fr: "petit", exemple: { en: "Hij heeft een klein kind.", fr: "Il a un petit enfant." } },
    { id: "nl.nieuw", en: "nieuw", fr: "nouveau, neuf", exemple: { en: "Mijn nieuwe schoenen zijn zwart.", fr: "Mes chaussures neuves sont noires." } },
    { id: "nl.rood", en: "rood", fr: "rouge", exemple: { en: "Zij draagt een rode jas.", fr: "Elle porte un manteau rouge." } },
  ],
  grammaire: `## La règle : + e
*de grot**e** tuin, het grot**e** huis, grot**e** huizen, een grot**e** tuin*

## L'unique exception
**een** + nom en **het** : pas de -e
| nom en de | nom en het |
|---|---|
| *een grot**e** tuin* | *een **groot** huis* |
| *een liev**e** hond* | *een **lief** kind* |

Aussi avec *geen, veel*, ou sans article : *geen **groot** huis, **koud** water*.

## Après le verbe
*Het huis is **groot**.* — jamais de -e.

## L'orthographe suit le son
*groot → gr**o**te*, *wit → wi**tt**e*, *lief → lie**v**e*, *grijs → grij**z**e*

## Les couleurs
*rood, blauw, geel* (jaune), *groen* (vert), *zwart* (noir), *wit* (blanc), *grijs, bruin* (marron), *oranje, roze*`,
  exercices: [
    { type: "trous", question: "een ___ huis (groot, het)", indice: "grande", reponses: ["groot"] },
    { type: "paires", paires: [["een groot huis", "une grande maison"], ["een grote tuin", "un grand jardin"], ["mooi", "beau"], ["klein", "petit"], ["nieuw", "nouveau, neuf"]] },
    { type: "trous", question: "een ___ auto (groot, de)", indice: "grande", reponses: ["grote"] },
    { type: "ordre", question: "Ils ont une grande maison.", mots: ["Zij", "hebben", "een", "groot", "huis."], reponses: ["Zij hebben een groot huis."] },
    { type: "traduction", sens: "fr-en", question: "Quelle belle journée !", reponses: ["Wat een mooie dag!"] },
    { type: "dictee", audio: "We hebben een grote tuin.", traduction: "Nous avons un grand jardin.", reponses: ["We hebben een grote tuin."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« La maison est petite. »", options: ["Het huis is klein.", "Het huis is kleine.", "De huis is klein."], reponse: "Het huis is klein." },
    { type: "ecoute", audio: "Wat een mooie dag!", traduction: "Quelle belle journée !", options: ["Wat een mooie dag!", "Hij heeft een klein kind.", "Mijn nieuwe schoenen zijn zwart."], reponse: "Wat een mooie dag!" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« de l'eau froide »", options: ["koud water", "koude water", "kouder water"], reponse: "koud water" },
    { type: "ordre", question: "Elle porte un manteau rouge.", mots: ["Zij", "draagt", "een", "rode", "jas."], reponses: ["Zij draagt een rode jas."] },
    { type: "dictee", audio: "Mijn nieuwe schoenen zijn zwart.", traduction: "Mes chaussures neuves sont noires.", reponses: ["Mijn nieuwe schoenen zijn zwart."] },
  ],
});
