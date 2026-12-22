Cours.lecon("coreen", {
  id: "c1-u04-l01",
  titre: "Le dialecte de Busan",
  objectifs: ["Reconnaître l'accent du Sud-Est", "Comprendre les terminaisons", "Réagir dans un marché de Busan"],
  vocabulaire: [
    { id: "ko.saturi", en: "사투리", rom: "saturi", fr: "dialecte", exemple: { en: "부산 사투리는 어려워요.", rom: "busan saturineun eoryeowoyo.", fr: "Le dialecte de Busan est difficile." } },
    { id: "ko.mworakano", en: "뭐라카노", rom: "mworakano", fr: "qu'est-ce que tu racontes (Busan)", note: "Standard : 뭐라고 하니?", exemple: { en: "니 지금 뭐라카노?", rom: "ni jigeum mworakano?", fr: "Qu'est-ce que tu racontes, là ?" } },
    { id: "ko.mai", en: "마이", rom: "mai", fr: "beaucoup (Busan)", note: "Standard : 많이 먹어라.", exemple: { en: "마이 무라.", rom: "mai mura.", fr: "Mange bien." } },
    { id: "ko.wa", en: "와", rom: "wa", fr: "pourquoi (Busan)", note: "Standard : 왜 그러니?", exemple: { en: "와 그라노?", rom: "wa geurano?", fr: "Pourquoi tu fais ça ?" } },
    { id: "ko.eoksuro", en: "억수로", rom: "eoksuro", fr: "vachement (Busan)", exemple: { en: "억수로 맛있다!", rom: "eoksuro masitda!", fr: "C'est vachement bon !" } },
    { id: "ko.gaga-gaga", en: "가가 가가?", rom: "gaga gaga", fr: "c'est bien lui ? (Busan)", note: "Standard : 그 아이가 그 아이니?", exemple: { en: "가가 가가? 맞다!", rom: "gaga gaga? matda!", fr: "C'est lui dont tu parlais ? Oui !" } },
  ],
  grammaire: `## Séoul → Busan
| Standard | Busan |
|---|---|
| *왜* | *와* |
| *많이* | *마이* |
| *아주* | *억수로* |
| *할머니* | *할매* |
| *-ㅂ니까?* | *-ㅂ니꺼?* |
| *-세요* | *-이소* : *오이소, 보이소, 사이소!* |

Venez, regardez, achetez : le slogan du marché aux poissons de **Jagalchi**.

## Deux questions
| Type | Fin |
|---|---|
| avec mot interrogatif | *-**노*** : *어디 가**노**?* |
| oui / non | *-**나*** : *밥 뭇**나**?* (tu as mangé ?) |

## Une vraie mélodie
Le dialecte a des **hauteurs** qui changent le sens : *가가 가가가?* devient une phrase !

## Son image
Direct, chaleureux, un peu bourru. À l'écran, il signale souvent un héros au grand cœur.`,
  romanisation: {"아주":"aju","왜":"wae","조금":"jogeum","마이":"mai","부산 사투리는 어려워요.":"busan saturineun eoryeowoyo","부산 사투리가 어려워요.":"busan saturiga eoryeowoyo","부산 사투리는 어렵습니다.":"busan saturineun eoryeopseumnida"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 와? » à Busan", options: ["Pourquoi ?", "Waouh !", "Viens !"], reponse: "Pourquoi ?" },
    { type: "paires", paires: [["사투리", "dialecte"], ["뭐라카노", "qu'est-ce que tu racontes (Busan)"], ["마이", "beaucoup (Busan)"], ["와", "pourquoi (Busan)"], ["억수로", "vachement (Busan)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 억수로 » en standard", options: ["아주", "왜", "조금"], reponse: "아주" },
    { type: "ordre", question: "Le dialecte de Busan est difficile.", mots: ["부산", "사투리는", "어려워요."], reponses: ["부산 사투리는 어려워요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 어디 가노? »", options: ["Où vas-tu ?", "Tu y vas ?", "Allons-y !"], reponse: "Où vas-tu ?" },
    { type: "dictee", audio: "니 지금 뭐라카노?", traduction: "Qu'est-ce que tu racontes, là ?", reponses: ["니 지금 뭐라카노?"] },
    { type: "trous", question: "___ 무라. (Busan)", indice: "beaucoup", reponses: ["마이"] },
    { type: "ecoute", audio: "가가 가가? 맞다!", traduction: "C'est lui dont tu parlais ? Oui !", options: ["가가 가가? 맞다!", "마이 무라.", "와 그라노?"], reponse: "가가 가가? 맞다!" },
    { type: "traduction", sens: "fr-en", question: "Le dialecte de Busan est difficile.", reponses: ["부산 사투리는 어려워요. / 부산 사투리가 어려워요. / 부산 사투리는 어렵습니다."] },
    { type: "ordre", question: "Pourquoi tu fais ça ?", mots: ["와", "그라노?"], reponses: ["와 그라노?"] },
    { type: "dictee", audio: "마이 무라.", traduction: "Mange bien.", reponses: ["마이 무라."] },
  ],
});
