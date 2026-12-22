Cours.lecon("coreen", {
  id: "b1-u05-l01",
  titre: "Passif et causatif",
  objectifs: ["Reconnaître les verbes passifs", "Faire faire quelque chose", "Employer 게 하다 et 아지다"],
  vocabulaire: [
    { id: "ko.boida", en: "보이다", rom: "boida", fr: "être visible / se voir", exemple: { en: "여기서 바다가 보여요.", rom: "yeogiseo badaga boyeoyo.", fr: "D'ici, on voit la mer." } },
    { id: "ko.deullida", en: "들리다", rom: "deullida", fr: "s'entendre", exemple: { en: "소리가 안 들려요.", rom: "soriga an deullyeoyo.", fr: "On n'entend pas le son." } },
    { id: "ko.japida", en: "잡히다", rom: "japida", fr: "être attrapé", exemple: { en: "도둑이 경찰에게 잡혔어요.", rom: "dodugi gyeongcharege japyeosseoyo.", fr: "Le voleur a été attrapé par la police." } },
    { id: "ko.meogida", en: "먹이다", rom: "meogida", fr: "faire manger / nourrir", exemple: { en: "아기에게 밥을 먹여요.", rom: "agiege babeul meogyeoyo.", fr: "Je donne à manger au bébé." } },
    { id: "ko.ge-hada", en: "〜게 하다", rom: "ge hada", fr: "faire faire / laisser", exemple: { en: "엄마가 숙제를 하게 했어요.", rom: "eommaga sukjereul hage haesseoyo.", fr: "Maman m'a fait faire mes devoirs." } },
    { id: "ko.yeollida", en: "열리다", rom: "yeollida", fr: "s'ouvrir", exemple: { en: "문이 저절로 열렸어요.", rom: "muni jeojeollo yeollyeosseoyo.", fr: "La porte s'est ouverte toute seule." } },
  ],
  grammaire: `## Un petit suffixe : 이, 히, 리, 기
| Actif | Passif |
|---|---|
| *보다* voir | *보**이**다* être vu |
| *잡다* attraper | *잡**히**다* |
| *열다* ouvrir | *열**리**다* |
| *안다* serrer dans ses bras | *안**기**다* |

L'auteur prend *에게 / 한테* (personne) ou *에* (chose).

## Causatif : 이, 히, 리, 기, 우
| Verbe | Faire… |
|---|---|
| *먹다* manger | *먹**이**다* |
| *입다* s'habiller | *입**히**다* habiller |
| *울다* pleurer | *울**리**다* |
| *웃다* rire | *웃**기**다* |
| *자다* dormir | *재**우**다* |

Ces verbes s'apprennent un par un.

## Deux outils réguliers
- *-게 하다* : faire ou laisser faire — *가**게 했어요***
- *-아 / 어지다* : passif de verbes sans suffixe — *만들**어졌어요*** (mandeureojyeosseoyo) a été fabriqué

## 하다 → 되다 / 시키다
*시작**하다*** commencer, *시작**되다*** (doeda) être commencé, *공부**시키다*** (sikida) faire étudier`,
  romanisation: {"잡히다":"japida","잡다":"japda","잡게 하다":"japge hada","들려요":"deullyeoyo","열렸어요":"yeollyeosseoyo","여기서 바다가 보여요.":"yeogiseo badaga boyeoyo","여기에서 바다가 보여요.":"yeogieseo badaga boyeoyo"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 보여요 »", options: ["on voit / c'est visible", "je montre toujours", "je regarde"], reponse: "on voit / c'est visible" },
    { type: "paires", paires: [["보이다", "être visible / se voir"], ["들리다", "s'entendre"], ["잡히다", "être attrapé"], ["먹이다", "faire manger / nourrir"], ["〜게 하다", "faire faire / laisser"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« être attrapé »", options: ["잡히다", "잡다", "잡게 하다"], reponse: "잡히다" },
    { type: "ordre", question: "D'ici, on voit la mer.", mots: ["여기서", "바다가", "보여요."], reponses: ["여기서 바다가 보여요."] },
    { type: "trous", question: "소리가 안 ___. (들리다)", indice: "s'entend", reponses: ["들려요"] },
    { type: "dictee", audio: "소리가 안 들려요.", traduction: "On n'entend pas le son.", reponses: ["소리가 안 들려요."] },
    { type: "trous", question: "문이 저절로 ___. (열리다, passé)", indice: "s'est ouverte", reponses: ["열렸어요"] },
    { type: "ecoute", audio: "도둑이 경찰에게 잡혔어요.", traduction: "Le voleur a été attrapé par la police.", options: ["도둑이 경찰에게 잡혔어요.", "아기에게 밥을 먹여요.", "엄마가 숙제를 하게 했어요."], reponse: "도둑이 경찰에게 잡혔어요." },
    { type: "traduction", sens: "fr-en", question: "D'ici, on voit la mer.", reponses: ["여기서 바다가 보여요. / 여기에서 바다가 보여요."] },
    { type: "ordre", question: "La porte s'est ouverte toute seule.", mots: ["문이", "저절로", "열렸어요."], reponses: ["문이 저절로 열렸어요."] },
    { type: "dictee", audio: "엄마가 숙제를 하게 했어요.", traduction: "Maman m'a fait faire mes devoirs.", reponses: ["엄마가 숙제를 하게 했어요."] },
  ],
});
