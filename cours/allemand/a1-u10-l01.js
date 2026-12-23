Cours.lecon("allemand", {
  id: "a1-u10-l01",
  titre: "Mit dem Bus : le datif",
  objectifs: ["Découvrir le datif", "L'employer après mit, von, bei", "Dire comment on se déplace"],
  vocabulaire: [
    { id: "de.mit-dem-bus", en: "mit dem Bus", fr: "en bus", exemple: { en: "Ich fahre mit dem Bus.", fr: "J'y vais en bus." } },
    { id: "de.von", en: "von", fr: "de / de la part de", exemple: { en: "Das Geschenk ist von meiner Tante.", fr: "Le cadeau est de ma tante." } },
    { id: "de.mit", en: "mit", fr: "avec", exemple: { en: "Ich komme mit einem Freund.", fr: "Je viens avec un ami." } },
    { id: "de.seit-a1-u10-l01", en: "seit", fr: "depuis", exemple: { en: "Seit einem Monat lerne ich Deutsch.", fr: "J'apprends l'allemand depuis un mois." } },
    { id: "de.der-zug", en: "der Zug", fr: "le train", exemple: { en: "Wir reisen mit dem Zug.", fr: "Nous voyageons en train." } },
    { id: "de.das-fahrrad", en: "das Fahrrad", fr: "le vélo", exemple: { en: "Sie kommt mit dem Fahrrad.", fr: "Elle vient à vélo." } },
  ],
  grammaire: `## Le datif
| | Nominatif | Datif |
|---|---|---|
| masculin | *der, ein* | ***dem, einem*** |
| neutre | *das, ein* | ***dem, einem*** |
| féminin | *die, eine* | ***der, einer*** |
| pluriel | *die* | ***den** + n* |

Pluriel : *mit **den** Kinder**n***.

## Toujours suivies du datif
***aus, bei, mit, nach, seit, von, zu*** : apprenez-les comme une comptine.

## Les transports : mit + datif
*mit **dem** Auto, mit **dem** Zug, mit **der** U-Bahn* (métro), *mit **der** Straßenbahn* (tramway)`,
  exercices: [
    { type: "trous", question: "Ich fahre mit ___ Bus. (der)", indice: "le", reponses: ["dem"] },
    { type: "paires", paires: [["mit dem Bus", "en bus"], ["von", "de / de la part de"], ["mit", "avec"], ["seit", "depuis"], ["der Zug", "le train"]] },
    { type: "trous", question: "Ich fahre mit ___ U-Bahn. (die)", indice: "le métro (féminin en allemand)", reponses: ["der"] },
    { type: "ordre", question: "J'y vais en bus.", mots: ["Ich", "fahre", "mit", "dem", "Bus."], reponses: ["Ich fahre mit dem Bus."] },
    { type: "trous", question: "Ich spreche mit den Kinder___.", indice: "terminaison", reponses: ["n"] },
    { type: "dictee", audio: "Das Geschenk ist von meiner Tante.", traduction: "Le cadeau est de ma tante.", reponses: ["Das Geschenk ist von meiner Tante."] },
    { type: "traduction", sens: "fr-en", question: "Je viens avec un ami.", reponses: ["Ich komme mit einem Freund."] },
    { type: "ecoute", audio: "Ich komme mit einem Freund.", traduction: "Je viens avec un ami.", options: ["Ich komme mit einem Freund.", "Seit einem Monat lerne ich Deutsch.", "Wir reisen mit dem Zug."], reponse: "Ich komme mit einem Freund." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« depuis un mois »", options: ["seit einem Monat", "seit einen Monat", "seit ein Monat"], reponse: "seit einem Monat" },
    { type: "ordre", question: "Elle vient à vélo.", mots: ["Sie", "kommt", "mit", "dem", "Fahrrad."], reponses: ["Sie kommt mit dem Fahrrad."] },
    { type: "dictee", audio: "Wir reisen mit dem Zug.", traduction: "Nous voyageons en train.", reponses: ["Wir reisen mit dem Zug."] },
  ],
});
