Cours.lecon("russe", {
  id: "a2-u03-l01",
  titre: "Делать et сделать : deux verbes pour un",
  objectifs: ["Comprendre l'idée d'aspect", "Reconnaître les paires", "Choisir au passé"],
  vocabulaire: [
    { id: "ru.delat-a2-u03-l01", en: "делать", fr: "faire (processus)", exemple: { en: "Что ты делал вчера?", fr: "Qu'as-tu fait hier ?" } },
    { id: "ru.sdelat", en: "сделать", fr: "faire (résultat)", exemple: { en: "Я всё сделал.", fr: "J'ai tout fait." } },
    { id: "ru.prochitat", en: "прочитать", fr: "lire (jusqu'au bout)", exemple: { en: "Я прочитал эту книгу.", fr: "J'ai fini ce livre." } },
    { id: "ru.napisat", en: "написать", fr: "écrire (terminer)", exemple: { en: "Она написала письмо.", fr: "Elle a écrit la lettre." } },
    { id: "ru.kazhdyy-den", en: "каждый день", fr: "chaque jour", exemple: { en: "Он звонил каждый день.", fr: "Il appelait chaque jour." } },
    { id: "ru.nakonets", en: "наконец", fr: "enfin", exemple: { en: "Наконец он позвонил!", fr: "Il a enfin appelé !" } },
  ],
  grammaire: `## Presque chaque verbe a deux formes
| Imperfectif | Perfectif |
|---|---|
| le **déroulement** | le **résultat** |
| action en cours, habitude | action unique, achevée |
| *Я **читал** весь день.* | *Я **прочитал** книгу.* |
| je lisais | je l'ai finie |

## Comment se forme la paire
| Moyen | Exemples |
|---|---|
| préfixe | *делать → **с**делать, писать → **на**писать, читать → **про**читать* |
| suffixe | *решать → реш**и**ть, покупать → куп**и**ть* |
| autre mot | *говорить → **сказать**, брать → **взять*** |

## Les indices
- imperfectif : *каждый день, всегда, часто, долго, весь день*
- perfectif : *вдруг* (soudain), *наконец, уже, сразу* (aussitôt)

## Rapport avec le français
Imparfait ≈ imperfectif, passé composé ≈ perfectif : une bonne **première** approximation.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai fini le livre. »", options: ["Я прочитал книгу.", "Я читал книгу.", "Я читаю книгу."], reponse: "Я прочитал книгу." },
    { type: "paires", paires: [["делать", "faire (processus)"], ["сделать", "faire (résultat)"], ["прочитать", "lire (jusqu'au bout)"], ["написать", "écrire (terminer)"], ["каждый день", "chaque jour"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Avec « каждый день »", options: ["imperfectif", "perfectif", "les deux"], reponse: "imperfectif" },
    { type: "ordre", question: "Qu'as-tu fait hier ?", mots: ["Что", "ты", "делал", "вчера?"], reponses: ["Что ты делал вчера?"] },
    { type: "trous", question: "Он ___ (звонить) каждый день.", indice: "appelait", reponses: ["звонил"] },
    { type: "dictee", audio: "Я всё сделал.", traduction: "J'ai tout fait.", reponses: ["Я всё сделал."] },
    { type: "trous", question: "Она наконец ___ (написать) письмо.", indice: "a écrit", reponses: ["написала"] },
    { type: "ecoute", audio: "Я прочитал эту книгу.", traduction: "J'ai fini ce livre.", options: ["Я прочитал эту книгу.", "Она написала письмо.", "Он звонил каждый день."], reponse: "Я прочитал эту книгу." },
    { type: "traduction", sens: "fr-en", question: "J'ai tout fait.", reponses: ["Я всё сделал. / Я всё сделала."] },
    { type: "ordre", question: "Il a enfin appelé !", mots: ["Наконец", "он", "позвонил!"], reponses: ["Наконец он позвонил!"] },
    { type: "dictee", audio: "Он звонил каждый день.", traduction: "Il appelait chaque jour.", reponses: ["Он звонил каждый день."] },
  ],
});
