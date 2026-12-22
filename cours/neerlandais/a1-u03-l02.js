Cours.lecon("neerlandais", {
  id: "a1-u03-l02",
  titre: "De 20 à 100 et l'âge",
  objectifs: ["Compter jusqu'à 100", "Lire les nombres à l'envers", "Dire son âge"],
  vocabulaire: [
    { id: "nl.hoe-oud", en: "hoe oud", fr: "quel âge", exemple: { en: "Hoe oud ben je?", fr: "Quel âge as-tu ?" } },
    { id: "nl.ik-ben-jaar", en: "ik ben … jaar", fr: "j'ai … ans", exemple: { en: "Ik ben dertig jaar.", fr: "J'ai trente ans." } },
    { id: "nl.eenentwintig", en: "eenentwintig", fr: "vingt et un", exemple: { en: "Zij is eenentwintig.", fr: "Elle a vingt et un ans." } },
    { id: "nl.vijftig", en: "vijftig", fr: "cinquante", exemple: { en: "Mijn vader is vijftig.", fr: "Mon père a cinquante ans." } },
    { id: "nl.honderd", en: "honderd", fr: "cent", exemple: { en: "Dat kost honderd euro.", fr: "Ça coûte cent euros." } },
    { id: "nl.jarig-zijn", en: "jarig zijn", fr: "fêter son anniversaire", exemple: { en: "Ik ben vandaag jarig.", fr: "C'est mon anniversaire aujourd'hui." } },
  ],
  grammaire: `## Les dizaines
*twintig* 20, *dertig* 30, *veertig* 40, *vijftig* 50, *zestig* 60, *zeventig* 70, ***t**achtig* 80, *negentig* 90, *honderd* 100

## À l'envers
L'unité d'abord, le tout attaché :
- 24 = *vier**en**twintig*
- 45 = *vijf**en**veertig*
- 22 = *twee**ën**twintig*, 33 = *drie**ën**dertig* (tréma après -e)

## L'âge avec zijn
*Ik **ben** twintig (jaar).* — « ans » reste au singulier : *jaar*.

## Anniversaire
*Gefeliciteerd!* — Félicitations ! On félicite aussi **la famille** : *Gefeliciteerd met je broer!*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "45", options: ["vijfenveertig", "vierenvijftig", "veertigvijf"], reponse: "vijfenveertig" },
    { type: "paires", paires: [["hoe oud", "quel âge"], ["ik ben … jaar", "j'ai … ans"], ["eenentwintig", "vingt et un"], ["vijftig", "cinquante"], ["honderd", "cent"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "80", options: ["tachtig", "achttig", "achtig"], reponse: "tachtig" },
    { type: "ordre", question: "Quel âge as-tu ?", mots: ["Hoe", "oud", "ben", "je?"], reponses: ["Hoe oud ben je?"] },
    { type: "trous", question: "Ik ___ dertig jaar.", indice: "ai", reponses: ["ben"] },
    { type: "dictee", audio: "Ik ben dertig jaar.", traduction: "J'ai trente ans.", reponses: ["Ik ben dertig jaar."] },
    { type: "traduction", sens: "fr-en", question: "Quel âge as-tu ?", reponses: ["Hoe oud ben je? / Hoe oud ben jij?"] },
    { type: "ecoute", audio: "Zij is eenentwintig.", traduction: "Elle a vingt et un ans.", options: ["Zij is eenentwintig.", "Mijn vader is vijftig.", "Dat kost honderd euro."], reponse: "Zij is eenentwintig." },
    { type: "traduction", sens: "fr-en", question: "J'ai vingt ans.", reponses: ["Ik ben twintig. / Ik ben twintig jaar. / Ik ben twintig jaar oud."] },
    { type: "ordre", question: "C'est mon anniversaire aujourd'hui.", mots: ["Ik", "ben", "vandaag", "jarig."], reponses: ["Ik ben vandaag jarig."] },
    { type: "dictee", audio: "Dat kost honderd euro.", traduction: "Ça coûte cent euros.", reponses: ["Dat kost honderd euro."] },
  ],
});
