Cours.lecon("neerlandais", {
  id: "b2-u07-l01",
  titre: "Ermee, waarover, daarop",
  objectifs: ["Remplacer « avec ça, dont, sur quoi »", "Couper le mot en deux", "Annoncer une phrase"],
  vocabulaire: [
    { id: "nl.ermee", en: "ermee", fr: "avec (cela)", exemple: { en: "Wat ga je ermee doen?", fr: "Qu'est-ce que tu vas en faire ?" } },
    { id: "nl.waarover", en: "waarover", fr: "dont, à propos de quoi", exemple: { en: "Waarover praten jullie?", fr: "De quoi parlez-vous ?" } },
    { id: "nl.daarvoor", en: "daarvoor", fr: "pour cela", exemple: { en: "Daarvoor heb ik geen tijd.", fr: "Je n'ai pas le temps pour ça." } },
    { id: "nl.waar-over", en: "waar … over", fr: "dont", exemple: { en: "Het boek waar ik over sprak, is uitverkocht.", fr: "Le livre dont je parlais est épuisé." } },
    { id: "nl.ervan-houden", en: "ervan houden", fr: "aimer (cela)", exemple: { en: "Ik hou ervan om te reizen.", fr: "J'aime voyager." } },
    { id: "nl.eraan-denken", en: "eraan denken", fr: "y penser", exemple: { en: "Denk eraan de deur te sluiten.", fr: "Pense à fermer la porte." } },
  ],
  grammaire: `## La règle
Préposition + chose → **er / daar / waar / hier + préposition**. Pour une **personne**, on garde le pronom.
| Personne | Chose |
|---|---|
| *Ik praat **met hem**.* | *Ik schrijf **ermee**.* |
| ***Met wie** praat je?* | ***Waarmee** schrijf je?* |
| *de man **met wie** ik praat* | *de pen **waarmee** ik schrijf* |

*Met* devient *mee*, *tot* devient *toe* : *waar**mee**, daar**toe***.

## Couper en deux
C'est la tournure la plus naturelle à l'oral :
- ***Waar** praten jullie **over**?*
- *Ik heb **er** niet **aan** gedacht.*
- *Het huis **waar** ik **in** woon.*

## Annoncer une phrase
- *Ik reken **erop dat** je komt.* — Je compte sur ta venue.
- *Het hangt **ervan af of** het regent.* — Ça dépend s'il pleut.
- *Ik ben **ervan** overtuigd **dat**…* — Je suis convaincu que…

## Er, cinq emplois
| Emploi | Exemple |
|---|---|
| il y a | ***Er** is een probleem.* |
| lieu | *Ik ben **er** nooit geweest.* |
| quantité | *Ik heb **er** drie.* |
| avec préposition | *Ik denk **er** vaak aan.* |
| passif sans sujet | ***Er** wordt gebeld.* On sonne. |`,
  exercices: [
    { type: "trous", question: "___ schrijf je? Met een pen.", indice: "avec quoi", reponses: ["Waarmee"] },
    { type: "paires", paires: [["ermee", "avec (cela)"], ["waarover", "dont, à propos de quoi"], ["daarvoor", "pour cela"], ["waar … over", "dont"], ["ervan houden", "aimer (cela)"]] },
    { type: "trous", question: "Het hangt ___ af of het regent.", indice: "de cela", reponses: ["ervan"] },
    { type: "ordre", question: "Qu'est-ce que tu vas en faire ?", mots: ["Wat", "ga", "je", "ermee", "doen?"], reponses: ["Wat ga je ermee doen?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« l'homme avec qui je parle »", options: ["de man met wie ik praat", "de man waarmee wie ik praat", "de man met waar ik praat"], reponse: "de man met wie ik praat" },
    { type: "dictee", audio: "Waarover praten jullie?", traduction: "De quoi parlez-vous ?", reponses: ["Waarover praten jullie?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'en ai trois. »", options: ["Ik heb er drie.", "Ik heb het drie.", "Ik heb drie daar."], reponse: "Ik heb er drie." },
    { type: "ecoute", audio: "Daarvoor heb ik geen tijd.", traduction: "Je n'ai pas le temps pour ça.", options: ["Daarvoor heb ik geen tijd.", "Het boek waar ik over sprak, is uitverkocht.", "Ik hou ervan om te reizen."], reponse: "Daarvoor heb ik geen tijd." },
    { type: "traduction", sens: "fr-en", question: "De quoi parlez-vous ? (à plusieurs amis)", reponses: ["Waar praten jullie over? / Waarover praten jullie? / Waar hebben jullie het over?"] },
    { type: "ordre", question: "Pense à fermer la porte.", mots: ["Denk", "eraan", "de", "deur", "te", "sluiten."], reponses: ["Denk eraan de deur te sluiten."] },
    { type: "dictee", audio: "Ik hou ervan om te reizen.", traduction: "J'aime voyager.", reponses: ["Ik hou ervan om te reizen."] },
  ],
});
