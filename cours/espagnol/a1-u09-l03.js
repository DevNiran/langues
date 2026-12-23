Cours.lecon("espagnol", {
  id: "a1-u09-l03",
  titre: "Este, ese, aquel : montrer",
  objectifs: ["Montrer ce qui est près ou loin", "Accorder le démonstratif", "Dire ceci et cela"],
  vocabulaire: [
    { id: "es.este", en: "este", fr: "ce…-ci / celui-ci", exemple: { en: "Este café está frío.", fr: "Ce café est froid." } },
    { id: "es.esta-a1-u09-l03", en: "esta", fr: "cette…-ci / celle-ci", exemple: { en: "¿Puedo probarme esta falda?", fr: "Puis-je essayer cette jupe ?" } },
    { id: "es.ese", en: "ese", fr: "ce…-là / celui-là", exemple: { en: "Ese chico es mi vecino.", fr: "Ce garçon-là est mon voisin." } },
    { id: "es.aquel", en: "aquel", fr: "ce … là-bas", exemple: { en: "Aquel edificio es un museo.", fr: "Ce bâtiment là-bas est un musée." } },
    { id: "es.esto", en: "esto", fr: "ceci, ça", exemple: { en: "¿Qué es esto?", fr: "Qu'est-ce que c'est ?" } },
    { id: "es.aqui", en: "aquí / allí", fr: "ici / là-bas", exemple: { en: "Yo vivo aquí y ella, allí.", fr: "Moi, j'habite ici, et elle, là-bas." } },
  ],
  grammaire: `## Trois distances
| | Près de moi | Près de toi | Loin de nous |
|---|---|---|---|
| masculin | *este* | *ese* | *aquel* |
| féminin | *esta* | *esa* | *aquella* |
| masc. pluriel | *estos* | *esos* | *aquellos* |
| fém. pluriel | *estas* | *esas* | *aquellas* |
| lieu | *aquí* | *ahí* | *allí* |

## Tout seul
Les mêmes mots, sans le nom : *Prefiero **este**.* — Je préfère celui-ci.

## Esto, eso, aquello
Pour une chose qu'on **ne nomme pas** : *¿Qué es **esto**?* — ***Eso** es.* (C'est ça.) Jamais devant un nom.

## Une langue pratique
*este año* cette année ; ***esa** noche* cette nuit-là ; ***aquellos** tiempos* ces temps lointains : la distance vaut aussi pour le **temps**.`,
  exercices: [
    { type: "trous", question: "¿Puedo probarme ___ falda? (près de moi)", indice: "cette", reponses: ["esta"] },
    { type: "paires", paires: [["este", "ce…-ci / celui-ci"], ["esta", "cette…-ci / celle-ci"], ["ese", "ce…-là / celui-là"], ["aquel", "ce … là-bas"], ["esto", "ceci, ça"]] },
    { type: "trous", question: "¿Qué es ___? (je montre un objet)", indice: "ceci", reponses: ["esto"] },
    { type: "ordre", question: "Ce café est froid.", mots: ["Este", "café", "está", "frío."], reponses: ["Este café está frío."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ce bâtiment là-bas »", options: ["aquel edificio", "este edificio", "aquello edificio"], reponse: "aquel edificio" },
    { type: "dictee", audio: "¿Puedo probarme esta falda?", traduction: "Puis-je essayer cette jupe ?", reponses: ["¿Puedo probarme esta falda?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ces livres-ci »", options: ["estos libros", "estes libros", "estas libros"], reponse: "estos libros" },
    { type: "ecoute", audio: "Ese chico es mi vecino.", traduction: "Ce garçon-là est mon voisin.", options: ["Ese chico es mi vecino.", "Aquel edificio es un museo.", "¿Qué es esto?"], reponse: "Ese chico es mi vecino." },
    { type: "traduction", sens: "fr-en", question: "Je préfère celui-ci.", reponses: ["Prefiero este. / Yo prefiero este. / Prefiero esta."] },
    { type: "ordre", question: "Moi, j'habite ici, et elle, là-bas.", mots: ["Yo", "vivo", "aquí", "y", "ella,", "allí."], reponses: ["Yo vivo aquí y ella, allí."] },
    { type: "dictee", audio: "¿Qué es esto?", traduction: "Qu'est-ce que c'est ?", reponses: ["¿Qué es esto?"] },
  ],
});
