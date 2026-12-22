Cours.lecon("espagnol", {
  id: "a1-u08-l01",
  titre: "Me gusta, me gustan",
  objectifs: ["Dire ce qu'on aime", "Choisir gusta ou gustan", "Dire « moi aussi »"],
  vocabulaire: [
    { id: "es.me-gusta", en: "me gusta", fr: "j'aime (+ singulier ou verbe)", exemple: { en: "Me gusta el chocolate.", fr: "J'aime le chocolat." } },
    { id: "es.me-gustan", en: "me gustan", fr: "j'aime (+ pluriel)", exemple: { en: "Me gustan los gatos.", fr: "J'aime les chats." } },
    { id: "es.me-encanta", en: "me encanta", fr: "j'adore", note: "Pas de « mucho » avec encantar.", exemple: { en: "Me encanta esta canción.", fr: "J'adore cette chanson." } },
    { id: "es.a-mi-tambien", en: "a mí también", fr: "moi aussi", exemple: { en: "A mí también me gusta.", fr: "Moi aussi, j'aime ça." } },
    { id: "es.a-mi-tampoco", en: "a mí tampoco", fr: "moi non plus", exemple: { en: "A mí tampoco me gusta.", fr: "Moi non plus, je n'aime pas ça." } },
    { id: "es.bailar", en: "bailar", fr: "danser", exemple: { en: "¿Te gusta bailar salsa?", fr: "Tu aimes danser la salsa ?" } },
  ],
  grammaire: `## « Le chocolat me plaît »
*Gustar* fonctionne comme **plaire** : la chose aimée est le sujet.
| À qui ? | Verbe | Quoi ? |
|---|---|---|
| *me, te, le* | *gusta* | *el café*, *leer* |
| *nos, os, les* | *gustan* | *los perros* |

## Préciser la personne
***A Ana** le gusta el té.* — *A mí no me gusta.*

## Moi aussi, moi non plus
*Me gusta. — A mí **también**.* / *No me gusta. — A mí **tampoco**.*

## Aimer une personne
*Te **quiero**.* — Je t'aime. *Me gustas* = tu me plais.`,
  exercices: [
    { type: "trous", question: "Me ___ los perros.", indice: "aime, pluriel", reponses: ["gustan"] },
    { type: "paires", paires: [["me gusta", "j'aime (+ singulier ou verbe)"], ["me gustan", "j'aime (+ pluriel)"], ["me encanta", "j'adore"], ["a mí también", "moi aussi"], ["a mí tampoco", "moi non plus"]] },
    { type: "trous", question: "A Luis ___ gusta el fútbol.", indice: "lui", reponses: ["le"] },
    { type: "ordre", question: "J'aime le chocolat.", mots: ["Me", "gusta", "el", "chocolate."], reponses: ["Me gusta el chocolate."] },
    { type: "traduction", sens: "fr-en", question: "J'aime lire.", reponses: ["Me gusta leer."] },
    { type: "dictee", audio: "Me gustan los gatos.", traduction: "J'aime les chats.", reponses: ["Me gustan los gatos."] },
    { type: "traduction", sens: "fr-en", question: "Je n'aime pas le café.", reponses: ["No me gusta el café."] },
    { type: "ecoute", audio: "Me encanta esta canción.", traduction: "J'adore cette chanson.", options: ["Me encanta esta canción.", "A mí también me gusta.", "A mí tampoco me gusta."], reponse: "Me encanta esta canción." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Moi non plus. »", options: ["A mí tampoco.", "A mí también no.", "Yo no gusto."], reponse: "A mí tampoco." },
    { type: "ordre", question: "Tu aimes danser la salsa ?", mots: ["¿Te", "gusta", "bailar", "salsa?"], reponses: ["¿Te gusta bailar salsa?"] },
    { type: "dictee", audio: "A mí tampoco me gusta.", traduction: "Moi non plus, je n'aime pas ça.", reponses: ["A mí tampoco me gusta."] },
  ],
});
