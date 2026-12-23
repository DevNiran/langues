Cours.lecon("neerlandais", {
  id: "a1-u03-l02",
  titre: "Les nombres de 20 à 1000",
  objectifs: ["Compter jusqu'à 100", "Lire les nombres à l'envers", "Lire les centaines"],
  vocabulaire: [
    { id: "nl.eenentwintig", en: "eenentwintig", fr: "vingt et un", exemple: { en: "Dat is eenentwintig euro.", fr: "Ça fait vingt et un euros." } },
    { id: "nl.vijftig", en: "vijftig", fr: "cinquante", exemple: { en: "Er zijn vijftig stoelen.", fr: "Il y a cinquante chaises." } },
    { id: "nl.honderd", en: "honderd", fr: "cent", exemple: { en: "Dat kost honderd euro.", fr: "Ça coûte cent euros." } },
    { id: "nl.tachtig", en: "tachtig", fr: "quatre-vingts", note: "Avec un t devant !", exemple: { en: "Mijn oma woont op nummer tachtig.", fr: "Ma grand-mère habite au numéro quatre-vingts." } },
    { id: "nl.duizend", en: "duizend", fr: "mille", exemple: { en: "Hier wonen duizend mensen.", fr: "Mille personnes habitent ici." } },
    { id: "nl.het-getal", en: "het getal", fr: "le nombre", exemple: { en: "Dat is een groot getal.", fr: "C'est un grand nombre." } },
  ],
  grammaire: `## Les dizaines
| | | |
|---|---|---|
| 20 *twintig* | 50 *vijftig* | 80 ***t**achtig* |
| 30 *dertig* | 60 *zestig* | 90 *negentig* |
| 40 *veertig* | 70 *zeventig* | 100 *honderd* |

## À l'envers
L'unité d'abord, le tout attaché :
- 24 = *vier**en**twintig*
- 45 = *vijf**en**veertig*
- 22 = *twee**ën**twintig*, 33 = *drie**ën**dertig* (tréma après -e)

## Au-delà de cent
| | |
|---|---|
| 105 | *honderdvijf* |
| 250 | *tweehonderdvijftig* |
| 1000 | *duizend* |
| 3400 | *vierendertighonderd* (34 cents) |

## Les années
*1985 = negentien vijfentachtig* ; *2026 = tweeduizend zesentwintig*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "45", options: ["vijfenveertig", "vierenvijftig", "veertigvijf"], reponse: "vijfenveertig" },
    { type: "paires", paires: [["eenentwintig", "vingt et un"], ["vijftig", "cinquante"], ["honderd", "cent"], ["tachtig", "quatre-vingts"], ["duizend", "mille"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "80", options: ["tachtig", "achttig", "achtig"], reponse: "tachtig" },
    { type: "ordre", question: "Ça fait vingt et un euros.", mots: ["Dat", "is", "eenentwintig", "euro."], reponses: ["Dat is eenentwintig euro."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "250", options: ["tweehonderdvijftig", "tweehonderdvijftien", "vijfentwintig"], reponse: "tweehonderdvijftig" },
    { type: "dictee", audio: "Er zijn vijftig stoelen.", traduction: "Il y a cinquante chaises.", reponses: ["Er zijn vijftig stoelen."] },
    { type: "trous", question: "vier___twintig (24)", indice: "et", reponses: ["en"] },
    { type: "ecoute", audio: "Dat kost honderd euro.", traduction: "Ça coûte cent euros.", options: ["Dat kost honderd euro.", "Mijn oma woont op nummer tachtig.", "Hier wonen duizend mensen."], reponse: "Dat kost honderd euro." },
    { type: "traduction", sens: "fr-en", question: "cent euros", reponses: ["honderd euro"] },
    { type: "ordre", question: "C'est un grand nombre.", mots: ["Dat", "is", "een", "groot", "getal."], reponses: ["Dat is een groot getal."] },
    { type: "dictee", audio: "Hier wonen duizend mensen.", traduction: "Mille personnes habitent ici.", reponses: ["Hier wonen duizend mensen."] },
  ],
});
