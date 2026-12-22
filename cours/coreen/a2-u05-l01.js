Cours.lecon("coreen", {
  id: "a2-u05-l01",
  titre: "Le progressif",
  objectifs: ["Dire ce qu'on est en train de faire", "Distinguer action et état", "Dire depuis quand"],
  vocabulaire: [
    { id: "ko.go-isseoyo", en: "〜고 있어요", rom: "go isseoyo", fr: "être en train de", exemple: { en: "지금 밥을 먹고 있어요.", rom: "jigeum babeul meokgo isseoyo.", fr: "Je suis en train de manger." } },
    { id: "ko.gidarigo-isseoyo", en: "기다리고 있어요", rom: "gidarigo isseoyo", fr: "être en train d'attendre", exemple: { en: "버스를 기다리고 있어요.", rom: "beoseureul gidarigo isseoyo.", fr: "J'attends le bus." } },
    { id: "ko.eumyeonseo", en: "〜(으)면서", rom: "eumyeonseo", fr: "tout en", exemple: { en: "음악을 들으면서 공부해요.", rom: "eumageul deureumyeonseo gongbuhaeyo.", fr: "J'étudie en écoutant de la musique." } },
    { id: "ko.ipgo-isseoyo", en: "입고 있어요", rom: "ipgo isseoyo", fr: "porter (un vêtement)", exemple: { en: "빨간 옷을 입고 있어요.", rom: "ppalgan oseul ipgo isseoyo.", fr: "Il porte un vêtement rouge." } },
    { id: "ko.anja-isseoyo", en: "앉아 있어요", rom: "anja isseoyo", fr: "être assis", exemple: { en: "할머니가 의자에 앉아 있어요.", rom: "halmeoniga uijae anja isseoyo.", fr: "La grand-mère est assise sur une chaise." } },
    { id: "ko.dongan", en: "동안", rom: "dongan", fr: "pendant", exemple: { en: "두 시간 동안 걸었어요.", rom: "du sigan dongan georeosseoyo.", fr: "J'ai marché pendant deux heures." } },
  ],
  grammaire: `## Radical + 고 있어요
| | |
|---|---|
| présent | *먹**고 있어요*** |
| passé | *먹**고 있었어요*** (meokgo isseosseoyo) |
| négatif | *먹**고 있지 않아요*** |

Le présent simple *먹어요* peut aussi vouloir dire « je suis en train de ». On ajoute *고 있어요* pour **insister**.

## État qui dure : 아 / 어 있어요
| Action en cours | État après l'action |
|---|---|
| *앉**고 있어요*** il s'assoit | *앉**아 있어요*** il est assis |
| *가**고 있어요*** il est en route | *가 **있어요*** il y est |

## Exception : ce qu'on porte
*입고, 신고* (chaussures), *쓰고* (chapeau, lunettes) *있어요* = il **porte**

## Depuis
*한국어를 **일 년 동안** 배우고 있어요.* (hangugeoreul il nyeon dongan baeugo isseoyo) — J'apprends le coréen depuis un an.`,
  romanisation: {"고":"go","앉아 있어요.":"anja isseoyo","앉고 있어요.":"ango isseoyo","앉았어요?":"anjasseoyo","버스를 기다리고 있어요.":"beoseureul gidarigo isseoyo","버스 기다리고 있어요.":"beoseu gidarigo isseoyo","버스를 기다려요.":"beoseureul gidaryeoyo","동안":"dongan"},
  exercices: [
    { type: "trous", question: "지금 밥을 먹___ 있어요.", indice: "en train de", reponses: ["고"] },
    { type: "paires", paires: [["〜고 있어요", "être en train de"], ["기다리고 있어요", "être en train d'attendre"], ["〜(으)면서", "tout en"], ["입고 있어요", "porter (un vêtement)"], ["앉아 있어요", "être assis"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il est assis. »", options: ["앉아 있어요.", "앉고 있어요.", "앉았어요?"], reponse: "앉아 있어요." },
    { type: "ordre", question: "Je suis en train de manger.", mots: ["지금", "밥을", "먹고", "있어요."], reponses: ["지금 밥을 먹고 있어요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 들으면서 »", options: ["en écoutant", "après avoir écouté", "sans écouter"], reponse: "en écoutant" },
    { type: "dictee", audio: "버스를 기다리고 있어요.", traduction: "J'attends le bus.", reponses: ["버스를 기다리고 있어요."] },
    { type: "traduction", sens: "fr-en", question: "J'attends le bus.", reponses: ["버스를 기다리고 있어요. / 버스 기다리고 있어요. / 버스를 기다려요."] },
    { type: "ecoute", audio: "음악을 들으면서 공부해요.", traduction: "J'étudie en écoutant de la musique.", options: ["음악을 들으면서 공부해요.", "빨간 옷을 입고 있어요.", "할머니가 의자에 앉아 있어요."], reponse: "음악을 들으면서 공부해요." },
    { type: "trous", question: "두 시간 ___ 걸었어요.", indice: "pendant", reponses: ["동안"] },
    { type: "ordre", question: "J'ai marché pendant deux heures.", mots: ["두", "시간", "동안", "걸었어요."], reponses: ["두 시간 동안 걸었어요."] },
    { type: "dictee", audio: "할머니가 의자에 앉아 있어요.", traduction: "La grand-mère est assise sur une chaise.", reponses: ["할머니가 의자에 앉아 있어요."] },
  ],
});
