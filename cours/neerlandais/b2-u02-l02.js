Cours.lecon("neerlandais", {
  id: "b2-u02-l02",
  titre: "Laten : faire faire, laisser",
  objectifs: ["Dire « faire faire »", "Dire « laisser »", "Proposer avec laten we"],
  vocabulaire: [
    { id: "nl.laten-repareren", en: "laten repareren", fr: "faire réparer", exemple: { en: "Ik laat mijn fiets repareren.", fr: "Je fais réparer mon vélo." } },
    { id: "nl.laten-zien", en: "laten zien", fr: "montrer", exemple: { en: "Laat me de foto's zien.", fr: "Montre-moi les photos." } },
    { id: "nl.laten-we", en: "laten we", fr: "(allons, faisons…)", exemple: { en: "Laten we naar buiten gaan!", fr: "Allons dehors !" } },
    { id: "nl.laat-maar", en: "laat maar", fr: "laisse tomber", exemple: { en: "Laat maar, het is niet belangrijk.", fr: "Laisse tomber, ce n'est pas important." } },
    { id: "nl.laten-weten", en: "laten weten", fr: "faire savoir", exemple: { en: "Laat me weten of je komt.", fr: "Fais-moi savoir si tu viens." } },
    { id: "nl.laten-vallen", en: "laten vallen", fr: "faire tomber, laisser tomber", exemple: { en: "Ik heb het glas laten vallen.", fr: "J'ai fait tomber le verre." } },
  ],
  grammaire: `## Quatre sens
| Sens | Exemple |
|---|---|
| faire faire | *Ik **laat** mijn haar **knippen**.* (Je me fais couper les cheveux.) |
| laisser faire | ***Laat** me **slapen**!* |
| laisser quelque part | *Ik **laat** mijn jas hier.* |
| allons… ! | ***Laten we** gaan!* |

## Faire faire : jamais maken ni doen
« Je fais réparer » → *Ik **laat** … repareren*. Sans *te*.

## Les formes
*ik laat, jij laat, hij laat, wij laten* ; imparfait *liet, lieten* ; participe *gelaten*

## Au parfait
*Ik heb mijn fiets **laten repareren**.* (double infinitif) ; mais seul : *Ik heb mijn jas daar **gelaten**.*

## Des couples à retenir
*laten zien* (montrer), *laten weten* (faire savoir), *laten horen* (faire entendre), *laten vallen* (faire tomber)`,
  exercices: [
    { type: "trous", question: "Ik laat mijn fiets ___.", indice: "réparer", reponses: ["repareren / maken"] },
    { type: "paires", paires: [["laten repareren", "faire réparer"], ["laten zien", "montrer"], ["laten we", "(allons, faisons…)"], ["laat maar", "laisse tomber"], ["laten weten", "faire savoir"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ik laat mijn haar knippen. »", options: ["Je me fais couper les cheveux.", "Je me coupe les cheveux moi-même.", "Je laisse pousser mes cheveux."], reponse: "Je me fais couper les cheveux." },
    { type: "ordre", question: "Je fais réparer mon vélo.", mots: ["Ik", "laat", "mijn", "fiets", "repareren."], reponses: ["Ik laat mijn fiets repareren."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Allons-y ! »", options: ["Laten we gaan!", "Wij laten gaan!", "Laat gaan wij!"], reponse: "Laten we gaan!" },
    { type: "dictee", audio: "Laat me de foto's zien.", traduction: "Montre-moi les photos.", reponses: ["Laat me de foto's zien."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai fait réparer mon vélo. »", options: ["Ik heb mijn fiets laten repareren.", "Ik heb mijn fiets gelaten repareren.", "Ik heb mijn fiets gemaakt repareren."], reponse: "Ik heb mijn fiets laten repareren." },
    { type: "ecoute", audio: "Laten we naar buiten gaan!", traduction: "Allons dehors !", options: ["Laten we naar buiten gaan!", "Laat maar, het is niet belangrijk.", "Laat me weten of je komt."], reponse: "Laten we naar buiten gaan!" },
    { type: "traduction", sens: "fr-en", question: "Montre-moi les photos.", reponses: ["Laat me de foto's zien. / Laat mij de foto's zien."] },
    { type: "ordre", question: "J'ai fait tomber le verre.", mots: ["Ik", "heb", "het", "glas", "laten", "vallen."], reponses: ["Ik heb het glas laten vallen."] },
    { type: "dictee", audio: "Laat me weten of je komt.", traduction: "Fais-moi savoir si tu viens.", reponses: ["Laat me weten of je komt."] },
  ],
});
