Cours.lecon("coreen", {
  id: "a1-u11-l01",
  titre: "Vouloir et pouvoir",
  objectifs: ["Dire ce qu'on veut faire", "Dire ce qu'on peut faire", "Demander la capacité"],
  vocabulaire: [
    { id: "ko.go-sipeoyo", en: "〜고 싶어요", rom: "go sipeoyo", fr: "vouloir / avoir envie de", exemple: { en: "한국에 가고 싶어요.", rom: "hanguge gago sipeoyo.", fr: "J'ai envie d'aller en Corée." } },
    { id: "ko.eul-su-isseoyo", en: "〜(으)ㄹ 수 있어요", rom: "eul su isseoyo", fr: "pouvoir", exemple: { en: "한글을 읽을 수 있어요.", rom: "hangeureul ilgeul su isseoyo.", fr: "Je sais lire le hangul." } },
    { id: "ko.eul-su-eopseoyo", en: "〜(으)ㄹ 수 없어요", rom: "eul su eopseoyo", fr: "ne pas pouvoir (être dans l'impossibilité)", exemple: { en: "오늘은 갈 수 없어요.", rom: "oneureun gal su eopseoyo.", fr: "Je ne peux pas y aller aujourd'hui." } },
    { id: "ko.swigo-sipeoyo", en: "쉬고 싶어요", rom: "swigo sipeoyo", fr: "vouloir se reposer", exemple: { en: "좀 쉬고 싶어요.", rom: "jom swigo sipeoyo.", fr: "J'aimerais me reposer un peu." } },
    { id: "ko.suyeong", en: "수영", rom: "suyeong", fr: "natation", exemple: { en: "수영할 수 있어요?", rom: "suyeonghal su isseoyo?", fr: "Sais-tu nager ?" } },
    { id: "ko.piryohaeyo", en: "필요해요", rom: "piryohaeyo", fr: "avoir besoin de", exemple: { en: "도움이 필요해요.", rom: "doumi piryohaeyo.", fr: "J'ai besoin d'aide." } },
  ],
  grammaire: `## Vouloir faire : radical + 고 싶어요
*먹다 → 먹**고 싶어요*** (meokgo sipeoyo). Négatif : *먹고 싶**지 않아요*** ou ***안** 먹고 싶어요*.

Pour **quelqu'un d'autre** : *가고 싶어**해요*** (gago sipeohaeyo).

## Pouvoir : radical + (으)ㄹ 수 있어요
| Radical | Forme |
|---|---|
| voyelle *가-* | *갈 수 있어요* (gal su isseoyo) |
| consonne *먹-* | *먹**을** 수 있어요* (meogeul su isseoyo) |

*수* est « la possibilité » : elle **existe** (있어요) ou **pas** (없어요).

## Vouloir une chose
*커피 **마시고 싶어요**.* Ou *커피 **주세요***. On ne dit pas « 커피 싶어요 ».`,
  romanisation: {"고":"go","수":"su","갈 수 있어요.":"gal su isseoyo","가고 싶어요.":"gago sipeoyo","갈 수 없어요.":"gal su eopseoyo","먹고 싶어요.":"meokgo sipeoyo","밥 먹고 싶어요.":"bap meokgo sipeoyo","수영할 수 있어요?":"suyeonghal su isseoyo","수영할 줄 알아요?":"suyeonghal jul arayo"},
  exercices: [
    { type: "trous", question: "한국에 가___ 싶어요.", indice: "(envie)", reponses: ["고"] },
    { type: "paires", paires: [["〜고 싶어요", "vouloir / avoir envie de"], ["〜(으)ㄹ 수 있어요", "pouvoir"], ["〜(으)ㄹ 수 없어요", "ne pas pouvoir (être dans l'impossibilité)"], ["쉬고 싶어요", "vouloir se reposer"], ["수영", "natation"]] },
    { type: "trous", question: "한글을 읽을 ___ 있어요.", indice: "(possibilité)", reponses: ["수"] },
    { type: "ordre", question: "J'ai envie d'aller en Corée.", mots: ["한국에", "가고", "싶어요."], reponses: ["한국에 가고 싶어요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je peux y aller. »", options: ["갈 수 있어요.", "가고 싶어요.", "갈 수 없어요."], reponse: "갈 수 있어요." },
    { type: "dictee", audio: "한글을 읽을 수 있어요.", traduction: "Je sais lire le hangul.", reponses: ["한글을 읽을 수 있어요."] },
    { type: "traduction", sens: "fr-en", question: "J'ai envie de manger.", reponses: ["먹고 싶어요. / 밥 먹고 싶어요."] },
    { type: "ecoute", audio: "오늘은 갈 수 없어요.", traduction: "Je ne peux pas y aller aujourd'hui.", options: ["오늘은 갈 수 없어요.", "좀 쉬고 싶어요.", "수영할 수 있어요?"], reponse: "오늘은 갈 수 없어요." },
    { type: "traduction", sens: "fr-en", question: "Sais-tu nager ?", reponses: ["수영할 수 있어요? / 수영할 줄 알아요?"] },
    { type: "ordre", question: "Sais-tu nager ?", mots: ["수영할", "수", "있어요?"], reponses: ["수영할 수 있어요?"] },
    { type: "dictee", audio: "좀 쉬고 싶어요.", traduction: "J'aimerais me reposer un peu.", reponses: ["좀 쉬고 싶어요."] },
  ],
});
