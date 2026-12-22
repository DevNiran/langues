Cours.lecon("russe", {
  id: "a1-u02-l02",
  titre: "Le signe mou et le signe dur",
  objectifs: ["Reconnaître le signe mou", "Distinguer dur et mou", "Lire le signe dur"],
  vocabulaire: [
    { id: "ru.mat", en: "мать", fr: "mère", note: "т mouillé, comme dans « tiens ».", exemple: { en: "Моя мать дома.", fr: "Ma mère est à la maison." } },
    { id: "ru.den", en: "день", fr: "jour", note: "Le нь ressemble au « gn » de « montagne ».", exemple: { en: "Сегодня хороший день.", fr: "Aujourd'hui, c'est une bonne journée." } },
    { id: "ru.sol", en: "соль", fr: "sel", exemple: { en: "Вот соль и хлеб.", fr: "Voici du sel et du pain." } },
    { id: "ru.brat", en: "брат", fr: "frère", note: "т dur.", exemple: { en: "Это мой брат.", fr: "C'est mon frère." } },
    { id: "ru.brat-a1-u02-l02", en: "брать", fr: "prendre", note: "т mou : un seul signe change le mot.", exemple: { en: "Можно брать всё.", fr: "On peut tout prendre." } },
    { id: "ru.obyekt", en: "объект", fr: "objet", note: "ъ : petite coupure « ab-yekt ».", exemple: { en: "Это очень большой объект.", fr: "C'est un très grand objet." } },
  ],
  grammaire: `## Ь : le signe mou
Il ne se prononce pas : il **mouille** la consonne d'avant, comme si l'on ajoutait un tout petit « i ».
| Dur | Mou |
|---|---|
| *брат* frère | *брат**ь*** prendre |
| *мел* craie | *мел**ь*** haut-fond |
| *угол* coin | *угол**ь*** charbon |

## Les voyelles qui mouillent aussi
| Dures | Mouillantes |
|---|---|
| а, о, у, ы, э | я, ё, ю, и, е |

*мал* « mal » / *мял* « mial »

## Ъ : le signe dur
Rare. Il **sépare** : *объект, подъезд* (entrée d'immeuble).

## Toujours dures, toujours molles
*ж, ш, ц* sont toujours dures : *жить* se dit « jyt' ». *ч, щ, й* sont toujours molles.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le signe « ь »", options: ["mouille la consonne d'avant", "se dit « i »", "sépare deux mots"], reponse: "mouille la consonne d'avant" },
    { type: "paires", paires: [["мать", "mère"], ["день", "jour"], ["соль", "sel"], ["брат", "frère"], ["брать", "prendre"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« frère »", options: ["брат", "брать", "брять"], reponse: "брат" },
    { type: "ordre", question: "Ma mère est à la maison.", mots: ["Моя", "мать", "дома."], reponses: ["Моя мать дома."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ж » est toujours", options: ["dure", "molle", "muette"], reponse: "dure" },
    { type: "dictee", audio: "Сегодня хороший день.", traduction: "Aujourd'hui, c'est une bonne journée.", reponses: ["Сегодня хороший день."] },
    { type: "trous", question: "Сегодня хороший ___.", indice: "jour", reponses: ["день"] },
    { type: "ecoute", audio: "Вот соль и хлеб.", traduction: "Voici du sel et du pain.", options: ["Вот соль и хлеб.", "Это мой брат.", "Можно брать всё."], reponse: "Вот соль и хлеб." },
    { type: "traduction", sens: "fr-en", question: "C'est mon frère.", reponses: ["Это мой брат."] },
    { type: "ordre", question: "C'est un très grand objet.", mots: ["Это", "очень", "большой", "объект."], reponses: ["Это очень большой объект."] },
    { type: "dictee", audio: "Можно брать всё.", traduction: "On peut tout prendre.", reponses: ["Можно брать всё."] },
  ],
});
