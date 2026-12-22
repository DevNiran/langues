Cours.lecon("espagnol", {
  id: "c2-u01-l01",
  titre: "Humour et ironie",
  objectifs: ["Repérer l'ironie", "Comprendre un jeu de mots", "Saisir quelques références"],
  vocabulaire: [
    { id: "es.el-chiste", en: "el chiste", fr: "la blague", exemple: { en: "Me contó un chiste malísimo.", fr: "Il m'a raconté une blague très nulle." } },
    { id: "es.la-indirecta", en: "la indirecta", fr: "l'allusion / la pique", exemple: { en: "Creo que era una indirecta.", fr: "Je crois que c'était une pique." } },
    { id: "es.quijotesco", en: "quijotesco", fr: "digne de Don Quichotte", exemple: { en: "Es un proyecto quijotesco.", fr: "C'est un projet digne de Don Quichotte." } },
    { id: "es.la-siesta", en: "la siesta", fr: "la sieste", exemple: { en: "La siesta es sagrada.", fr: "La sieste est sacrée." } },
    { id: "es.menudo", en: "menudo", fr: "sacré / quel (ironique) / menu", exemple: { en: "¡Menuda sorpresa me has dado!", fr: "Quelle surprise tu m'as faite !" } },
    { id: "es.hacer-el-tonto", en: "hacer el tonto", fr: "faire l'idiot", exemple: { en: "Deja de hacer el tonto.", fr: "Arrête de faire l'idiot." } },
  ],
  grammaire: `## L'ironie passe par la grammaire
- ***Menudo** amigo eres.* — Tu parles d'un ami !
- ***Vaya** día.* — Quelle journée… (rarement un compliment)
- ***Como si** no lo supieras.* — Comme si tu ne le savais pas.
- *¡**Ni que** fuera rico!* — Comme si j'étais riche !

## Jeu de mots
*— ¿Qué hace una abeja en el gimnasio? — ¡**Zum-ba**!* (*zumba* : elle bourdonne, et la danse)

## Références
| Allusion | Origine |
|---|---|
| *luchar contra molinos* | Don Quichotte, se battre contre des moulins |
| *un donjuán* | Don Juan, un séducteur |
| *una celestina* | *La Celestina*, une entremetteuse |
| *realismo mágico* | García Márquez, *Cien años de soledad* |`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ¡Menudo amigo eres! »", options: ["reproche ironique", "compliment", "invitation"], reponse: "reproche ironique" },
    { type: "paires", paires: [["el chiste", "la blague"], ["la indirecta", "l'allusion / la pique"], ["quijotesco", "digne de Don Quichotte"], ["la siesta", "la sieste"], ["menudo", "sacré / quel (ironique) / menu"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« una indirecta »", options: ["une pique voilée", "une déviation", "une adresse"], reponse: "une pique voilée" },
    { type: "ordre", question: "Il m'a raconté une blague très nulle.", mots: ["Me", "contó", "un", "chiste", "malísimo."], reponses: ["Me contó un chiste malísimo."] },
    { type: "trous", question: "¡Ni que ___ (ser, yo) rico!", indice: "étais", reponses: ["fuera / fuese"] },
    { type: "dictee", audio: "Creo que era una indirecta.", traduction: "Je crois que c'était une pique.", reponses: ["Creo que era una indirecta."] },
    { type: "trous", question: "Luchar contra ___", indice: "moulins", reponses: ["molinos"] },
    { type: "ecoute", audio: "Es un proyecto quijotesco.", traduction: "C'est un projet digne de Don Quichotte.", options: ["Es un proyecto quijotesco.", "La siesta es sagrada.", "¡Menuda sorpresa me has dado!"], reponse: "Es un proyecto quijotesco." },
    { type: "traduction", sens: "fr-en", question: "Il m'a raconté une blague.", reponses: ["Me contó un chiste. / Me ha contado un chiste."] },
    { type: "ordre", question: "Arrête de faire l'idiot.", mots: ["Deja", "de", "hacer", "el", "tonto."], reponses: ["Deja de hacer el tonto."] },
    { type: "dictee", audio: "¡Menuda sorpresa me has dado!", traduction: "Quelle surprise tu m'as faite !", reponses: ["¡Menuda sorpresa me has dado!"] },
  ],
});
