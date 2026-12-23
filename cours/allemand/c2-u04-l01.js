Cours.lecon("allemand", {
  id: "c2-u04-l01",
  titre: "Wir gedenken der Opfer : le génitif soutenu",
  objectifs: ["Reconnaître les verbes à génitif", "Employer les génitifs figés", "Élever le registre"],
  vocabulaire: [
    { id: "de.gedenken", en: "gedenken", fr: "commémorer (+ génitif)", exemple: { en: "Wir gedenken der Opfer.", fr: "Nous rendons hommage aux victimes." } },
    { id: "de.sich-erfreuen", en: "sich erfreuen", fr: "jouir de (+ génitif)", exemple: { en: "Er erfreut sich bester Gesundheit.", fr: "Il jouit d'une excellente santé." } },
    { id: "de.eines-tages", en: "eines Tages", fr: "un jour", exemple: { en: "Eines Tages kommt sie zurück.", fr: "Un jour, elle reviendra." } },
    { id: "de.meines-wissens", en: "meines Wissens", fr: "à ma connaissance", exemple: { en: "Meines Wissens ist das richtig.", fr: "À ma connaissance, c'est exact." } },
    { id: "de.letzten-endes", en: "letzten Endes", fr: "en fin de compte", exemple: { en: "Letzten Endes hat er recht.", fr: "En fin de compte, il a raison." } },
    { id: "de.bedurfen", en: "bedürfen", fr: "nécessiter (+ génitif)", exemple: { en: "Das bedarf einer Erklärung.", fr: "Cela demande une explication." } },
  ],
  grammaire: `## Verbes à génitif
| Verbe | Exemple |
|---|---|
| *gedenken* | *der Toten gedenken* |
| *bedürfen* | *Das bedarf **einer Erklärung**.* |
| *sich erfreuen* | *sich großer Beliebtheit erfreuen* (être très apprécié) |
| *sich bedienen* | *sich **eines Tricks** bedienen* (recourir à une ruse) |

Dans la langue courante : *Das **braucht** eine Erklärung.*

## Au tribunal
*jemanden **des Mordes** anklagen* (accuser de meurtre), *beschuldigen, verdächtigen*

## Génitifs figés
*eines Tages, eines Nachts, meines Wissens, meines Erachtens* (à mon sens), *guten Mutes* (confiant), *letzten Endes, schweren Herzens* (le cœur lourd)

## Un adjectif + génitif
*sich **einer Sache bewusst** sein* — être conscient de quelque chose ; *der Mühe **wert*** — qui en vaut la peine`,
  exercices: [
    { type: "trous", question: "Wir gedenken ___ Opfer.", indice: "des (pluriel)", reponses: ["der"] },
    { type: "paires", paires: [["gedenken", "commémorer (+ génitif)"], ["sich erfreuen", "jouir de (+ génitif)"], ["eines Tages", "un jour"], ["meines Wissens", "à ma connaissance"], ["letzten Endes", "en fin de compte"]] },
    { type: "traduction", sens: "fr-en", question: "Un jour, elle reviendra.", reponses: ["Eines Tages kommt sie zurück. / Eines Tages wird sie zurückkommen."] },
    { type: "ordre", question: "Nous rendons hommage aux victimes.", mots: ["Wir", "gedenken", "der", "Opfer."], reponses: ["Wir gedenken der Opfer."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« meines Wissens »", options: ["à ma connaissance", "malgré moi", "par ma faute"], reponse: "à ma connaissance" },
    { type: "dictee", audio: "Er erfreut sich bester Gesundheit.", traduction: "Il jouit d'une excellente santé.", reponses: ["Er erfreut sich bester Gesundheit."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« schweren Herzens »", options: ["le cœur lourd", "avec un gros cœur malade", "de tout cœur"], reponse: "le cœur lourd" },
    { type: "ecoute", audio: "Eines Tages kommt sie zurück.", traduction: "Un jour, elle reviendra.", options: ["Eines Tages kommt sie zurück.", "Meines Wissens ist das richtig.", "Letzten Endes hat er recht."], reponse: "Eines Tages kommt sie zurück." },
    { type: "trous", question: "Das bedarf ___ Erklärung.", indice: "d'une", reponses: ["einer"] },
    { type: "ordre", question: "Cela demande une explication.", mots: ["Das", "bedarf", "einer", "Erklärung."], reponses: ["Das bedarf einer Erklärung."] },
    { type: "dictee", audio: "Letzten Endes hat er recht.", traduction: "En fin de compte, il a raison.", reponses: ["Letzten Endes hat er recht."] },
  ],
});
