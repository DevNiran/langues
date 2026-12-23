Cours.lecon("italien", {
  id: "a1-u02-l06",
  titre: "Les adjectifs : rosso, grande",
  objectifs: ["Accorder l'adjectif", "Le placer après le nom", "Employer bello et buono"],
  vocabulaire: [
    { id: "it.rosso", en: "rosso", fr: "rouge", exemple: { en: "Le scarpe rosse sono belle.", fr: "Les chaussures rouges sont belles." } },
    { id: "it.grande", en: "grande", fr: "grand", exemple: { en: "Abbiamo due grandi finestre.", fr: "Nous avons deux grandes fenêtres." } },
    { id: "it.piccolo", en: "piccolo", fr: "petit", exemple: { en: "La mia stanza è piccola.", fr: "Ma chambre est petite." } },
    { id: "it.nuovo", en: "nuovo", fr: "nouveau / neuf", exemple: { en: "Marta ha una macchina nuova.", fr: "Marta a une voiture neuve." } },
    { id: "it.facile", en: "facile", fr: "facile", exemple: { en: "Questi esercizi sono facili.", fr: "Ces exercices sont faciles." } },
    { id: "it.bello", en: "bello", fr: "beau", note: "Devant un nom, bello change comme l'article : bel, bello, bell'.", exemple: { en: "Che bel posto!", fr: "Quel bel endroit !" } },
  ],
  grammaire: `## Deux familles
| | m. sing. | f. sing. | m. plur. | f. plur. |
|---|---|---|---|---|
| en **-o** | *rosso* | *rossa* | *rossi* | *rosse* |
| en **-e** | *grande* | *grande* | *grandi* | *grandi* |

L'adjectif s'accorde avec le nom, mais les deux terminaisons ne sont pas toujours pareilles : *la not**te** ner**a***, *i libr**i** grand**i***.

## La place
Le plus souvent **après** le nom : *una casa **rossa**, un vino **italiano***. Quelques adjectifs courts passent devant : *bello, buono, grande, piccolo, vecchio*.

## Bello devant un nom
*un **bel** libro, un **bello** zaino, un **bell'**albero, una **bella** casa ; i **bei** libri, i **begli** alberi, le **belle** case* : exactement les terminaisons de l'article.

## Les couleurs
*bianco, nero, rosso, giallo, verde, grigio* s'accordent. ***blu, rosa, viola*** ne changent jamais : *le scarpe **blu***.`,
  exercices: [
    { type: "trous", question: "Le scarpe ross___ sono belle.", indice: "terminaison", reponses: ["e"] },
    { type: "paires", paires: [["rosso", "rouge"], ["grande", "grand"], ["piccolo", "petit"], ["nuovo", "nouveau / neuf"], ["facile", "facile"]] },
    { type: "trous", question: "Due finestre grand___", indice: "terminaison", reponses: ["i"] },
    { type: "ordre", question: "Les chaussures rouges sont belles.", mots: ["Le", "scarpe", "rosse", "sono", "belle."], reponses: ["Le scarpe rosse sono belle."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« les chaussures bleues »", options: ["le scarpe blu", "le scarpe blue", "le scarpe bli"], reponse: "le scarpe blu" },
    { type: "dictee", audio: "Abbiamo due grandi finestre.", traduction: "Nous avons deux grandes fenêtres.", reponses: ["Abbiamo due grandi finestre."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« un bel arbre »", options: ["un bell'albero", "un bello albero", "un bel albero"], reponse: "un bell'albero" },
    { type: "ecoute", audio: "La mia stanza è piccola.", traduction: "Ma chambre est petite.", options: ["La mia stanza è piccola.", "Marta ha una macchina nuova.", "Questi esercizi sono facili."], reponse: "La mia stanza è piccola." },
    { type: "traduction", sens: "fr-en", question: "La maison est petite.", reponses: ["La casa è piccola."] },
    { type: "ordre", question: "Quel bel endroit !", mots: ["Che", "bel", "posto!"], reponses: ["Che bel posto!"] },
    { type: "traduction", sens: "fr-en", question: "Les exercices sont faciles.", reponses: ["Gli esercizi sono facili."] },
    { type: "dictee", audio: "Questi esercizi sono facili.", traduction: "Ces exercices sont faciles.", reponses: ["Questi esercizi sono facili."] },
  ],
});
