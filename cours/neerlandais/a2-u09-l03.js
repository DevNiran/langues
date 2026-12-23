Cours.lecon("neerlandais", {
  id: "a2-u09-l03",
  titre: "Van mij, zelf, elkaar",
  objectifs: ["Dire à qui c'est", "Dire moi-même", "Dire l'un l'autre"],
  vocabulaire: [
    { id: "nl.van-mij", en: "van mij", fr: "à moi", exemple: { en: "Deze fiets is van mij.", fr: "Ce vélo est à moi." } },
    { id: "nl.van-wie", en: "van wie", fr: "à qui", exemple: { en: "Van wie is deze jas?", fr: "À qui est ce manteau ?" } },
    { id: "nl.die-van-jou", en: "die van jou", fr: "le tien", exemple: { en: "Mijn fiets is oud, die van jou is nieuw.", fr: "Mon vélo est vieux, le tien est neuf." } },
    { id: "nl.zelf", en: "zelf", fr: "soi-même", exemple: { en: "Ik heb het zelf gemaakt.", fr: "Je l'ai fait moi-même." } },
    { id: "nl.elkaar-a2-u09-l03", en: "elkaar", fr: "l'un l'autre / se", exemple: { en: "Ze helpen elkaar altijd.", fr: "Ils s'aident toujours." } },
    { id: "nl.alleen", en: "alleen", fr: "seul / seulement", exemple: { en: "Zij woont alleen.", fr: "Elle habite seule." } },
    { id: "nl.samen", en: "samen", fr: "ensemble", exemple: { en: "We eten vanavond samen.", fr: "Nous mangeons ensemble ce soir." } },
  ],
  grammaire: `## À moi : van + pronom
| | |
|---|---|
| *van mij* à moi | *van ons* à nous |
| *van jou* à toi | *van jullie* à vous |
| *van hem* à lui | *van hen* à eux |
| *van haar* à elle | *van u* à vous (politesse) |

## Le mien : die van / dat van
- nom en *de* : *mijn fiets en **die van** jou*
- nom en *het* : *mijn huis en **dat van** jou*

À l'écrit : *de mijne, het jouwe*.

## La possession avec un nom
- *de fiets **van** Eva* ou ***Eva's** fiets*
- à l'oral : *Eva **haar** fiets* (familier)

## Se : zich ou elkaar ?
| Phrase | Sens |
|---|---|
| *Ze wassen **zich**.* | ils se lavent (chacun soi) |
| *Ze helpen **elkaar**.* | ils s'aident (l'un l'autre) |

## Zelf insiste
*Doe het **zelf**!* — Fais-le toi-même ! D'où *doe-het-zelf* : le bricolage.`,
  exercices: [
    { type: "trous", question: "Deze fiets is ___ mij.", indice: "à", reponses: ["van"] },
    { type: "paires", paires: [["van mij", "à moi"], ["van wie", "à qui"], ["die van jou", "le tien"], ["zelf", "soi-même"], ["elkaar", "l'un l'autre / se"]] },
    { type: "trous", question: "Ik heb het ___ gemaakt.", indice: "moi-même", reponses: ["zelf"] },
    { type: "ordre", question: "Ce vélo est à moi.", mots: ["Deze", "fiets", "is", "van", "mij."], reponses: ["Deze fiets is van mij."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ils s'aident. »", options: ["Ze helpen elkaar.", "Ze helpen zich.", "Ze helpen zelf."], reponse: "Ze helpen elkaar." },
    { type: "dictee", audio: "Van wie is deze jas?", traduction: "À qui est ce manteau ?", reponses: ["Van wie is deze jas?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« mon vélo et le tien »", options: ["mijn fiets en die van jou", "mijn fiets en dat jou", "mijn fiets en de jou"], reponse: "mijn fiets en die van jou" },
    { type: "ecoute", audio: "Mijn fiets is oud, die van jou is nieuw.", traduction: "Mon vélo est vieux, le tien est neuf.", options: ["Mijn fiets is oud, die van jou is nieuw.", "Ik heb het zelf gemaakt.", "Ze helpen elkaar altijd."], reponse: "Mijn fiets is oud, die van jou is nieuw." },
    { type: "traduction", sens: "fr-en", question: "À qui est ce manteau ?", reponses: ["Van wie is deze jas? / Van wie is die jas?"] },
    { type: "ordre", question: "Nous mangeons ensemble ce soir.", mots: ["We", "eten", "vanavond", "samen."], reponses: ["We eten vanavond samen."] },
    { type: "dictee", audio: "Zij woont alleen.", traduction: "Elle habite seule.", reponses: ["Zij woont alleen."] },
  ],
});
