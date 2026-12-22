Cours.lecon("russe", {
  id: "a1-u10-l01",
  titre: "Который час ?",
  objectifs: ["Demander l'heure", "Dire l'heure", "Donner un rendez-vous"],
  vocabulaire: [
    { id: "ru.kotoryy-chas", en: "который час?", fr: "quelle heure est-il ?", note: "Aussi : сколько времени?", exemple: { en: "Извините, который час?", fr: "Excusez-moi, quelle heure est-il ?" } },
    { id: "ru.chas", en: "час", fr: "heure / une heure", exemple: { en: "Сейчас час дня.", fr: "Il est une heure de l'après-midi." } },
    { id: "ru.v-dva-chasa", en: "в два часа", fr: "à deux heures", exemple: { en: "Встреча в два часа.", fr: "Le rendez-vous est à deux heures." } },
    { id: "ru.minuta", en: "минута", fr: "minute", exemple: { en: "Одну минуту, пожалуйста.", fr: "Une minute, s'il vous plaît." } },
    { id: "ru.seychas", en: "сейчас", fr: "maintenant", exemple: { en: "Сейчас восемь часов утра.", fr: "Il est huit heures du matin maintenant." } },
    { id: "ru.pozdno", en: "поздно", fr: "tard", exemple: { en: "Уже поздно, пора спать.", fr: "Il est déjà tard, c'est l'heure de dormir." } },
  ],
  grammaire: `## La règle 1 – 2 – 5 revient
| Heure | Russe |
|---|---|
| 1 h | *час* |
| 2, 3, 4 h | *два / три / четыре час**а*** |
| 5 à 12 h | *пять… двенадцать час**ов*** |

## À quelle heure ?
***Во сколько?*** — ***В** семь часов.*

## Façon simple
7 h 20 = *семь двадцать*. Tout le monde comprend.

## Façon traditionnelle
| Heure | Russe | Mot à mot |
|---|---|---|
| 7 h 30 | *половина восьмого* | moitié de la 8ᵉ |
| 7 h 45 | *без четверти восемь* | huit sans un quart |

## Les moments
*утра* (du matin), *дня* (de l'après-midi), *вечера* (du soir), *ночи* (de la nuit)`,
  exercices: [
    { type: "trous", question: "Сейчас два ___.", indice: "heures", reponses: ["часа"] },
    { type: "paires", paires: [["который час?", "quelle heure est-il ?"], ["час", "heure / une heure"], ["в два часа", "à deux heures"], ["минута", "minute"], ["сейчас", "maintenant"]] },
    { type: "trous", question: "Сейчас семь ___.", indice: "heures", reponses: ["часов"] },
    { type: "ordre", question: "Excusez-moi, quelle heure est-il ?", mots: ["Извините,", "который", "час?"], reponses: ["Извините, который час?"] },
    { type: "trous", question: "Встреча ___ пять часов.", indice: "à", reponses: ["в"] },
    { type: "dictee", audio: "Сейчас час дня.", traduction: "Il est une heure de l'après-midi.", reponses: ["Сейчас час дня."] },
    { type: "traduction", sens: "fr-en", question: "Quelle heure est-il ?", reponses: ["Который час? / Сколько времени? / Сколько сейчас времени?"] },
    { type: "ecoute", audio: "Встреча в два часа.", traduction: "Le rendez-vous est à deux heures.", options: ["Встреча в два часа.", "Одну минуту, пожалуйста.", "Сейчас восемь часов утра."], reponse: "Встреча в два часа." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« половина восьмого »", options: ["7 h 30", "8 h 30", "7 h 45"], reponse: "7 h 30" },
    { type: "ordre", question: "Il est déjà tard, c'est l'heure de dormir.", mots: ["Уже", "поздно,", "пора", "спать."], reponses: ["Уже поздно, пора спать."] },
    { type: "dictee", audio: "Сейчас восемь часов утра.", traduction: "Il est huit heures du matin maintenant.", reponses: ["Сейчас восемь часов утра."] },
  ],
});
