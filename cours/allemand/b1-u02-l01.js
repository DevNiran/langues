Cours.lecon("allemand", {
  id: "b1-u02-l01",
  titre: "Das Auto des Mannes : le génitif",
  objectifs: ["Exprimer la possession", "Former le génitif", "Employer le -s des prénoms"],
  vocabulaire: [
    { id: "de.des-mannes", en: "des Mannes", fr: "de l'homme", exemple: { en: "Das Auto des Mannes ist rot.", fr: "La voiture de l'homme est rouge." } },
    { id: "de.der-frau", en: "der Frau", fr: "de la femme", exemple: { en: "Der Name der Frau ist Eva.", fr: "Le nom de la femme est Eva." } },
    { id: "de.das-ende", en: "das Ende", fr: "la fin", exemple: { en: "Am Ende des Jahres reisen wir.", fr: "À la fin de l'année, nous voyageons." } },
    { id: "de.annas-mutter", en: "Annas Mutter", fr: "la mère d'Anna", exemple: { en: "Annas Mutter ist Lehrerin.", fr: "La mère d'Anna est professeure." } },
    { id: "de.der-anfang", en: "der Anfang", fr: "le début", exemple: { en: "Am Anfang des Films regnet es.", fr: "Au début du film, il pleut." } },
    { id: "de.die-halfte", en: "die Hälfte", fr: "la moitié", exemple: { en: "Die Hälfte der Gäste ist schon da.", fr: "La moitié des invités est déjà là." } },
  ],
  grammaire: `## Les formes
| | Article | Nom |
|---|---|---|
| masculin | *des, eines* | + **-(e)s** : *des Mann**es*** |
| neutre | *des, eines* | + **-(e)s** : *des Kind**es*** |
| féminin | *der, einer* | rien : *der Frau* |
| pluriel | *der* | rien : *der Kinder* |

**-es** pour les mots courts, **-s** pour les longs : *des Tages*, *des Lehrers*.

## Les prénoms : -s sans apostrophe
*Paul**s** Auto, Anna**s** Mutter* — le possesseur vient **avant**.

## Avec un possessif
*das Auto **meines** Vaters, die Tasche **meiner** Schwester*

## À l'oral : von + datif
*das Auto **von meinem** Vater* s'entend partout.

## Les masculins faibles
Quelques masculins prennent **-(e)n** partout sauf au nominatif : *der Student → de**n**, de**m**, de**s** Student**en*** ; *der Junge, der Kollege, der Herr (Herrn), der Mensch*.`,
  exercices: [
    { type: "trous", question: "das Auto ___ Mannes", indice: "de l'", reponses: ["des"] },
    { type: "paires", paires: [["des Mannes", "de l'homme"], ["der Frau", "de la femme"], ["das Ende", "la fin"], ["Annas Mutter", "la mère d'Anna"], ["der Anfang", "le début"]] },
    { type: "trous", question: "der Name ___ Frau", indice: "de la", reponses: ["der"] },
    { type: "ordre", question: "La voiture de l'homme est rouge.", mots: ["Das", "Auto", "des", "Mannes", "ist", "rot."], reponses: ["Das Auto des Mannes ist rot."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« la voiture de Paul »", options: ["Pauls Auto", "Paul's Auto", "Auto Paul"], reponse: "Pauls Auto" },
    { type: "dictee", audio: "Der Name der Frau ist Eva.", traduction: "Le nom de la femme est Eva.", reponses: ["Der Name der Frau ist Eva."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« la voiture de mon père »", options: ["das Auto meines Vaters", "das Auto mein Vaters", "das Auto meiner Vater"], reponse: "das Auto meines Vaters" },
    { type: "ecoute", audio: "Am Ende des Jahres reisen wir.", traduction: "À la fin de l'année, nous voyageons.", options: ["Am Ende des Jahres reisen wir.", "Annas Mutter ist Lehrerin.", "Am Anfang des Films regnet es."], reponse: "Am Ende des Jahres reisen wir." },
    { type: "traduction", sens: "fr-en", question: "Au début du film, il pleut.", reponses: ["Am Anfang des Films regnet es."] },
    { type: "ordre", question: "La moitié des invités est déjà là.", mots: ["Die", "Hälfte", "der", "Gäste", "ist", "schon", "da."], reponses: ["Die Hälfte der Gäste ist schon da."] },
    { type: "dictee", audio: "Am Anfang des Films regnet es.", traduction: "Au début du film, il pleut.", reponses: ["Am Anfang des Films regnet es."] },
  ],
});
