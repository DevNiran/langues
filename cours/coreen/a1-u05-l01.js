Cours.lecon("coreen", {
  id: "a1-u05-l01",
  titre: "-아요 / -어요",
  objectifs: ["Conjuguer au présent poli", "Choisir 아요 ou 어요", "Connaître les contractions"],
  vocabulaire: [
    { id: "ko.gayo", en: "가요", rom: "gayo", fr: "aller (je vais)", note: "Dictionnaire : 가다.", exemple: { en: "지금 학교에 가요.", rom: "jigeum hakgyoe gayo.", fr: "Je vais à l'école maintenant." } },
    { id: "ko.meogeoyo", en: "먹어요", rom: "meogeoyo", fr: "manger (je mange)", note: "Dictionnaire : 먹다.", exemple: { en: "저는 빵을 먹어요.", rom: "jeoneun ppangeul meogeoyo.", fr: "Je mange du pain." } },
    { id: "ko.masyeoyo", en: "마셔요", rom: "masyeoyo", fr: "boire (je bois)", note: "Dictionnaire : 마시다.", exemple: { en: "매일 커피를 마셔요.", rom: "maeil keopireul masyeoyo.", fr: "Je bois du café tous les jours." } },
    { id: "ko.haeyo", en: "해요", rom: "haeyo", fr: "faire (je fais)", note: "Dictionnaire : 하다.", exemple: { en: "주말에 운동을 해요.", rom: "jumare undongeul haeyo.", fr: "Le week-end, je fais du sport." } },
    { id: "ko.bwayo", en: "봐요", rom: "bwayo", fr: "voir / regarder", note: "Dictionnaire : 보다.", exemple: { en: "저녁에 영화를 봐요.", rom: "jeonyeoge yeonghwareul bwayo.", fr: "Le soir, je regarde un film." } },
    { id: "ko.maeil", en: "매일", rom: "maeil", fr: "tous les jours", exemple: { en: "매일 한국어를 공부해요.", rom: "maeil hangugeoreul gongbuhaeyo.", fr: "J'étudie le coréen tous les jours." } },
  ],
  grammaire: `## Partir du radical
*먹**다*** : on retire *다* → *먹-*

## 아요 ou 어요 ?
| Dernière voyelle | Fin | Exemple |
|---|---|---|
| **ㅏ, ㅗ** | *아요* | *살다 → 살**아요*** (sarayo) habiter |
| autre | *어요* | *먹다 → 먹**어요*** |
| *하다* | ***해요*** | *공부하다 → 공부**해요*** |

## Les voyelles fusionnent
| | |
|---|---|
| *가 + 아요* | *가요* |
| *오 + 아요* | *와요* (wayo) venir |
| *마시 + 어요* | *마셔요* |
| *배우 + 어요* | *배워요* (baewoyo) apprendre |

## Une forme, quatre emplois
Pas de personne : *가요* = je vais, il va… Et le ton fait la phrase :
*가요.* il y va / *가요?* il y va ? / *가요!* allons-y !`,
  romanisation: {"먹어요":"meogeoyo","먹아요":"meogayo","먹해요":"meokaeyo","살아요":"sarayo","살어요":"sareoyo","살해요":"salhaeyo","마셔요":"masyeoyo","빵을 먹어요.":"ppangeul meogeoyo","저는 빵을 먹어요.":"jeoneun ppangeul meogeoyo","매일 공부해요.":"maeil gongbuhaeyo","저는 매일 공부해요.":"jeoneun maeil gongbuhaeyo"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "먹다", options: ["먹어요", "먹아요", "먹해요"], reponse: "먹어요" },
    { type: "paires", paires: [["가요", "aller (je vais)"], ["먹어요", "manger (je mange)"], ["마셔요", "boire (je bois)"], ["해요", "faire (je fais)"], ["봐요", "voir / regarder"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "살다", options: ["살아요", "살어요", "살해요"], reponse: "살아요" },
    { type: "ordre", question: "Je vais à l'école maintenant.", mots: ["지금", "학교에", "가요."], reponses: ["지금 학교에 가요."] },
    { type: "trous", question: "매일 커피를 ___. (마시다)", indice: "bois", reponses: ["마셔요"] },
    { type: "dictee", audio: "저는 빵을 먹어요.", traduction: "Je mange du pain.", reponses: ["저는 빵을 먹어요."] },
    { type: "traduction", sens: "fr-en", question: "Je mange du pain.", reponses: ["빵을 먹어요. / 저는 빵을 먹어요."] },
    { type: "ecoute", audio: "매일 커피를 마셔요.", traduction: "Je bois du café tous les jours.", options: ["매일 커피를 마셔요.", "주말에 운동을 해요.", "저녁에 영화를 봐요."], reponse: "매일 커피를 마셔요." },
    { type: "traduction", sens: "fr-en", question: "J'étudie tous les jours.", reponses: ["매일 공부해요. / 저는 매일 공부해요."] },
    { type: "ordre", question: "J'étudie le coréen tous les jours.", mots: ["매일", "한국어를", "공부해요."], reponses: ["매일 한국어를 공부해요."] },
    { type: "dictee", audio: "저녁에 영화를 봐요.", traduction: "Le soir, je regarde un film.", reponses: ["저녁에 영화를 봐요."] },
  ],
});
