Cours.lecon("allemand", {
  id: "b1-u02-l01",
  titre: "Le génitif",
  objectifs: ["Exprimer la possession", "Former le génitif", "Employer wegen, trotz, während"],
  vocabulaire: [
    { id: "de.des-mannes", en: "des Mannes", fr: "de l'homme", exemple: { en: "Das Auto des Mannes ist rot.", fr: "La voiture de l'homme est rouge." } },
    { id: "de.der-frau", en: "der Frau", fr: "de la femme", exemple: { en: "Der Name der Frau ist Eva.", fr: "Le nom de la femme est Eva." } },
    { id: "de.wegen", en: "wegen", fr: "à cause de", exemple: { en: "Wegen des Regens bleiben wir hier.", fr: "À cause de la pluie, nous restons ici." } },
    { id: "de.trotz", en: "trotz", fr: "malgré", exemple: { en: "Trotz der Kälte geht er spazieren.", fr: "Malgré le froid, il se promène." } },
    { id: "de.wahrend", en: "während", fr: "pendant", exemple: { en: "Während des Essens spricht niemand.", fr: "Pendant le repas, personne ne parle." } },
    { id: "de.das-ende", en: "das Ende", fr: "la fin", exemple: { en: "Am Ende des Jahres reisen wir.", fr: "À la fin de l'année, nous voyageons." } },
  ],
  grammaire: `## Les formes
| | Article | Nom |
|---|---|---|
| masculin | *des, eines* | + **-(e)s** : *des Mann**es*** |
| neutre | *des, eines* | + **-(e)s** : *des Kind**es*** |
| féminin | *der, einer* | rien : *der Frau* |
| pluriel | *der* | rien : *der Kinder* |

## Les noms propres : -s sans apostrophe
*Paul**s** Auto, Anna**s** Mutter* — le possesseur vient **avant**.

## Avec le génitif
***wegen, trotz, während, statt*** (au lieu de)

## À l'oral
On remplace souvent par *von* + datif : *das Auto **von** dem Mann*. Et *wegen **dem** Regen* s'entend partout, même si l'écrit préfère *des Regens*.`,
  exercices: [
    { type: "trous", question: "das Auto ___ Mannes", indice: "de l'", reponses: ["des"] },
    { type: "paires", paires: [["des Mannes", "de l'homme"], ["der Frau", "de la femme"], ["wegen", "à cause de"], ["trotz", "malgré"], ["während", "pendant"]] },
    { type: "trous", question: "der Name ___ Frau", indice: "de la", reponses: ["der"] },
    { type: "ordre", question: "La voiture de l'homme est rouge.", mots: ["Das", "Auto", "des", "Mannes", "ist", "rot."], reponses: ["Das Auto des Mannes ist rot."] },
    { type: "trous", question: "___ der Kälte geht er spazieren.", indice: "malgré", reponses: ["Trotz"] },
    { type: "dictee", audio: "Der Name der Frau ist Eva.", traduction: "Le nom de la femme est Eva.", reponses: ["Der Name der Frau ist Eva."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« la voiture de Paul »", options: ["Pauls Auto", "Paul's Auto", "Auto Paul"], reponse: "Pauls Auto" },
    { type: "ecoute", audio: "Wegen des Regens bleiben wir hier.", traduction: "À cause de la pluie, nous restons ici.", options: ["Wegen des Regens bleiben wir hier.", "Trotz der Kälte geht er spazieren.", "Während des Essens spricht niemand."], reponse: "Wegen des Regens bleiben wir hier." },
    { type: "traduction", sens: "fr-en", question: "À cause de la pluie, je reste ici.", reponses: ["Wegen des Regens bleibe ich hier. / Ich bleibe wegen des Regens hier. / Wegen dem Regen bleibe ich hier."] },
    { type: "ordre", question: "À la fin de l'année, nous voyageons.", mots: ["Am", "Ende", "des", "Jahres", "reisen", "wir."], reponses: ["Am Ende des Jahres reisen wir."] },
    { type: "dictee", audio: "Während des Essens spricht niemand.", traduction: "Pendant le repas, personne ne parle.", reponses: ["Während des Essens spricht niemand."] },
  ],
});
