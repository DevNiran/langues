Cours.lecon("coreen", {
  id: "b1-u05-l01",
  titre: "Le passif : être vu, s'ouvrir",
  objectifs: ["Reconnaître les verbes passifs", "Dire par qui", "Employer 아지다 et 되다"],
  vocabulaire: [
    { id: "ko.boida", en: "보이다", rom: "boida", fr: "être visible / se voir", exemple: { en: "여기서 바다가 보여요.", rom: "yeogiseo badaga boyeoyo.", fr: "D'ici, on voit la mer." } },
    { id: "ko.deullida", en: "들리다", rom: "deullida", fr: "s'entendre", exemple: { en: "소리가 안 들려요.", rom: "soriga an deullyeoyo.", fr: "On n'entend pas le son." } },
    { id: "ko.japida", en: "잡히다", rom: "japida", fr: "être attrapé", exemple: { en: "도둑이 경찰에게 잡혔어요.", rom: "dodugi gyeongcharege japyeosseoyo.", fr: "Le voleur a été attrapé par la police." } },
    { id: "ko.yeollida", en: "열리다", rom: "yeollida", fr: "s'ouvrir", exemple: { en: "문이 저절로 열렸어요.", rom: "muni jeojeollo yeollyeosseoyo.", fr: "La porte s'est ouverte toute seule." } },
    { id: "ko.pallida", en: "팔리다", rom: "pallida", fr: "se vendre", exemple: { en: "이 책은 잘 팔려요.", rom: "i chaegeun jal pallyeoyo.", fr: "Ce livre se vend bien." } },
    { id: "ko.mandeureojida", en: "만들어지다", rom: "mandeureojida", fr: "être fabriqué", exemple: { en: "이 치즈는 프랑스에서 만들어졌어요.", rom: "i chijeuneun peurangseueseo mandeureojyeosseoyo.", fr: "Ce fromage a été fabriqué en France." } },
  ],
  grammaire: `## Un petit suffixe : 이, 히, 리, 기
| Actif | Passif |
|---|---|
| *보다* voir | *보**이**다* être vu |
| *잡다* attraper | *잡**히**다* |
| *열다* ouvrir | *열**리**다* |
| *안다* serrer dans ses bras | *안**기**다* |

Ces verbes s'apprennent un par un.

## Par qui ?
L'auteur prend *에게 / 한테* (personne) ou *에* (chose) : *바람**에** 문이 닫혔어요.* — La porte s'est fermée à cause du vent.

## Sans suffixe : 아 / 어지다
*만들다 → 만들**어지다***, *쓰다 → 써**지다***, *지우다 → 지워**지다*** (s'effacer)

## Les verbes en 하다 : 되다
| Actif | Passif |
|---|---|
| *시작**하다*** commencer | *시작**되다*** |
| *취소**하다*** annuler | *취소**되다*** |
| *사용**하다*** utiliser | *사용**되다*** |

## Le coréen préfère l'actif
« On m'a volé mon sac » se dit plutôt *가방을 **도둑맞았어요*** (gabangeul dodungmajasseoyo).`,
  romanisation: {"잡히다":"japida","잡다":"japda","잡게 하다":"japge hada","들려요":"deullyeoyo","열렸어요":"yeollyeosseoyo","여기서 바다가 보여요.":"yeogiseo badaga boyeoyo.","여기에서 바다가 보여요.":"yeogieseo badaga boyeoyo."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 보여요 »", options: ["on voit / c'est visible", "je montre toujours", "je regarde"], reponse: "on voit / c'est visible" },
    { type: "paires", paires: [["보이다", "être visible / se voir"], ["들리다", "s'entendre"], ["잡히다", "être attrapé"], ["열리다", "s'ouvrir"], ["팔리다", "se vendre"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« être attrapé »", options: ["잡히다", "잡다", "잡게 하다"], reponse: "잡히다" },
    { type: "ordre", question: "D'ici, on voit la mer.", mots: ["여기서", "바다가", "보여요."], reponses: ["여기서 바다가 보여요."] },
    { type: "trous", question: "소리가 안 ___. (들리다)", indice: "s'entend", reponses: ["들려요"] },
    { type: "dictee", audio: "소리가 안 들려요.", traduction: "On n'entend pas le son.", reponses: ["소리가 안 들려요."] },
    { type: "trous", question: "문이 저절로 ___. (열리다, passé)", indice: "s'est ouverte", reponses: ["열렸어요"] },
    { type: "ecoute", audio: "도둑이 경찰에게 잡혔어요.", traduction: "Le voleur a été attrapé par la police.", options: ["도둑이 경찰에게 잡혔어요.", "문이 저절로 열렸어요.", "이 책은 잘 팔려요."], reponse: "도둑이 경찰에게 잡혔어요." },
    { type: "traduction", sens: "fr-en", question: "D'ici, on voit la mer.", reponses: ["여기서 바다가 보여요. / 여기에서 바다가 보여요."] },
    { type: "ordre", question: "Ce fromage a été fabriqué en France.", mots: ["이", "치즈는", "프랑스에서", "만들어졌어요."], reponses: ["이 치즈는 프랑스에서 만들어졌어요."] },
    { type: "dictee", audio: "이 책은 잘 팔려요.", traduction: "Ce livre se vend bien.", reponses: ["이 책은 잘 팔려요."] },
  ],
});
