Cours.lecon("neerlandais", {
  id: "a1-u09-l03",
  titre: "Boeken, tafels, auto's : le pluriel",
  objectifs: ["Former le pluriel", "Respecter l'orthographe", "Retenir les irréguliers"],
  vocabulaire: [
    { id: "nl.de-boeken", en: "de boeken", fr: "les livres", exemple: { en: "De boeken liggen op tafel.", fr: "Les livres sont sur la table." } },
    { id: "nl.de-kinderen", en: "de kinderen", fr: "les enfants", exemple: { en: "De kinderen spelen buiten.", fr: "Les enfants jouent dehors." } },
    { id: "nl.de-tafels", en: "de tafels", fr: "les tables", exemple: { en: "Er zijn drie tafels vrij.", fr: "Il y a trois tables libres." } },
    { id: "nl.de-foto-s", en: "de foto's", fr: "les photos", exemple: { en: "Ik maak veel foto's.", fr: "Je prends beaucoup de photos." } },
    { id: "nl.de-steden", en: "de steden", fr: "les villes", note: "de stad au singulier.", exemple: { en: "Gent en Brugge zijn mooie steden.", fr: "Gand et Bruges sont de belles villes." } },
    { id: "nl.veel", en: "veel", fr: "beaucoup de", exemple: { en: "Hij heeft veel vrienden.", fr: "Il a beaucoup d'amis." } },
  ],
  grammaire: `## Quatre marques, un seul article : de
| Marque | Quand | Exemple |
|---|---|---|
| **-en** | la plupart | *boek → boeken* |
| **-s** | après -el, -er, -en, -je | *tafel → tafels, meisje → meisjes* |
| **'s** | après a, i, o, u, y | *auto → auto's, foto → foto's* |
| **-eren** | quelques-uns | *kind → kinderen, ei → eieren* |

## L'orthographe suit le son
| Son | Exemple |
|---|---|
| long : une voyelle suffit | *m**aa**n → m**a**nen* |
| court : la consonne double | *man → ma**nn**en* |
| f → v, s → z | *brief → brie**v**en, huis → hui**z**en* |

## À part
*de stad → de **steden***, *het schip → de **schepen***, *de dag → de d**a**gen* (a long !)

## Après un nombre : au singulier
*drie **jaar**, twee **uur**, vijf **euro**, tien **kilo***`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "pluriel de « foto »", options: ["foto's", "fotos", "fotoen"], reponse: "foto's" },
    { type: "paires", paires: [["de boeken", "les livres"], ["de kinderen", "les enfants"], ["de tafels", "les tables"], ["de foto's", "les photos"], ["de steden", "les villes"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "pluriel de « huis »", options: ["huizen", "huisen", "huiss"], reponse: "huizen" },
    { type: "ordre", question: "Les livres sont sur la table.", mots: ["De", "boeken", "liggen", "op", "tafel."], reponses: ["De boeken liggen op tafel."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "pluriel de « man »", options: ["mannen", "manen", "mans"], reponse: "mannen" },
    { type: "dictee", audio: "De kinderen spelen buiten.", traduction: "Les enfants jouent dehors.", reponses: ["De kinderen spelen buiten."] },
    { type: "trous", question: "drie tafel___", indice: "terminaison", reponses: ["s"] },
    { type: "ecoute", audio: "Er zijn drie tafels vrij.", traduction: "Il y a trois tables libres.", options: ["Er zijn drie tafels vrij.", "Ik maak veel foto's.", "Gent en Brugge zijn mooie steden."], reponse: "Er zijn drie tafels vrij." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« trois ans »", options: ["drie jaar", "drie jaren", "drie jaars"], reponse: "drie jaar" },
    { type: "ordre", question: "Il a beaucoup d'amis.", mots: ["Hij", "heeft", "veel", "vrienden."], reponses: ["Hij heeft veel vrienden."] },
    { type: "traduction", sens: "fr-en", question: "Il a beaucoup d'amis.", reponses: ["Hij heeft veel vrienden."] },
    { type: "dictee", audio: "Gent en Brugge zijn mooie steden.", traduction: "Gand et Bruges sont de belles villes.", reponses: ["Gent en Brugge zijn mooie steden."] },
  ],
});
