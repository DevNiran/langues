Cours.lecon("neerlandais", {
  id: "a1-u01-l02",
  titre: "Hoe gaat het? Jij et u",
  objectifs: ["Demander comment ça va et répondre", "Choisir entre « jij » et « u »", "Renvoyer la question : en met jou?"],
  vocabulaire: [
    { id: "nl.hoe-gaat-het", en: "hoe gaat het?", fr: "comment ça va ?", note: "Avec tout le monde. « aa » = « a » long.", exemple: { en: "Hallo, Sanne, hoe gaat het?", fr: "Salut, Sanne, comment ça va ?" } },
    { id: "nl.hoe-gaat-het-met-je", en: "hoe gaat het met je?", fr: "comment vas-tu ?", note: "Avec « jij / je » : amis, collègues, la plupart des gens aux Pays-Bas.", exemple: { en: "Hoi, Daan, hoe gaat het met je?", fr: "Salut, Daan, comment vas-tu ?" } },
    { id: "nl.hoe-gaat-het-met-u", en: "hoe gaat het met u?", fr: "comment allez-vous ?", note: "Avec « u » : personnes âgées, cadre très formel.", exemple: { en: "Goedemorgen, mevrouw, hoe gaat het met u?", fr: "Bonjour, madame, comment allez-vous ?" } },
    { id: "nl.goed", en: "goed", fr: "bien", note: "« oe » = « ou » et le d final se dit t : « khout ».", exemple: { en: "Het gaat goed, dank je.", fr: "Ça va bien, merci." } },
    { id: "nl.heel-goed", en: "heel goed", fr: "très bien", exemple: { en: "Heel goed, dank je!", fr: "Très bien, merci !" } },
    { id: "nl.prima", en: "prima", fr: "très bien / parfait", note: "Très utilisé.", exemple: { en: "Prima, en met jou?", fr: "Très bien, et toi ?" } },
    { id: "nl.gaat-wel", en: "gaat wel", fr: "ça peut aller", exemple: { en: "Hoe gaat het? Gaat wel.", fr: "Comment ça va ? Ça peut aller." } },
    { id: "nl.niet-zo-goed", en: "niet zo goed", fr: "pas très bien", exemple: { en: "Het gaat niet zo goed.", fr: "Ça ne va pas très bien." } },
    { id: "nl.dank-je", en: "dank je", fr: "merci", note: "Avec « jij ». Avec « u » : « dank u ».", exemple: { en: "Goed, dank je.", fr: "Bien, merci." } },
    { id: "nl.en-met-jou", en: "en met jou?", fr: "et toi ?", note: "Mot à mot : « et avec toi ? ».", exemple: { en: "Goed, dank je. En met jou?", fr: "Bien, merci. Et toi ?" } },
    { id: "nl.en-met-u", en: "en met u?", fr: "et vous ?", exemple: { en: "Heel goed, dank u. En met u?", fr: "Très bien, merci. Et vous ?" } },
    { id: "nl.ook", en: "ook", fr: "aussi", note: "« oo » = « o » long : « ôk ».", exemple: { en: "Met mij ook goed.", fr: "Moi aussi, ça va bien." } },
  ],
  grammaire: `## Demander comment ça va
- *Hoe gaat het?* — Comment ça va ? (avec tout le monde)
- *Hoe gaat het met je?* — Comment vas-tu ? (jij / je)
- *Hoe gaat het met u?* — Comment allez-vous ? (u)

Pour répondre : *goed*, *heel goed*, *prima*, *gaat wel*, *niet zo goed*… puis on renvoie la question : *en met jou?* / *en met u?*

## Jij ou u ?
Aux Pays-Bas, on **tutoie très vite** : collègues, commerçants jeunes, même certains patrons. **U** est réservé aux personnes âgées, aux situations très formelles, ou pour marquer une distance. En Flandre, on vouvoie un peu plus.

| | Tutoiement | Vouvoiement |
|---|---|---|
| Comment vas-tu / allez-vous ? | *Hoe gaat het met je?* | *Hoe gaat het met u?* |
| Merci | *dank je* | *dank u* |
| Et toi / et vous ? | *en met jou?* | *en met u?* |

## Jij et je
**Je** est la forme faible de **jij** : on l'utilise quand on n'insiste pas. *Hoe gaat het met je?* (normal) — *En met jou?* (« et toi ? », on insiste : forme forte **jou**).

## Du plus mal au mieux
*niet zo goed* → *gaat wel* → *goed* → *heel goed* / *prima*`,
  exercices: [
    { type: "paires", paires: [["goed", "bien"], ["ook", "aussi"], ["gaat wel", "ça peut aller"], ["dank je", "merci"]] },
    { type: "qcm", question: "hoe gaat het?", audio: "hoe gaat het?", options: ["comment ça va ?", "comment tu t'appelles ?", "à demain"], reponse: "comment ça va ?" },
    { type: "qcm", consigne: "Vous saluez une dame de 80 ans. Que dites-vous ?", question: "Demander comment elle va", options: ["Hoe gaat het met u?", "Hoe gaat het met je?", "En met jou?"], reponse: "Hoe gaat het met u?", explication: "Avec une personne âgée, on vouvoie avec « u »." },
    { type: "traduction", sens: "fr-en", question: "Bien, merci. Et toi ?", reponses: ["Goed, dank je. En met jou?"] },
    { type: "traduction", sens: "en-fr", question: "Gaat wel, en met jou?", reponses: ["Ça peut aller, et toi ? / Bof, et toi ? / Comme ci, comme ça, et toi ?"] },
    { type: "ecoute", audio: "Heel goed, dank u. En met u?", traduction: "Très bien, merci. Et vous ?", options: ["Heel goed, dank u. En met u?", "Heel goed, dank je. En met jou?", "Niet zo goed. En met u?"], reponse: "Heel goed, dank u. En met u?" },
    { type: "trous", question: "Hoi, Daan, hoe gaat het met ___? (tutoiement)", indice: "toi", reponses: ["je / jou"] },
    { type: "ordre", question: "Ça va bien, merci.", mots: ["Het", "gaat", "goed,", "dank", "je."], reponses: ["Het gaat goed, dank je."] },
    { type: "traduction", sens: "fr-en", question: "Très bien, et toi ?", reponses: ["Prima, en met jou? / Heel goed, en met jou?"] },
    { type: "dictee", audio: "Met mij ook goed.", traduction: "Moi aussi, ça va bien.", reponses: ["Met mij ook goed."] },
    { type: "trous", question: "Goedemorgen, mevrouw, hoe gaat het met ___? (vouvoiement)", indice: "vous", reponses: ["u"] },
    { type: "qcm", consigne: "Aux Pays-Bas, avec un collègue de votre âge, on dit plutôt…", question: "Choisir", options: ["jij / je", "u"], reponse: "jij / je", explication: "Les Néerlandais tutoient très vite ; « u » est réservé aux personnes âgées ou aux situations très formelles." },
    { type: "traduction", sens: "fr-en", question: "Ça ne va pas très bien.", reponses: ["Het gaat niet zo goed."] },
    { type: "dictee", audio: "Goed, dank je. En met jou?", traduction: "Bien, merci. Et toi ?", reponses: ["Goed, dank je. En met jou?"] },
    { type: "traduction", sens: "en-fr", question: "Goedemorgen, mevrouw, hoe gaat het met u?", reponses: ["Bonjour, madame, comment allez-vous ?"] },
  ],
});
