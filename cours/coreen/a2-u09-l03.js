Cours.lecon("coreen", {
  id: "a2-u09-l03",
  titre: "À l'hôtel",
  objectifs: ["Donner sa réservation", "Demander un service", "Signaler un problème"],
  vocabulaire: [
    { id: "ko.yeyak", en: "예약", rom: "yeyak", fr: "réservation", exemple: { en: "어제 방을 예약했어요.", rom: "eoje bangeul yeyakaesseoyo.", fr: "J'ai réservé une chambre hier." } },
    { id: "ko.bang", en: "방", rom: "bang", fr: "chambre", exemple: { en: "조용한 방 있어요?", rom: "joyonghan bang isseoyo?", fr: "Avez-vous une chambre calme ?" } },
    { id: "ko.yeolsoe", en: "열쇠", rom: "yeolsoe", fr: "clé", exemple: { en: "방 열쇠를 잃어버렸어요.", rom: "bang yeolsoereul ireobeoryeosseoyo.", fr: "J'ai perdu la clé de la chambre." } },
    { id: "ko.sugeon", en: "수건", rom: "sugeon", fr: "serviette", exemple: { en: "수건 두 장 더 주세요.", rom: "sugeon du jang deo juseyo.", fr: "Deux serviettes de plus, s'il vous plaît." } },
    { id: "ko.gojang-nada", en: "고장 나다", rom: "gojang nada", fr: "tomber en panne", exemple: { en: "에어컨이 고장 났어요.", rom: "eeokeoni gojang nasseoyo.", fr: "La climatisation est en panne." } },
    { id: "ko.jim", en: "짐", rom: "jim", fr: "bagages", exemple: { en: "짐을 맡길 수 있어요?", rom: "jimeul matgil su isseoyo?", fr: "Puis-je laisser mes bagages ?" } },
    { id: "ko.josik", en: "조식", rom: "josik", fr: "petit-déjeuner (d'hôtel)", exemple: { en: "조식은 몇 시부터예요?", rom: "josigeun myeot sibuteoyeyo?", fr: "Le petit-déjeuner est à partir de quelle heure ?" } },
  ],
  grammaire: `## À la réception
| Coréen | Français |
|---|---|
| *예약했어요. 뒤퐁이에요.* | J'ai réservé, au nom de Dupont. |
| *체크인하고 싶어요.* (chekeuinhago sipeoyo) | Je voudrais prendre ma chambre. |
| *체크아웃은 몇 시예요?* | À quelle heure faut-il partir ? |
| *와이파이 비밀번호가 뭐예요?* (waipai bimilbeonhoga mwoyeyo) | Quel est le mot de passe du wifi ? |

## Combien de nuits ?
*일박* (ilbak) 1 nuit, *이박 삼일* (ibak samil) 2 nuits et 3 jours : nombres **sino-coréens**.

## Signaler un problème
| Coréen | Français |
|---|---|
| *방이 추워요.* (bangi chuwoyo) | La chambre est froide. |
| *너무 시끄러워요.* (neomu sikkeureowoyo) | C'est trop bruyant. |
| *뜨거운 물이 안 나와요.* | Il n'y a pas d'eau chaude. |

## Lit ou sol ?
*침대방* (chimdaebang) chambre avec lit ; *온돌방* (ondolbang) chambre coréenne, on dort sur un matelas posé au sol chauffé.`,
  romanisation: {"예약했어요":"yeyakaesseoyo","고장":"gojang","조용한 방 있어요?":"joyonghan bang isseoyo?","조용한 방이 있어요?":"joyonghan bangi isseoyo?"},
  exercices: [
    { type: "trous", question: "어제 방을 ___.", indice: "ai réservé", reponses: ["예약했어요"] },
    { type: "paires", paires: [["예약", "réservation"], ["방", "chambre"], ["열쇠", "clé"], ["수건", "serviette"], ["고장 나다", "tomber en panne"]] },
    { type: "trous", question: "에어컨이 ___ 났어요.", indice: "en panne", reponses: ["고장"] },
    { type: "ordre", question: "J'ai réservé une chambre hier.", mots: ["어제", "방을", "예약했어요."], reponses: ["어제 방을 예약했어요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 이박 삼일 »", options: ["deux nuits, trois jours", "deux ou trois nuits", "le deux mars"], reponse: "deux nuits, trois jours" },
    { type: "dictee", audio: "조용한 방 있어요?", traduction: "Avez-vous une chambre calme ?", reponses: ["조용한 방 있어요?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 온돌방 »", options: ["chambre où l'on dort au sol", "chambre avec vue", "salle de bains"], reponse: "chambre où l'on dort au sol" },
    { type: "ecoute", audio: "방 열쇠를 잃어버렸어요.", traduction: "J'ai perdu la clé de la chambre.", options: ["방 열쇠를 잃어버렸어요.", "수건 두 장 더 주세요.", "에어컨이 고장 났어요."], reponse: "방 열쇠를 잃어버렸어요." },
    { type: "traduction", sens: "fr-en", question: "Avez-vous une chambre calme ?", reponses: ["조용한 방 있어요? / 조용한 방이 있어요?"] },
    { type: "ordre", question: "Le petit-déjeuner est à partir de quelle heure ?", mots: ["조식은", "몇", "시부터예요?"], reponses: ["조식은 몇 시부터예요?"] },
    { type: "dictee", audio: "짐을 맡길 수 있어요?", traduction: "Puis-je laisser mes bagages ?", reponses: ["짐을 맡길 수 있어요?"] },
  ],
});
