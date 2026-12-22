Cours.lecon("russe", {
  id: "a2-u02-l02",
  titre: "С другом : l'instrumental",
  objectifs: ["Former l'instrumental", "Dire avec qui et avec quoi", "Parler de son métier"],
  vocabulaire: [
    { id: "ru.s-drugom", en: "с другом", fr: "avec un ami", exemple: { en: "Я иду в кино с другом.", fr: "Je vais au cinéma avec un ami." } },
    { id: "ru.s-molokom", en: "с молоком", fr: "avec du lait", exemple: { en: "Кофе с молоком, пожалуйста.", fr: "Un café au lait, s'il vous plaît." } },
    { id: "ru.rabotat-vrachom", en: "работать врачом", fr: "être médecin (de métier)", exemple: { en: "Моя мама работает врачом.", fr: "Ma mère est médecin." } },
    { id: "ru.stat", en: "стать", fr: "devenir", exemple: { en: "Он хочет стать актёром.", fr: "Il veut devenir acteur." } },
    { id: "ru.pisat-ruchkoy", en: "писать ручкой", fr: "écrire au stylo", exemple: { en: "Пишите ручкой, пожалуйста.", fr: "Écrivez au stylo, s'il vous plaît." } },
    { id: "ru.zanimatsya", en: "заниматься", fr: "faire / pratiquer", exemple: { en: "Она занимается спортом.", fr: "Elle fait du sport." } },
  ],
  grammaire: `## Les formes
| Nom | Instrumental |
|---|---|
| m., n. *друг* | *друг**ом*** |
| m. *учитель* | *учител**ем*** |
| f. *сестра* | *сестр**ой*** |
| f. *неделя* | *недел**ей*** |
| f. *соль* | *соль**ю*** |

Pronoms : *мной, тобой, им, ей, нами, вами, ими* → *со **мной**, с **ним***

## Avec ou sans с ?
- ***с*** = en compagnie de, mêlé à : *с Анной, чай с лимоном*
- **sans rien** = au moyen de : *писать ручк**ой**, резать нож**ом***

## Métier et rôle
Après *работать, быть* (passé, futur), *стать* : *Он был учител**ем**.*

## Autres prépositions
*под* (sous), *над* (au-dessus), *перед* (devant), *за* (derrière), *между* (entre)`,
  exercices: [
    { type: "trous", question: "Я иду с ___ (друг).", indice: "ami", reponses: ["другом"] },
    { type: "paires", paires: [["с другом", "avec un ami"], ["с молоком", "avec du lait"], ["работать врачом", "être médecin (de métier)"], ["стать", "devenir"], ["писать ручкой", "écrire au stylo"]] },
    { type: "trous", question: "Чай с ___ (лимон)", indice: "citron", reponses: ["лимоном"] },
    { type: "ordre", question: "Je vais au cinéma avec un ami.", mots: ["Я", "иду", "в", "кино", "с", "другом."], reponses: ["Я иду в кино с другом."] },
    { type: "trous", question: "Она работает ___ (врач).", indice: "médecin", reponses: ["врачом"] },
    { type: "dictee", audio: "Кофе с молоком, пожалуйста.", traduction: "Un café au lait, s'il vous plaît.", reponses: ["Кофе с молоком, пожалуйста."] },
    { type: "traduction", sens: "fr-en", question: "Viens avec moi ! (Пойдём…)", reponses: ["Пойдём со мной!"] },
    { type: "ecoute", audio: "Моя мама работает врачом.", traduction: "Ma mère est médecin.", options: ["Моя мама работает врачом.", "Он хочет стать актёром.", "Пишите ручкой, пожалуйста."], reponse: "Моя мама работает врачом." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« écrire au stylo »", options: ["писать ручкой", "писать с ручкой", "писать ручку"], reponse: "писать ручкой" },
    { type: "ordre", question: "Elle fait du sport.", mots: ["Она", "занимается", "спортом."], reponses: ["Она занимается спортом."] },
    { type: "dictee", audio: "Пишите ручкой, пожалуйста.", traduction: "Écrivez au stylo, s'il vous plaît.", reponses: ["Пишите ручкой, пожалуйста."] },
  ],
});
