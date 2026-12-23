Cours.lecon("coreen", {
  id: "a2-u11-l05",
  titre: "일어나요, 씻어요 : ma journée",
  objectifs: ["Raconter sa journée", "Donner l'heure d'une habitude", "Dire à quelle fréquence"],
  vocabulaire: [
    { id: "ko.ireonada", en: "일어나다", rom: "ireonada", fr: "se lever", exemple: { en: "저는 일곱 시에 일어나요.", rom: "jeoneun ilgop sie ireonayo.", fr: "Je me lève à sept heures." } },
    { id: "ko.ssitda", en: "씻다", rom: "ssitda", fr: "se laver", exemple: { en: "아침에 씻고 밥을 먹어요.", rom: "achime ssitgo babeul meogeoyo.", fr: "Le matin, je me lave et je mange." } },
    { id: "ko.oseul-ipda", en: "옷을 입다", rom: "oseul ipda", fr: "s'habiller", exemple: { en: "빨리 옷을 입으세요.", rom: "ppalli oseul ibeuseyo.", fr: "Habillez-vous vite." } },
    { id: "ko.chulgeunhada", en: "출근하다", rom: "chulgeunhada", fr: "aller au travail", exemple: { en: "매일 지하철로 출근해요.", rom: "maeil jihacheollo chulgeunhaeyo.", fr: "Je vais au travail en métro tous les jours." } },
    { id: "ko.toegeunhada", en: "퇴근하다", rom: "toegeunhada", fr: "sortir du travail", exemple: { en: "여섯 시에 퇴근해요.", rom: "yeoseot sie toegeunhaeyo.", fr: "Je sors du travail à six heures." } },
    { id: "ko.jada", en: "자다", rom: "jada", fr: "dormir", exemple: { en: "보통 열두 시에 자요.", rom: "botong yeoldu sie jayo.", fr: "D'habitude, je dors à minuit." } },
    { id: "ko.maeil", en: "매일", rom: "maeil", fr: "tous les jours", exemple: { en: "매일 한국어를 공부해요.", rom: "maeil hangugeoreul gongbuhaeyo.", fr: "J'étudie le coréen tous les jours." } },
  ],
  grammaire: `## Pas de « se »
*일어나다, 씻다, 입다* n'ont pas de pronom réfléchi.

## Tous les…
| Coréen | Français |
|---|---|
| ***매**일* maeil | chaque jour |
| ***매**주* maeju | chaque semaine |
| ***매**달* maedal | chaque mois |
| *날**마다*** nalmada | tous les jours |
| *주말**마다*** jumalmada | tous les week-ends |

## De plus en plus rare
| Mot | Sens |
|---|---|
| *항상* hangsang | toujours |
| *자주* jaju | souvent |
| *가끔* gakkeum | parfois |
| *거의 안* geoui an | presque jamais |
| *전혀 안* jeonhyeo an | jamais, pas du tout |

## Porter : un verbe par vêtement
*옷을 **입다*** (habit), *신발을 **신다*** sinda (chaussures), *모자를 **쓰다*** sseuda (chapeau, lunettes)`,
  romanisation: {"일어나요":"ireonayo","마다":"mada","신발을 신다":"sinbareul sinda","신발을 입다":"sinbareul ipda","신발을 쓰다":"sinbareul sseuda","여섯 시에 퇴근해요.":"yeoseot sie toegeunhaeyo.","저는 여섯 시에 퇴근해요.":"jeoneun yeoseot sie toegeunhaeyo."},
  exercices: [
    { type: "trous", question: "저는 일곱 시에 ___.", indice: "me lève", reponses: ["일어나요"] },
    { type: "paires", paires: [["일어나다", "se lever"], ["씻다", "se laver"], ["옷을 입다", "s'habiller"], ["출근하다", "aller au travail"], ["퇴근하다", "sortir du travail"]] },
    { type: "trous", question: "주말___ 등산해요.", indice: "tous les", reponses: ["마다"] },
    { type: "ordre", question: "Je me lève à sept heures.", mots: ["저는", "일곱", "시에", "일어나요."], reponses: ["저는 일곱 시에 일어나요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« mettre des chaussures »", options: ["신발을 신다", "신발을 입다", "신발을 쓰다"], reponse: "신발을 신다" },
    { type: "dictee", audio: "아침에 씻고 밥을 먹어요.", traduction: "Le matin, je me lave et je mange.", reponses: ["아침에 씻고 밥을 먹어요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 자주 »", options: ["souvent", "parfois", "jamais"], reponse: "souvent" },
    { type: "ecoute", audio: "빨리 옷을 입으세요.", traduction: "Habillez-vous vite.", options: ["빨리 옷을 입으세요.", "매일 지하철로 출근해요.", "여섯 시에 퇴근해요."], reponse: "빨리 옷을 입으세요." },
    { type: "traduction", sens: "fr-en", question: "Je sors du travail à six heures.", reponses: ["여섯 시에 퇴근해요. / 저는 여섯 시에 퇴근해요."] },
    { type: "ordre", question: "J'étudie le coréen tous les jours.", mots: ["매일", "한국어를", "공부해요."], reponses: ["매일 한국어를 공부해요."] },
    { type: "dictee", audio: "보통 열두 시에 자요.", traduction: "D'habitude, je dors à minuit.", reponses: ["보통 열두 시에 자요."] },
  ],
});
