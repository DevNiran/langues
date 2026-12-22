Cours.lecon("anglais", {
  id: "a2-u01-l02",
  titre: "Les verbes irréguliers (2)",
  objectifs: ["Retenir une deuxième série d'irréguliers", "Repérer ceux qui ne changent pas", "Éviter les confusions"],
  vocabulaire: [
    { id: "en.put", en: "put", fr: "a mis (put)", note: "Ne change pas.", exemple: { en: "I put the keys on the table.", fr: "J'ai mis les clés sur la table." } },
    { id: "en.cut", en: "cut", fr: "a coupé (cut)", note: "Ne change pas.", exemple: { en: "He cut the bread.", fr: "Il a coupé le pain." } },
    { id: "en.read", en: "read", fr: "a lu (read)", note: "Même écriture, mais prononcé « red » au passé.", exemple: { en: "I read this book last year.", fr: "J'ai lu ce livre l'année dernière." } },
    { id: "en.lost", en: "lost", fr: "a perdu (lose)", exemple: { en: "We lost the match.", fr: "Nous avons perdu le match." } },
    { id: "en.won", en: "won", fr: "a gagné (win)", exemple: { en: "Our team won the game.", fr: "Notre équipe a gagné le match." } },
    { id: "en.sent", en: "sent", fr: "a envoyé (send)", exemple: { en: "She sent me a message.", fr: "Elle m'a envoyé un message." } },
    { id: "en.spent", en: "spent", fr: "a dépensé / a passé (spend)", exemple: { en: "I spent two weeks in Italy.", fr: "J'ai passé deux semaines en Italie." } },
    { id: "en.heard", en: "heard", fr: "a entendu (hear)", note: "Se prononce « heurd ».", exemple: { en: "I heard a strange noise.", fr: "J'ai entendu un bruit étrange." } },
    { id: "en.paid", en: "paid", fr: "a payé (pay)", exemple: { en: "He paid for the meal.", fr: "Il a payé le repas." } },
    { id: "en.forgot", en: "forgot", fr: "a oublié (forget)", exemple: { en: "I forgot your name.", fr: "J'ai oublié ton nom." } },
  ],
  grammaire: `## Ceux qui ne changent pas
*put → put*, *cut → cut*, *cost → cost*, *hit → hit*, *let → let*. Le contexte donne le temps : *Yesterday, I **put**…*

## -d devient -t
*send → sent*, *spend → spent*, *build → built*

## À ne pas confondre
| Base | Passé | Sens |
|---|---|---|
| win | *won* | gagner (un match) |
| earn | *earned* | gagner (de l'argent) |
| lose | *lost* | perdre |
| feel | *felt* | sentir |
| fall | *fell* | tomber |

## Spend : du temps ou de l'argent
- *I spent ten euros.* — J'ai dépensé dix euros.
- *I spent the day at home.* — J'ai passé la journée à la maison.`,
  exercices: [
    { type: "trous", question: "She ___ (send) me a message.", indice: "envoyer", reponses: ["sent"] },
    { type: "paires", paires: [["put", "a mis (put)"], ["cut", "a coupé (cut)"], ["read", "a lu (read)"], ["lost", "a perdu (lose)"], ["won", "a gagné (win)"]] },
    { type: "trous", question: "We ___ (lose) the match.", indice: "perdre", reponses: ["lost"] },
    { type: "ordre", question: "J'ai mis les clés sur la table.", mots: ["I", "put", "the", "keys", "on", "the", "table."], reponses: ["I put the keys on the table."] },
    { type: "trous", question: "He ___ (pay) for the meal.", indice: "payer", reponses: ["paid"] },
    { type: "dictee", audio: "He cut the bread.", traduction: "Il a coupé le pain.", reponses: ["He cut the bread."] },
    { type: "traduction", sens: "fr-en", question: "J'ai oublié ton nom.", reponses: ["I forgot your name."] },
    { type: "ecoute", audio: "I read this book last year.", traduction: "J'ai lu ce livre l'année dernière.", options: ["I read this book last year.", "We lost the match.", "Our team won the game."], reponse: "I read this book last year." },
    { type: "traduction", sens: "fr-en", question: "J'ai passé la journée à la maison.", reponses: ["I spent the day at home."] },
    { type: "ordre", question: "J'ai oublié ton nom.", mots: ["I", "forgot", "your", "name."], reponses: ["I forgot your name."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Yesterday, I read a book. » : read se prononce…", options: ["comme « red »", "comme « rid »", "comme « raid »"], reponse: "comme « red »" },
    { type: "dictee", audio: "He paid for the meal.", traduction: "Il a payé le repas.", reponses: ["He paid for the meal."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il gagne 2 000 euros par mois. »", options: ["He earns 2,000 euros a month.", "He wins 2,000 euros a month.", "He won 2,000 euros a month."], reponse: "He earns 2,000 euros a month." },
  ],
});
