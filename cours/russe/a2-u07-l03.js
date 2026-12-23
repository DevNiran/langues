Cours.lecon("russe", {
  id: "a2-u07-l03",
  titre: "Идёт дождь : la météo",
  objectifs: ["Parler du temps", "Faire une phrase sans sujet", "Nommer les saisons"],
  vocabulaire: [
    { id: "ru.pogoda", en: "погода", fr: "temps (météo)", exemple: { en: "Какая сегодня погода?", fr: "Quel temps fait-il aujourd'hui ?" } },
    { id: "ru.idyot-dozhd", en: "идёт дождь", fr: "il pleut", note: "Mot à mot : la pluie va.", exemple: { en: "Возьми зонт, идёт дождь.", fr: "Prends un parapluie, il pleut." } },
    { id: "ru.sneg", en: "снег", fr: "neige", exemple: { en: "Зимой здесь много снега.", fr: "En hiver, il y a beaucoup de neige ici." } },
    { id: "ru.kholodno", en: "холодно", fr: "(il fait) froid", exemple: { en: "На улице очень холодно.", fr: "Dehors, il fait très froid." } },
    { id: "ru.teplo", en: "тепло", fr: "(il fait) bon, doux", exemple: { en: "Весной уже тепло.", fr: "Au printemps, il fait déjà doux." } },
    { id: "ru.zharko", en: "жарко", fr: "(il fait) très chaud", exemple: { en: "Летом в Москве жарко.", fr: "En été, il fait chaud à Moscou." } },
    { id: "ru.veter", en: "ветер", fr: "vent", exemple: { en: "Сегодня сильный ветер.", fr: "Aujourd'hui, le vent est fort." } },
  ],
  grammaire: `## Pas de « il fait »
Un seul mot en *-о* suffit : *Холодно.* — Il fait froid.
| Temps | Forme |
|---|---|
| présent | *Холодно.* |
| passé | *Было холодно.* |
| futur | *Будет холодно.* |

## Il fait froid, j'ai froid
- *Холодно.* — Il fait froid.
- ***Мне** холодно.* — J'ai froid.

## La pluie « marche »
*Идёт дождь. Идёт снег.* Au passé : *Ш**ёл** дождь.*

## Les saisons : en hiver
| Saison | En… |
|---|---|
| *зима* | *зимой* |
| *весна* | *весной* |
| *лето* | *летом* |
| *осень* | *осенью* |

## Les degrés
*Сегодня минус десять.* — Il fait moins dix.`,
  exercices: [
    { type: "trous", question: "___ дождь.", indice: "il pleut", reponses: ["Идёт"] },
    { type: "paires", paires: [["погода", "temps (météo)"], ["идёт дождь", "il pleut"], ["снег", "neige"], ["холодно", "(il fait) froid"], ["тепло", "(il fait) bon, doux"]] },
    { type: "trous", question: "Вчера ___ холодно.", indice: "il faisait", reponses: ["было"] },
    { type: "ordre", question: "Quel temps fait-il aujourd'hui ?", mots: ["Какая", "сегодня", "погода?"], reponses: ["Какая сегодня погода?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« en hiver »", options: ["зимой", "зима", "в зиме"], reponse: "зимой" },
    { type: "dictee", audio: "Возьми зонт, идёт дождь.", traduction: "Prends un parapluie, il pleut.", reponses: ["Возьми зонт, идёт дождь."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai froid. »", options: ["Мне холодно.", "Я холодно.", "У меня холодно."], reponse: "Мне холодно." },
    { type: "ecoute", audio: "Зимой здесь много снега.", traduction: "En hiver, il y a beaucoup de neige ici.", options: ["Зимой здесь много снега.", "На улице очень холодно.", "Весной уже тепло."], reponse: "Зимой здесь много снега." },
    { type: "traduction", sens: "fr-en", question: "Quel temps fait-il aujourd'hui ?", reponses: ["Какая сегодня погода? / Какая погода сегодня?"] },
    { type: "ordre", question: "Aujourd'hui, le vent est fort.", mots: ["Сегодня", "сильный", "ветер."], reponses: ["Сегодня сильный ветер."] },
    { type: "dictee", audio: "Летом в Москве жарко.", traduction: "En été, il fait chaud à Moscou.", reponses: ["Летом в Москве жарко."] },
  ],
});
