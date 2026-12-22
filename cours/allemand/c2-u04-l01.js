Cours.lecon("allemand", {
  id: "c2-u04-l01",
  titre: "Les derniers détails",
  objectifs: ["Goûter le génitif littéraire", "Combiner les particules", "Soigner les derniers détails"],
  vocabulaire: [
    { id: "de.gedenken", en: "gedenken", fr: "commémorer (+ génitif)", exemple: { en: "Wir gedenken der Opfer.", fr: "Nous rendons hommage aux victimes." } },
    { id: "de.sich-erfreuen", en: "sich erfreuen", fr: "jouir de (+ génitif)", exemple: { en: "Er erfreut sich bester Gesundheit.", fr: "Il jouit d'une excellente santé." } },
    { id: "de.eines-tages", en: "eines Tages", fr: "un jour", exemple: { en: "Eines Tages kommt sie zurück.", fr: "Un jour, elle reviendra." } },
    { id: "de.meines-wissens", en: "meines Wissens", fr: "à ma connaissance", exemple: { en: "Meines Wissens ist das richtig.", fr: "À ma connaissance, c'est exact." } },
    { id: "de.anscheinend", en: "anscheinend", fr: "apparemment", exemple: { en: "Anscheinend hat er es vergessen.", fr: "Apparemment, il l'a oublié." } },
    { id: "de.scheinbar", en: "scheinbar", fr: "en apparence (seulement)", exemple: { en: "Das Problem ist nur scheinbar einfach.", fr: "Le problème n'est simple qu'en apparence." } },
  ],
  grammaire: `## Verbes à génitif
*gedenken, sich erfreuen, bedürfen, sich bedienen* : *Das bedarf **einer Erklärung**.* — Cela demande une explication.

## Génitifs figés
*eines Tages, meines Wissens, guten Mutes* (confiant), *letzten Endes* (en fin de compte)

## Combiner les particules
| Phrase | Effet |
|---|---|
| *Komm **doch mal** vorbei!* | invitation chaleureuse |
| *Das ist **ja wohl** ein Witz!* | indignation |
| *Das ist **doch wohl** klar.* | évidence appuyée |
| *Er wird **schon noch** kommen.* | on rassure |

## Fines distinctions
- *anscheinend* (c'est probable) / *scheinbar* (c'est faux)
- *dasselbe* (le même objet) / *das gleiche* (un objet identique)
- *seit* (depuis) / *seid* (vous êtes)
- *das* (article, pronom) / *dass* (conjonction) : si l'on peut dire *dieses, welches*, un seul **s**`,
  exercices: [
    { type: "trous", question: "Ich weiß, ___ er kommt. (das / dass)", indice: "que", reponses: ["dass"] },
    { type: "paires", paires: [["gedenken", "commémorer (+ génitif)"], ["sich erfreuen", "jouir de (+ génitif)"], ["eines Tages", "un jour"], ["meines Wissens", "à ma connaissance"], ["anscheinend", "apparemment"]] },
    { type: "trous", question: "Das Buch, ___ ich lese (das / dass)", indice: "que", reponses: ["das"] },
    { type: "ordre", question: "Nous rendons hommage aux victimes.", mots: ["Wir", "gedenken", "der", "Opfer."], reponses: ["Wir gedenken der Opfer."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Das ist ja wohl ein Witz! » exprime", options: ["l'indignation", "l'amusement", "la tristesse"], reponse: "l'indignation" },
    { type: "dictee", audio: "Er erfreut sich bester Gesundheit.", traduction: "Il jouit d'une excellente santé.", reponses: ["Er erfreut sich bester Gesundheit."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Il semble malade, et il l'est sans doute :", options: ["Er ist anscheinend krank.", "Er ist scheinbar krank.", "Er ist schön krank."], reponse: "Er ist anscheinend krank." },
    { type: "ecoute", audio: "Eines Tages kommt sie zurück.", traduction: "Un jour, elle reviendra.", options: ["Eines Tages kommt sie zurück.", "Meines Wissens ist das richtig.", "Anscheinend hat er es vergessen."], reponse: "Eines Tages kommt sie zurück." },
    { type: "trous", question: "Wir gedenken ___ Opfer.", indice: "des (pluriel)", reponses: ["der"] },
    { type: "ordre", question: "Le problème n'est simple qu'en apparence.", mots: ["Das", "Problem", "ist", "nur", "scheinbar", "einfach."], reponses: ["Das Problem ist nur scheinbar einfach."] },
    { type: "traduction", sens: "fr-en", question: "Un jour, elle reviendra.", reponses: ["Eines Tages kommt sie zurück. / Eines Tages wird sie zurückkommen."] },
    { type: "dictee", audio: "Anscheinend hat er es vergessen.", traduction: "Apparemment, il l'a oublié.", reponses: ["Anscheinend hat er es vergessen."] },
  ],
});
