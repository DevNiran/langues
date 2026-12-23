Cours.lecon("coreen", {
  id: "c2-u03-l01",
  titre: "Le tour des dialectes",
  objectifs: ["Situer les accents", "Reconnaître les terminaisons régionales", "Distinguer standard et dialecte"],
  vocabulaire: [
    { id: "ko.pyojuneo", en: "표준어", rom: "pyojuneo", fr: "langue standard", exemple: { en: "뉴스는 표준어로 해요.", rom: "nyuseuneun pyojuneoro haeyo.", fr: "Les informations sont en langue standard." } },
    { id: "ko.honjeo-opseoye", en: "혼저 옵서예", rom: "honjeo opseoye", fr: "soyez les bienvenus (Jeju)", exemple: { en: "제주도에 혼저 옵서예!", rom: "jejudoe honjeo opseoye!", fr: "Bienvenue à Jeju !" } },
    { id: "ko.geosigi", en: "거시기", rom: "geosigi", fr: "le machin / tu sais quoi (Jeolla)", exemple: { en: "거시기, 그거 있잖아.", rom: "geosigi, geugeo itjana.", fr: "Le machin, là, tu sais." } },
    { id: "ko.jiyeok", en: "지역", rom: "jiyeok", fr: "région", exemple: { en: "지역마다 말이 조금씩 달라요.", rom: "jiyeongmada mari jogeumssik dallayo.", fr: "Chaque région parle un peu différemment." } },
    { id: "ko.gohyang", en: "고향", rom: "gohyang", fr: "ville natale / pays natal", exemple: { en: "고향에 가면 사투리를 써요.", rom: "gohyange gamyeon saturireul sseoyo.", fr: "Quand je rentre au pays, je parle en dialecte." } },
    { id: "ko.bukanmal", en: "북한말", rom: "bukanmal", fr: "parler du Nord", exemple: { en: "북한말은 조금 낯설어요.", rom: "bukanmareun jogeum natseoreoyo.", fr: "Le parler du Nord est un peu déroutant." } },
  ],
  grammaire: `## Région par région
| Région | Trait |
|---|---|
| Gyeonggi (Séoul) | base du standard |
| Gyeongsang (Busan, Daegu) | mélodie, *-노 / -나* |
| Jeolla (Gwangju) | *-잉, 거시기, -부러* |
| Chungcheong (Daejeon) | lent, *-유* : *그래유~* |
| Gangwon | *-드래요* |
| **Jeju** | si différent que l'UNESCO le classe à part, « en danger » |

## Au Nord
Le Nord évite les mots anglais et garde le **ㄹ** initial :
| Sud | Nord | |
|---|---|---|
| *여자* | *녀자* | femme |
| *노동* | *로동* | travail |
| *아이스크림* | *얼음보숭이* (dans les dictionnaires) | glace |

## À savoir
Au travail et dans les médias, on passe au standard. En famille ou au pays, le dialecte revient tout seul.`,
  romanisation: {"로동":"rodong","요동":"yodong","오동":"odong","표준어":"pyojuneo","지역마다 말이 조금씩 달라요.":"jiyeongmada mari jogeumssik dallayo.","지역마다 말이 조금 달라요.":"jiyeongmada mari jogeum dallayo."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le parler le plus éloigné du standard", options: ["Jeju", "Séoul", "Daejeon"], reponse: "Jeju" },
    { type: "paires", paires: [["표준어", "langue standard"], ["혼저 옵서예", "soyez les bienvenus (Jeju)"], ["거시기", "le machin / tu sais quoi (Jeolla)"], ["지역", "région"], ["고향", "ville natale / pays natal"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 그래유~ » vient plutôt", options: ["du Chungcheong", "de Busan", "de Jeju"], reponse: "du Chungcheong" },
    { type: "ordre", question: "Les informations sont en langue standard.", mots: ["뉴스는", "표준어로", "해요."], reponses: ["뉴스는 표준어로 해요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Au Nord, « 노동 » se dit", options: ["로동", "요동", "오동"], reponse: "로동" },
    { type: "dictee", audio: "제주도에 혼저 옵서예!", traduction: "Bienvenue à Jeju !", reponses: ["제주도에 혼저 옵서예!"] },
    { type: "trous", question: "뉴스는 ___로 해요.", indice: "langue standard", reponses: ["표준어"] },
    { type: "ecoute", audio: "거시기, 그거 있잖아.", traduction: "Le machin, là, tu sais.", options: ["거시기, 그거 있잖아.", "지역마다 말이 조금씩 달라요.", "고향에 가면 사투리를 써요."], reponse: "거시기, 그거 있잖아." },
    { type: "traduction", sens: "fr-en", question: "Chaque région parle un peu différemment.", reponses: ["지역마다 말이 조금씩 달라요. / 지역마다 말이 조금 달라요."] },
    { type: "ordre", question: "Le parler du Nord est un peu déroutant.", mots: ["북한말은", "조금", "낯설어요."], reponses: ["북한말은 조금 낯설어요."] },
    { type: "dictee", audio: "고향에 가면 사투리를 써요.", traduction: "Quand je rentre au pays, je parle en dialecte.", reponses: ["고향에 가면 사투리를 써요."] },
  ],
});
