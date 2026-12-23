Cours.lecon("coreen", {
  id: "c2-u03-l02",
  titre: "La prononciation fine",
  objectifs: ["Distinguer douces, aspirées et tendues", "Entendre le durcissement", "Travailler la mélodie de Séoul"],
  vocabulaire: [
    { id: "ko.eogyang", en: "억양", rom: "eogyang", fr: "intonation", note: "Prononcé « eo-gyang ».", exemple: { en: "서울 억양은 부드러워요.", rom: "seoul eogyangeun budeureowoyo.", fr: "L'intonation de Séoul est douce." } },
    { id: "ko.nun", en: "눈", rom: "nun", fr: "œil / neige", note: "Neige : voyelle longue, traditionnellement.", exemple: { en: "눈에 눈이 들어갔어요.", rom: "nune nuni deureogasseoyo.", fr: "De la neige m'est entrée dans l'œil." } },
    { id: "ko.bareum", en: "발음", rom: "bareum", fr: "prononciation", exemple: { en: "발음이 정말 좋으시네요.", rom: "bareumi jeongmal joeusineyo.", fr: "Votre prononciation est vraiment bonne." } },
    { id: "ko.ttal", en: "딸", rom: "ttal", fr: "fille (de quelqu'un)", note: "Tendue : gorge serrée, aucun souffle.", exemple: { en: "우리 딸은 다섯 살이에요.", rom: "uri ttareun daseot sarieyo.", fr: "Ma fille a cinq ans." } },
    { id: "ko.tal", en: "탈", rom: "tal", fr: "masque", note: "Aspirée : un vrai souffle.", exemple: { en: "탈을 쓰고 춤을 춰요.", rom: "tareul sseugo chumeul chwoyo.", fr: "On danse avec un masque." } },
    { id: "ko.dal", en: "달", rom: "dal", fr: "lune / mois", note: "Douce : voix plus basse.", exemple: { en: "오늘 달이 아주 밝아요.", rom: "oneul dari aju balgayo.", fr: "La lune est très claire ce soir." } },
  ],
  grammaire: `## Trois consonnes, trois souffles
| Douce | Aspirée | Tendue |
|---|---|---|
| *달* dal lune | *탈* tal masque | *딸* ttal fille |
| *불* bul feu | *풀* pul herbe | *뿔* ppul corne |
| *자다* dormir | *차다* froid, donner un coup de pied | *짜다* salé |

À Séoul, la **hauteur** aide : la voyelle est plus **haute** après une aspirée ou une tendue qu'après une douce.

## Le durcissement
| Écrit | Se dit |
|---|---|
| *학교* | « hak**kk**yo » |
| *먹다* | « meok**tt**a » |
| *할 거예요* | « hal **kk**eoyeyo » |

## Deux rencontres à connaître
| Rencontre | Exemple |
|---|---|
| ㄴ + ㄹ → **ll** | *신라* « silla », *연락* « yeollak » |
| ㄱ + ㅁ, ㄴ → **ng** | *국민* « gungmin », *작년* « jangnyeon » |

## Les voyelles longues
Traditionnellement : *눈* œil (court), *눈ː* neige (long) ; *말* cheval, *말ː* parole. Les **jeunes ne les distinguent plus**.`,
  romanisation: {"발음":"bareum"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 딸 »", options: ["fille", "lune", "masque"], reponse: "fille" },
    { type: "paires", paires: [["억양", "intonation"], ["눈", "œil / neige"], ["발음", "prononciation"], ["딸", "fille (de quelqu'un)"], ["탈", "masque"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 풀 »", options: ["herbe", "feu", "corne"], reponse: "herbe" },
    { type: "ordre", question: "L'intonation de Séoul est douce.", mots: ["서울", "억양은", "부드러워요."], reponses: ["서울 억양은 부드러워요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 연락 » se dit", options: ["yeollak", "yeonrak", "yeolnak"], reponse: "yeollak" },
    { type: "dictee", audio: "눈에 눈이 들어갔어요.", traduction: "De la neige m'est entrée dans l'œil.", reponses: ["눈에 눈이 들어갔어요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 국민 » se dit", options: ["gungmin", "gukmin", "gunmin"], reponse: "gungmin" },
    { type: "ecoute", audio: "발음이 정말 좋으시네요.", traduction: "Votre prononciation est vraiment bonne.", options: ["발음이 정말 좋으시네요.", "우리 딸은 다섯 살이에요.", "탈을 쓰고 춤을 춰요."], reponse: "발음이 정말 좋으시네요." },
    { type: "trous", question: "___이 정말 좋으시네요.", indice: "prononciation", reponses: ["발음"] },
    { type: "ordre", question: "La lune est très claire ce soir.", mots: ["오늘", "달이", "아주", "밝아요."], reponses: ["오늘 달이 아주 밝아요."] },
    { type: "dictee", audio: "탈을 쓰고 춤을 춰요.", traduction: "On danse avec un masque.", reponses: ["탈을 쓰고 춤을 춰요."] },
  ],
});
