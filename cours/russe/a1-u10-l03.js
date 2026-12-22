Cours.lecon("russe", {
  id: "a1-u10-l03",
  titre: "Le passé : я читал, я читала",
  objectifs: ["Former le passé", "L'accorder en genre", "Dire j'étais et j'avais"],
  vocabulaire: [
    { id: "ru.ya-byl", en: "я был", fr: "j'étais (homme)", exemple: { en: "Вчера я был дома.", fr: "Hier, j'étais à la maison." } },
    { id: "ru.ya-byla", en: "я была", fr: "j'étais (femme)", exemple: { en: "Я была в театре.", fr: "J'étais au théâtre." } },
    { id: "ru.chital", en: "читал", fr: "lisait / a lu (homme)", exemple: { en: "Он читал весь вечер.", fr: "Il a lu toute la soirée." } },
    { id: "ru.zhili", en: "жили", fr: "vivaient / avons vécu (pluriel)", exemple: { en: "Мы жили в Киеве.", fr: "Nous vivions à Kiev." } },
    { id: "ru.ranshe", en: "раньше", fr: "avant / autrefois", exemple: { en: "Раньше я много курил.", fr: "Avant, je fumais beaucoup." } },
    { id: "ru.uzhe", en: "уже", fr: "déjà", exemple: { en: "Она уже спала.", fr: "Elle dormait déjà." } },
  ],
  grammaire: `## Le passé le plus simple d'Europe
On remplace **-ть** par :
| Sujet | Fin | Exemple |
|---|---|---|
| homme, nom masculin | **-л** | *он читал* |
| femme, nom féminin | **-ла** | *она читала* |
| neutre | **-ло** | *солнце было* |
| pluriel, вы | **-ли** | *они читали* |

Pas de personne : *я читал, ты читал, он читал*. Mais une femme dit *я читал**а***.

## Être au passé
*был, была́, было, были* : le verbe réapparaît ! *Я **был** студентом.*

## J'avais
*У меня **был** брат. У меня **была** собака.* — accord avec la chose possédée. Négatif : *у меня **не было** времени*.

## Quelques irréguliers
*идти → шёл, шла, шли* ; *мочь → мог, могла* ; *есть → ел, ела*`,
  exercices: [
    { type: "trous", question: "Анна ___ (читать) книгу.", indice: "a lu", reponses: ["читала"] },
    { type: "paires", paires: [["я был", "j'étais (homme)"], ["я была", "j'étais (femme)"], ["читал", "lisait / a lu (homme)"], ["жили", "vivaient / avons vécu (pluriel)"], ["раньше", "avant / autrefois"]] },
    { type: "trous", question: "Мы ___ (жить) здесь.", indice: "vivions", reponses: ["жили"] },
    { type: "ordre", question: "Hier, j'étais à la maison.", mots: ["Вчера", "я", "был", "дома."], reponses: ["Вчера я был дома."] },
    { type: "trous", question: "У меня ___ собака.", indice: "j'avais", reponses: ["была"] },
    { type: "dictee", audio: "Я была в театре.", traduction: "J'étais au théâtre.", reponses: ["Я была в театре."] },
    { type: "traduction", sens: "fr-en", question: "Hier, j'étais à la maison.", reponses: ["Вчера я был дома. / Вчера я была дома. / Я был вчера дома. / Я была вчера дома."] },
    { type: "ecoute", audio: "Он читал весь вечер.", traduction: "Il a lu toute la soirée.", options: ["Он читал весь вечер.", "Мы жили в Киеве.", "Раньше я много курил."], reponse: "Он читал весь вечер." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Une femme dit :", options: ["Я работала.", "Я работал.", "Я работало."], reponse: "Я работала." },
    { type: "ordre", question: "Elle dormait déjà.", mots: ["Она", "уже", "спала."], reponses: ["Она уже спала."] },
    { type: "dictee", audio: "Раньше я много курил.", traduction: "Avant, je fumais beaucoup.", reponses: ["Раньше я много курил."] },
  ],
});
