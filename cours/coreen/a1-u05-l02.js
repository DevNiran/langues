Cours.lecon("coreen", {
  id: "a1-u05-l02",
  titre: "Les particules 을 / 를, 에, 에서",
  objectifs: ["Marquer le complément", "Distinguer 에 et 에서", "Construire une phrase complète"],
  vocabulaire: [
    { id: "ko.eul", en: "을 / 를", rom: "eul / reul", fr: "(marque l'objet)", exemple: { en: "친구를 만나요.", rom: "chingureul mannayo.", fr: "Je vois un ami." } },
    { id: "ko.e", en: "에", rom: "e", fr: "à (but, moment, position)", exemple: { en: "토요일에 부산에 가요.", rom: "toyoire busane gayo.", fr: "Samedi, je vais à Busan." } },
    { id: "ko.eseo", en: "에서", rom: "eseo", fr: "à / dans (lieu d'action) / de", exemple: { en: "도서관에서 공부해요.", rom: "doseogwaneseo gongbuhaeyo.", fr: "J'étudie à la bibliothèque." } },
    { id: "ko.jip", en: "집", rom: "jip", fr: "maison", exemple: { en: "집에서 점심을 먹어요.", rom: "jibeseo jeomsimeul meogeoyo.", fr: "Je déjeune à la maison." } },
    { id: "ko.hago", en: "하고", rom: "hago", fr: "avec / et", exemple: { en: "친구하고 영화를 봐요.", rom: "chinguhago yeonghwareul bwayo.", fr: "Je regarde un film avec un ami." } },
    { id: "ko.do", en: "도", rom: "do", fr: "aussi", exemple: { en: "저도 커피를 좋아해요.", rom: "jeodo keopireul joahaeyo.", fr: "Moi aussi, j'aime le café." } },
  ],
  grammaire: `## Les particules
| Rôle | Après consonne | Après voyelle |
|---|---|---|
| thème | *은* | *는* |
| sujet | *이* | *가* |
| objet | *을* | *를* |

*저**는** 빵**을** 먹어요.*

## 에 ou 에서 ?
| 에 | 에서 |
|---|---|
| on y **va**, on y **est**, à telle heure | on y **fait** quelque chose, on en **vient** |
| *학교**에** 가요* | *학교**에서** 공부해요* |

## Le verbe toujours à la fin
| Qui | Où | Quoi | Verbe |
|---|---|---|---|
| *저는* | *집에서* | *밥을* | *먹어요* |

## À l'oral
*을 / 를* disparaît souvent : *밥 먹어요.* (bap meogeoyo)

## Avec
*하고* (hago), *랑 / 이랑* (rang, familier), *와 / 과* (wa / gwa, écrit)`,
  romanisation: {"을":"eul","를":"reul","에":"e","에서":"eseo","친구를 만나요.":"chingureul mannayo","저는 친구를 만나요.":"jeoneun chingureul mannayo","저도":"jeodo","저는":"jeoneun","저를":"jeoreul"},
  exercices: [
    { type: "trous", question: "빵___ 먹어요.", indice: "(objet)", reponses: ["을"] },
    { type: "paires", paires: [["을 / 를", "(marque l'objet)"], ["에", "à (but, moment, position)"], ["에서", "à / dans (lieu d'action) / de"], ["집", "maison"], ["하고", "avec / et"]] },
    { type: "trous", question: "커피___ 마셔요.", indice: "(objet)", reponses: ["를"] },
    { type: "ordre", question: "Samedi, je vais à Busan.", mots: ["토요일에", "부산에", "가요."], reponses: ["토요일에 부산에 가요."] },
    { type: "trous", question: "학교___ 가요.", indice: "à", reponses: ["에"] },
    { type: "dictee", audio: "집에서 점심을 먹어요.", traduction: "Je déjeune à la maison.", reponses: ["집에서 점심을 먹어요."] },
    { type: "trous", question: "도서관___ 공부해요.", indice: "à (action)", reponses: ["에서"] },
    { type: "ecoute", audio: "친구하고 영화를 봐요.", traduction: "Je regarde un film avec un ami.", options: ["친구하고 영화를 봐요.", "저도 커피를 좋아해요.", "친구를 만나요."], reponse: "친구하고 영화를 봐요." },
    { type: "traduction", sens: "fr-en", question: "Je vois un ami.", reponses: ["친구를 만나요. / 저는 친구를 만나요."] },
    { type: "ordre", question: "Je vois un ami.", mots: ["친구를", "만나요."], reponses: ["친구를 만나요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Moi aussi »", options: ["저도", "저는", "저를"], reponse: "저도" },
    { type: "dictee", audio: "저도 커피를 좋아해요.", traduction: "Moi aussi, j'aime le café.", reponses: ["저도 커피를 좋아해요."] },
  ],
});
