Cours.lecon("coreen", {
  id: "c2-u03-l01",
  titre: "Dialectes et détails de prononciation",
  objectifs: ["Situer les accents", "Connaître les voyelles longues", "Affiner les consonnes tendues"],
  vocabulaire: [
    { id: "ko.eogyang", en: "억양", rom: "eogyang", fr: "intonation", note: "Prononcé « eo-gyang ».", exemple: { en: "서울 억양은 부드러워요.", rom: "seoul eogyangeun budeureowoyo.", fr: "L'intonation de Séoul est douce." } },
    { id: "ko.pyojuneo", en: "표준어", rom: "pyojuneo", fr: "langue standard", exemple: { en: "뉴스는 표준어로 해요.", rom: "nyuseuneun pyojuneoro haeyo.", fr: "Les informations sont en langue standard." } },
    { id: "ko.honjeo-opseoye", en: "혼저 옵서예", rom: "honjeo opseoye", fr: "soyez les bienvenus (Jeju)", exemple: { en: "제주도에 혼저 옵서예!", rom: "jejudoe honjeo opseoye!", fr: "Bienvenue à Jeju !" } },
    { id: "ko.geosigi", en: "거시기", rom: "geosigi", fr: "le machin / tu sais quoi (Jeolla)", exemple: { en: "거시기, 그거 있잖아.", rom: "geosigi, geugeo itjana.", fr: "Le machin, là, tu sais." } },
    { id: "ko.nun", en: "눈", rom: "nun", fr: "œil / neige", note: "Neige : voyelle longue, traditionnellement.", exemple: { en: "눈에 눈이 들어갔어요.", rom: "nune nuni deureogasseoyo.", fr: "De la neige m'est entrée dans l'œil." } },
    { id: "ko.bareum", en: "발음", rom: "bareum", fr: "prononciation", exemple: { en: "발음이 정말 좋으시네요.", rom: "bareumi jeongmal joeusineyo.", fr: "Votre prononciation est vraiment bonne." } },
  ],
  grammaire: `## Tour des dialectes
| Région | Trait |
|---|---|
| Gyeonggi (Séoul) | base du standard |
| Gyeongsang (Busan, Daegu) | mélodie, *-노 / -나* |
| Jeolla (Gwangju) | *-잉, 거시기, -부러* |
| Chungcheong (Daejeon) | lent, *-유* : *그래유~* |
| Gangwon | *-드래요* |
| **Jeju** | si différent que l'UNESCO le classe à part, « en danger » |

## Les voyelles longues
Traditionnellement : *눈* œil (court), *눈ː* neige (long) ; *말* cheval, *말ː* parole. Les **jeunes ne les distinguent plus**.

## Trois consonnes, trois souffles
| Douce | Aspirée | Tendue |
|---|---|---|
| *달* dal lune | *탈* tal masque | *딸* ttal fille |
| *불* bul feu | *풀* pul herbe | *뿔* ppul corne |
| *자다* dormir | *차다* froid, donner un coup de pied | *짜다* salé |

À Séoul, la **hauteur** aide : la voyelle est plus **haute** après une consonne aspirée ou tendue qu’après une douce.

## Le durcissement
*학교* → « hak**kk**yo », *먹다* → « meok**tt**a », *할 거예요* → « hal **kk**eoyeyo »`,
  romanisation: {"발음":"bareum","뉴스는 표준어로 해요.":"nyuseuneun pyojuneoro haeyo","뉴스는 표준어로 합니다.":"nyuseuneun pyojuneoro hamnida"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 딸 »", options: ["fille", "lune", "masque"], reponse: "fille" },
    { type: "paires", paires: [["억양", "intonation"], ["표준어", "langue standard"], ["혼저 옵서예", "soyez les bienvenus (Jeju)"], ["거시기", "le machin / tu sais quoi (Jeolla)"], ["눈", "œil / neige"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 풀 »", options: ["herbe", "feu", "corne"], reponse: "herbe" },
    { type: "ordre", question: "L'intonation de Séoul est douce.", mots: ["서울", "억양은", "부드러워요."], reponses: ["서울 억양은 부드러워요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le parler le plus éloigné du standard", options: ["Jeju", "Séoul", "Daejeon"], reponse: "Jeju" },
    { type: "dictee", audio: "뉴스는 표준어로 해요.", traduction: "Les informations sont en langue standard.", reponses: ["뉴스는 표준어로 해요."] },
    { type: "trous", question: "___이 정말 좋으시네요.", indice: "prononciation", reponses: ["발음"] },
    { type: "ecoute", audio: "제주도에 혼저 옵서예!", traduction: "Bienvenue à Jeju !", options: ["제주도에 혼저 옵서예!", "거시기, 그거 있잖아.", "눈에 눈이 들어갔어요."], reponse: "제주도에 혼저 옵서예!" },
    { type: "traduction", sens: "fr-en", question: "Les informations sont en langue standard.", reponses: ["뉴스는 표준어로 해요. / 뉴스는 표준어로 합니다."] },
    { type: "ordre", question: "Votre prononciation est vraiment bonne.", mots: ["발음이", "정말", "좋으시네요."], reponses: ["발음이 정말 좋으시네요."] },
    { type: "dictee", audio: "눈에 눈이 들어갔어요.", traduction: "De la neige m'est entrée dans l'œil.", reponses: ["눈에 눈이 들어갔어요."] },
  ],
});
