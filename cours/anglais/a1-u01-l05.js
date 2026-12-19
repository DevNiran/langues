Cours.lecon("anglais", {
  id: "a1-u01-l05",
  titre: "Les sons de l'anglais : h, th, i / ee",
  objectifs: ["Souffler le h (et ne pas en ajouter)", "Prononcer le th, langue entre les dents", "Distinguer le i court du ee long (live / leave)"],
  vocabulaire: [
    { id: "en.hand", en: "hand", fr: "main", note: "Le h se souffle, comme de la buée sur une vitre. Sans h, « and » veut dire « et » !", exemple: { en: "Hand and hair.", fr: "La main et les cheveux." } },
    { id: "en.hot", en: "hot", fr: "chaud", note: "« J'ai chaud » se dit « I'm hot » : en anglais, on EST chaud. Le h se souffle.", exemple: { en: "I'm hot today.", fr: "J'ai chaud aujourd'hui." } },
    { id: "en.hair", en: "hair", fr: "cheveux", note: "Toujours au singulier : « hair ». Sans h, « air » veut dire « l'air ».", exemple: { en: "Hair, not air!", fr: "Les cheveux, pas l'air !" } },
    { id: "en.home", en: "home", fr: "maison / chez soi", note: "« I'm home! » : « Je suis rentré(e) ! »", exemple: { en: "Hello! I'm home!", fr: "Coucou ! Je suis rentré !" } },
    { id: "en.think", en: "think", fr: "penser", note: "th sourd : la langue entre les dents, on souffle (comme un s, mais la langue dehors). Pas « sink » (évier) !", exemple: { en: "I think.", fr: "Je pense." } },
    { id: "en.thing", en: "thing", fr: "chose", note: "th sourd, puis « ing » : le g final s'entend à peine.", exemple: { en: "Thing, not sing!", fr: "« Thing » (chose), pas « sing » (chanter) !" } },
    { id: "en.with", en: "with", fr: "avec", note: "th sonore : langue entre les dents, mais la gorge vibre (comme un z, langue dehors).", exemple: { en: "I live with Tom.", fr: "J'habite avec Tom." } },
    { id: "en.mouth", en: "mouth", fr: "bouche", note: "Finit par un th sourd : la langue sort à la fin du mot.", exemple: { en: "Mouth, not mouse!", fr: "La bouche, pas la souris !" } },
    { id: "en.live", en: "live", fr: "vivre / habiter", note: "i COURT et relâché, entre « i » et « é ». À ne pas confondre avec « leave » (partir).", exemple: { en: "I live with Anna.", fr: "Je vis avec Anna." } },
    { id: "en.leave", en: "leave", fr: "partir / quitter", note: "ee LONG et tendu, comme un « iii » étiré en souriant.", exemple: { en: "Live or leave?", fr: "Vivre ou partir ?" } },
    { id: "en.sit", en: "sit", fr: "s'asseoir", note: "i court. Avec ee long, « seat » veut dire « siège ».", exemple: { en: "Sit with Tom.", fr: "Assieds-toi avec Tom." } },
    { id: "en.eat", en: "eat", fr: "manger", note: "ee long, sans h. « heat » (avec h) veut dire « chaleur ».", exemple: { en: "I eat with Anna.", fr: "Je mange avec Anna." } },
  ],
  grammaire: `## Pourquoi commencer par les sons ?
L'anglais a des sons qui **n'existent pas en français**. Mal prononcés, ils changent le sens du mot : *live* (vivre) devient *leave* (partir), *hair* (cheveux) devient *air* (l'air). Les apprendre maintenant évite de prendre de mauvaises habitudes. Cliquez sur chaque mot en italique pour l'entendre ; cliquez une 2e fois pour l'entendre plus lentement.

## 1. Le h se souffle
En français, le h est muet. En anglais, on **souffle** : comme pour faire de la buée sur une vitre.

| Avec h | Sans h |
|---|---|
| *hair* (cheveux) | *air* (l'air) |
| *heat* (chaleur) | *eat* (manger) |
| *hand* (main) | *and* (et) |

Piège inverse : **n'ajoutez pas** de h là où il n'y en a pas (*eat*, pas « heat »).

## 2. Le th : la langue entre les dents
Mettez le bout de la langue **entre les dents** et soufflez. Il en existe deux :
- **sourd** (sans vibration), comme un s langue dehors : *think*, *thing*, *mouth*, *thanks*
- **sonore** (la gorge vibre), comme un z langue dehors : *with*, *the*, *this*

| Bon | À éviter |
|---|---|
| *think* (penser) | *sink* (évier) |
| *thing* (chose) | *sing* (chanter) |
| *mouth* (bouche) | *mouse* (souris) |

## 3. i court ou ee long
| i court, relâché | ee long, tendu |
|---|---|
| *live* (vivre) | *leave* (partir) |
| *sit* (s'asseoir) | *seat* (siège) |
| *ship* (bateau) | *sheep* (mouton) |

Le **i court** est bref et détendu, entre notre « i » et notre « é ». Le **ee long** est un « iii » étiré, en souriant.

## À retenir
**J'ai chaud** se dit *I'm hot* : en anglais, on « est » chaud, on ne l'« a » pas.`,
  exercices: [
    { type: "paires", paires: [["hand", "main"], ["hot", "chaud"], ["hair", "cheveux"], ["home", "chez soi"], ["mouth", "bouche"]] },
    { type: "ecoute", consigne: "Quel mot entendez-vous ?", audio: "hair", traduction: "les cheveux", options: ["hair", "air"], reponse: "hair", explication: "On entend le souffle du h : hair (cheveux). Sans h, air = l'air." },
    { type: "ecoute", consigne: "Quel mot entendez-vous ?", audio: "eat", traduction: "manger", options: ["eat", "heat"], reponse: "eat", explication: "Pas de souffle au début : eat (manger). heat = chaleur." },
    { type: "ecoute", consigne: "Quel mot entendez-vous ?", audio: "think", traduction: "penser", options: ["think", "sink"], reponse: "think", explication: "La langue entre les dents : think (penser). sink = évier." },
    { type: "ecoute", consigne: "Quel mot entendez-vous ?", audio: "live", traduction: "vivre / habiter", options: ["live", "leave"], reponse: "live", explication: "i court et bref : live (vivre). leave (partir) a un ee long." },
    { type: "ecoute", consigne: "Quel mot entendez-vous ?", audio: "leave", traduction: "partir / quitter", options: ["live", "leave"], reponse: "leave", explication: "ee long et tendu : leave (partir)." },
    { type: "traduction", sens: "fr-en", question: "J'ai chaud.", reponses: ["I'm hot. / I am hot."], explication: "Avoir chaud = be hot : I'm hot." },
    { type: "qcm", consigne: "Comment prononce-t-on le « th » de « think » ?", question: "think", audio: "think", options: ["La langue entre les dents, en soufflant", "Comme un « s » français", "Comme un « f »"], reponse: "La langue entre les dents, en soufflant" },
    { type: "dictee", audio: "I'm hot today.", traduction: "J'ai chaud aujourd'hui.", reponses: ["I'm hot today. / I am hot today."] },
    { type: "trous", question: "I ___ with Tom.", indice: "vis / habite", reponses: ["live"], explication: "live (i court) = vivre, habiter." },
    { type: "ecoute", consigne: "Quelle phrase entendez-vous ?", audio: "I live with Tom.", traduction: "J'habite avec Tom.", options: ["I live with Tom.", "I leave with Tom."], reponse: "I live with Tom." },
    { type: "traduction", sens: "fr-en", question: "Je vis avec Anna.", reponses: ["I live with Anna."] },
    { type: "trous", question: "I eat ___ Anna.", indice: "avec", reponses: ["with"], explication: "with : th sonore, la gorge vibre." },
    { type: "dictee", audio: "Hello! I'm home!", traduction: "Coucou ! Je suis rentré !", reponses: ["Hello! I'm home! / Hello! I am home!"] },
    { type: "traduction", sens: "fr-en", question: "Je mange avec Tom.", reponses: ["I eat with Tom."] },
    { type: "traduction", sens: "en-fr", question: "I think.", reponses: ["Je pense. / Je crois."] },
    { type: "dictee", audio: "I eat with Anna.", traduction: "Je mange avec Anna.", reponses: ["I eat with Anna."] },
  ],
});
