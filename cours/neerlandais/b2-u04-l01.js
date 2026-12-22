Cours.lecon("neerlandais", {
  id: "b2-u04-l01",
  titre: "Les mots composés",
  objectifs: ["Décomposer un mot composé", "Trouver son article", "Reconnaître préfixes et suffixes"],
  vocabulaire: [
    { id: "nl.het-ziekenhuis", en: "het ziekenhuis", fr: "l'hôpital", exemple: { en: "Het ziekenhuis is vlakbij.", fr: "L'hôpital est tout près." } },
    { id: "nl.de-handschoen", en: "de handschoen", fr: "le gant", exemple: { en: "Ik ben een handschoen kwijt.", fr: "J'ai perdu un gant." } },
    { id: "nl.de-mogelijkheid", en: "de mogelijkheid", fr: "la possibilité", exemple: { en: "Er is nog een mogelijkheid.", fr: "Il y a encore une possibilité." } },
    { id: "nl.de-stofzuiger", en: "de stofzuiger", fr: "l'aspirateur", exemple: { en: "De stofzuiger maakt veel lawaai.", fr: "L'aspirateur fait beaucoup de bruit." } },
    { id: "nl.werkloos", en: "werkloos", fr: "au chômage", exemple: { en: "Hij is sinds mei werkloos.", fr: "Il est au chômage depuis mai." } },
    { id: "nl.onmogelijk", en: "onmogelijk", fr: "impossible", exemple: { en: "Dat is echt onmogelijk.", fr: "C'est vraiment impossible." } },
  ],
  grammaire: `## Le dernier mot commande
- *hand + **de** schoen = **de** handschoen*
- *ziek + **het** huis = **het** ziekenhuis*
- *stof + zuigen → stofzuiger* : « suceur de poussière »

Soudures : **-en-** (*boekenkast*), **-s-** (*stationsplein*). Tout s'écrit **en un mot** : *langeafstandsloper* (coureur de fond).

## Suffixes
| Suffixe | Donne | Exemple |
|---|---|---|
| **-heid** | nom (de) | *vrijheid* |
| **-ing** | nom (de) | *wandeling* |
| **-er, -aar** | personne | *bakker, leraar* |
| **-loos** | sans | *werkloos* |
| **-baar** | faisable | *eetbaar* |
| **-lijk, -ig** | adjectif | *vriendelijk, zonnig* |

## Préfixes
*on-* contraire (*ongelukkig*), *her-* de nouveau (*herhalen*), *ver-* changement (*verbeteren*, améliorer)`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "article de « huisdeur » (het huis, de deur)", options: ["de", "het", "les deux"], reponse: "de" },
    { type: "paires", paires: [["het ziekenhuis", "l'hôpital"], ["de handschoen", "le gant"], ["de mogelijkheid", "la possibilité"], ["de stofzuiger", "l'aspirateur"], ["werkloos", "au chômage"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« eetbaar »", options: ["comestible", "bar à manger", "affamé"], reponse: "comestible" },
    { type: "ordre", question: "L'hôpital est tout près.", mots: ["Het", "ziekenhuis", "is", "vlakbij."], reponses: ["Het ziekenhuis is vlakbij."] },
    { type: "trous", question: "vrij → de vrij___", indice: "la liberté", reponses: ["heid"] },
    { type: "dictee", audio: "Ik ben een handschoen kwijt.", traduction: "J'ai perdu un gant.", reponses: ["Ik ben een handschoen kwijt."] },
    { type: "trous", question: "het zieken___", indice: "hôpital", reponses: ["huis"] },
    { type: "ecoute", audio: "Er is nog een mogelijkheid.", traduction: "Il y a encore une possibilité.", options: ["Er is nog een mogelijkheid.", "De stofzuiger maakt veel lawaai.", "Hij is sinds mei werkloos."], reponse: "Er is nog een mogelijkheid." },
    { type: "traduction", sens: "fr-en", question: "C'est impossible.", reponses: ["Dat is onmogelijk. / Het is onmogelijk."] },
    { type: "ordre", question: "C'est vraiment impossible.", mots: ["Dat", "is", "echt", "onmogelijk."], reponses: ["Dat is echt onmogelijk."] },
    { type: "dictee", audio: "Hij is sinds mei werkloos.", traduction: "Il est au chômage depuis mai.", reponses: ["Hij is sinds mei werkloos."] },
  ],
});
