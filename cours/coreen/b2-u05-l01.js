Cours.lecon("coreen", {
  id: "b2-u05-l01",
  titre: "던, 았던, 더라고요",
  objectifs: ["Évoquer un souvenir", "Rapporter ce qu'on a constaté soi-même", "Distinguer 던 et 았던"],
  vocabulaire: [
    { id: "ko.danideon", en: "다니던", rom: "danideon", fr: "(que je) fréquentais", exemple: { en: "여기가 제가 다니던 학교예요.", rom: "yeogiga jega danideon hakgyoyeyo.", fr: "C'est l'école que je fréquentais." } },
    { id: "ko.gatdeon", en: "갔던", rom: "gatdeon", fr: "(où je suis) allé une fois", exemple: { en: "작년에 갔던 식당이에요.", rom: "jangnyeone gatdeon sikdangieyo.", fr: "C'est le restaurant où nous sommes allés l'an dernier." } },
    { id: "ko.masideon", en: "마시던", rom: "masideon", fr: "(que je) buvais, pas fini", exemple: { en: "이거 누가 마시던 커피예요?", rom: "igeo nuga masideon keopiyeyo?", fr: "À qui est ce café entamé ?" } },
    { id: "ko.masitdeoragoyo", en: "맛있더라고요", rom: "masitdeoragoyo", fr: "j'ai trouvé ça bon (je l'ai constaté)", exemple: { en: "그 집 냉면이 맛있더라고요.", rom: "geu jip naengmyeoni masitdeoragoyo.", fr: "Leurs nouilles froides sont bonnes, j'ai goûté." } },
    { id: "ko.uldeoragoyo", en: "울더라고요", rom: "uldeoragoyo", fr: "(je l'ai vu) pleurer", exemple: { en: "민수가 혼자 울더라고요.", rom: "minsuga honja uldeoragoyo.", fr: "J'ai vu Minsu pleurer tout seul." } },
    { id: "ko.yennareneun", en: "옛날에는", rom: "yennareneun", fr: "autrefois", exemple: { en: "옛날에는 여기가 논이었어요.", rom: "yennareneun yeogiga nonieosseoyo.", fr: "Autrefois, il y avait des rizières ici." } },
  ],
  grammaire: `## Trois passés devant un nom
| Forme | Sens | Exemple |
|---|---|---|
| *-(으)ㄴ* | fait accompli | *읽**은** 책* le livre que j'ai lu |
| *-던* | habitude passée, ou action **inachevée** | *읽**던** 책* le livre que je lisais |
| *-았/었던* | expérience révolue, une fois | *읽**었던** 책* le livre que j'avais lu |

## -더라고요 : j'y étais, je l'ai vu
On rapporte ce qu'on a **constaté** soi-même et que l'autre ignore.
- *생각보다 비싸**더라고요**.* (saenggakboda bissadeoragoyo) — C'était plus cher que je ne pensais.
- *벌써 갔**더라고요**.* (beolsseo gatdeoragoyo) — Il était déjà parti (je l'ai constaté).

On ne l'emploie **pas** pour ses propres actions (« 제가 갔더라고요 » est faux). Mais pour ses propres sentiments, si : *저는 슬프**더라고요**.*

## La famille de -더
- *-더니* : j'ai vu A, puis B : *아침에 흐리**더니** 비가 와요.* (achime heurideoni biga wayo) — Il faisait gris ce matin, et voilà qu'il pleut.
- *-았/었더니* : j'ai fait A, et résultat : *약을 먹**었더니** 괜찮아졌어요.* (yageul meogeotdeoni gwaenchanajyeosseoyo) — J'ai pris un médicament et ça va mieux.`,
  romanisation: {"다니던 학교":"danideon hakgyo","다니는 학교":"danineun hakgyo","다닐 학교":"danil hakgyo","마시던 커피":"masideon keopi","마신 커피":"masin keopi","마실 커피":"masil keopi","더라고요":"deoragoyo","더니":"deoni","옛날에는 여기가 논이었어요.":"yennareneun yeogiga nonieosseoyo.","옛날에 여기는 논이었어요.":"yennare yeogineun nonieosseoyo.","옛날에는 여기에 논이 있었어요.":"yennareneun yeogie noni isseosseoyo."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« l'école que je fréquentais »", options: ["다니던 학교", "다니는 학교", "다닐 학교"], reponse: "다니던 학교" },
    { type: "paires", paires: [["다니던", "(que je) fréquentais"], ["갔던", "(où je suis) allé une fois"], ["마시던", "(que je) buvais, pas fini"], ["맛있더라고요", "j'ai trouvé ça bon (je l'ai constaté)"], ["울더라고요", "(je l'ai vu) pleurer"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Un café entamé :", options: ["마시던 커피", "마신 커피", "마실 커피"], reponse: "마시던 커피" },
    { type: "ordre", question: "C'est l'école que je fréquentais.", mots: ["여기가", "제가", "다니던", "학교예요."], reponses: ["여기가 제가 다니던 학교예요."] },
    { type: "trous", question: "그 영화 재미있___.", indice: "j'ai constaté", reponses: ["더라고요"] },
    { type: "dictee", audio: "작년에 갔던 식당이에요.", traduction: "C'est le restaurant où nous sommes allés l'an dernier.", reponses: ["작년에 갔던 식당이에요."] },
    { type: "trous", question: "약을 먹었___ 괜찮아졌어요.", indice: "et résultat", reponses: ["더니"] },
    { type: "ecoute", audio: "이거 누가 마시던 커피예요?", traduction: "À qui est ce café entamé ?", options: ["이거 누가 마시던 커피예요?", "그 집 냉면이 맛있더라고요.", "민수가 혼자 울더라고요."], reponse: "이거 누가 마시던 커피예요?" },
    { type: "traduction", sens: "fr-en", question: "Autrefois, il y avait des rizières ici.", reponses: ["옛날에는 여기가 논이었어요. / 옛날에 여기는 논이었어요. / 옛날에는 여기에 논이 있었어요."] },
    { type: "ordre", question: "Autrefois, il y avait des rizières ici.", mots: ["옛날에는", "여기가", "논이었어요."], reponses: ["옛날에는 여기가 논이었어요."] },
    { type: "dictee", audio: "민수가 혼자 울더라고요.", traduction: "J'ai vu Minsu pleurer tout seul.", reponses: ["민수가 혼자 울더라고요."] },
  ],
});
