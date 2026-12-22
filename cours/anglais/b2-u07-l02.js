Cours.lecon("anglais", {
  id: "b2-u07-l02",
  titre: "Verbes à particule : niveau avancé",
  objectifs: ["Ajouter dix verbes à particule", "Reconnaître plusieurs sens", "Les utiliser au travail et entre amis"],
  vocabulaire: [
    { id: "en.bring-up", en: "bring up", fr: "aborder (un sujet) / élever", exemple: { en: "She brought up an important point.", fr: "Elle a soulevé un point important." } },
    { id: "en.turn-down", en: "turn down", fr: "refuser / baisser (le son)", exemple: { en: "He turned down the job offer.", fr: "Il a refusé l'offre d'emploi." } },
    { id: "en.get-over", en: "get over", fr: "se remettre de", exemple: { en: "It took me months to get over it.", fr: "J'ai mis des mois à m'en remettre." } },
    { id: "en.point-out", en: "point out", fr: "faire remarquer", exemple: { en: "I'd like to point out one thing.", fr: "Je voudrais faire remarquer une chose." } },
    { id: "en.look-into", en: "look into", fr: "se pencher sur / examiner", exemple: { en: "We'll look into the problem.", fr: "Nous allons examiner le problème." } },
    { id: "en.fall-out", en: "fall out", fr: "se brouiller", exemple: { en: "They fell out over money.", fr: "Ils se sont brouillés pour une histoire d'argent." } },
    { id: "en.make-up", en: "make up", fr: "inventer / se réconcilier", exemple: { en: "He made up a stupid excuse.", fr: "Il a inventé une excuse stupide." } },
    { id: "en.take-on", en: "take on", fr: "accepter (une tâche) / embaucher", exemple: { en: "I can't take on more work.", fr: "Je ne peux pas accepter plus de travail." } },
    { id: "en.back-up", en: "back up", fr: "soutenir / sauvegarder", exemple: { en: "Always back up your files.", fr: "Sauvegarde toujours tes fichiers." } },
    { id: "en.get-away-with", en: "get away with", fr: "s'en tirer impunément", exemple: { en: "You won't get away with it!", fr: "Tu ne t'en tireras pas comme ça !" } },
  ],
  grammaire: `## Un verbe, plusieurs vies
| Verbe | Sens 1 | Sens 2 |
|---|---|---|
| *make up* | inventer | se réconcilier |
| *turn down* | refuser | baisser le volume |
| *bring up* | aborder | élever un enfant |
| *take on* | embaucher | se charger de |
| *work out* | résoudre | faire du sport |

C'est l'**objet** qui guide : on *turn down* une offre… ou la musique.

## Ils deviennent des noms
- *a **breakdown*** — une panne
- *a **backup*** — une sauvegarde
- *a **makeover*** — un relooking
- *a **drawback*** — un inconvénient

L'accent passe alors sur le **premier** élément : *a BACKup*, mais *to back UP*.

## Comment les apprendre
Une phrase personnelle par verbe, plutôt qu'une longue liste de *get*.`,
  exercices: [
    { type: "trous", question: "He turned ___ the job offer.", indice: "refuser", reponses: ["down"] },
    { type: "paires", paires: [["bring up", "aborder (un sujet) / élever"], ["turn down", "refuser / baisser (le son)"], ["get over", "se remettre de"], ["point out", "faire remarquer"], ["look into", "se pencher sur / examiner"]] },
    { type: "trous", question: "It took me months to get ___ it.", indice: "se remettre", reponses: ["over"] },
    { type: "ordre", question: "Elle a soulevé un point important.", mots: ["She", "brought", "up", "an", "important", "point."], reponses: ["She brought up an important point."] },
    { type: "trous", question: "We'll look ___ the problem.", indice: "examiner", reponses: ["into"] },
    { type: "dictee", audio: "He turned down the job offer.", traduction: "Il a refusé l'offre d'emploi.", reponses: ["He turned down the job offer."] },
    { type: "traduction", sens: "fr-en", question: "Il a inventé une excuse.", reponses: ["He made up an excuse."] },
    { type: "ecoute", audio: "It took me months to get over it.", traduction: "J'ai mis des mois à m'en remettre.", options: ["It took me months to get over it.", "I'd like to point out one thing.", "We'll look into the problem."], reponse: "It took me months to get over it." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Baisse la musique ! »", options: ["Turn down the music!", "Fall down the music!", "Get down the music!"], reponse: "Turn down the music!" },
    { type: "ordre", question: "Tu ne t'en tireras pas comme ça !", mots: ["You", "won't", "get", "away", "with", "it!"], reponses: ["You won't get away with it!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« They fell out. »", options: ["Ils se sont brouillés.", "Ils sont tombés amoureux.", "Ils sont sortis."], reponse: "Ils se sont brouillés." },
    { type: "dictee", audio: "Always back up your files.", traduction: "Sauvegarde toujours tes fichiers.", reponses: ["Always back up your files."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« a backup »", options: ["une sauvegarde", "un dossier de chaise", "une marche arrière"], reponse: "une sauvegarde" },
  ],
});
