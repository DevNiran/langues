Cours.lecon("coreen", {
  id: "a2-u10-l01",
  titre: "해야 해요, 해도 돼요, 하면 안 돼요",
  objectifs: ["Dire qu'il faut", "Demander et donner la permission", "Interdire"],
  vocabulaire: [
    { id: "ko.aya", en: "〜아야 / 어야 해요", rom: "aya / eoya haeyo", fr: "il faut / devoir", exemple: { en: "내일 일찍 일어나야 해요.", rom: "naeil iljjik ireonaya haeyo.", fr: "Demain, je dois me lever tôt." } },
    { id: "ko.ado-a2-u10-l01", en: "〜아도 / 어도 돼요", rom: "ado / eodo dwaeyo", fr: "on peut (permission)", exemple: { en: "여기 앉아도 돼요?", rom: "yeogi anjado dwaeyo?", fr: "Je peux m'asseoir ici ?" } },
    { id: "ko.eumyeon-an-dwaeyo", en: "〜(으)면 안 돼요", rom: "eumyeon an dwaeyo", fr: "il ne faut pas / interdit de", exemple: { en: "여기서 담배를 피우면 안 돼요.", rom: "yeogiseo dambaereul piumyeon an dwaeyo.", fr: "Il est interdit de fumer ici." } },
    { id: "ko.ji-maseyo", en: "〜지 마세요", rom: "ji maseyo", fr: "ne faites pas", exemple: { en: "걱정하지 마세요.", rom: "geokjeonghaji maseyo.", fr: "Ne vous inquiétez pas." } },
    { id: "ko.an-ado-dwaeyo", en: "안 〜아도 돼요", rom: "an ado dwaeyo", fr: "pas besoin de", exemple: { en: "내일은 안 와도 돼요.", rom: "naeireun an wado dwaeyo.", fr: "Demain, ce n'est pas la peine de venir." } },
    { id: "ko.kkok", en: "꼭", rom: "kkok", fr: "absolument / sans faute", exemple: { en: "이 약을 꼭 먹어야 해요.", rom: "i yageul kkok meogeoya haeyo.", fr: "Il faut absolument prendre ce médicament." } },
  ],
  grammaire: `## Trois modèles
| Sens | Forme | Exemple |
|---|---|---|
| il faut | radical + *아 / 어**야 해요*** | *가**야 해요*** (gaya haeyo) |
| on peut | radical + *아 / 어**도 돼요*** | *가**도 돼요*** (gado dwaeyo) |
| interdit | radical + *(으)**면 안 돼요*** | *가**면 안 돼요*** (gamyeon an dwaeyo) |

À l'oral, *해요* devient souvent *돼요* dans le premier modèle : *가야 **돼요***.

## Pas obligé n'est pas interdit
- *안 가**도 돼요**.* — Je ne suis **pas obligé** d'y aller.
- *가**면 안 돼요**.* — Il ne **faut pas** y aller.

## Demander la permission
*사진 찍어도 돼요?* (sajin jjigeodo dwaeyo) — Je peux prendre une photo ?
| Oui | Non |
|---|---|
| *네, 돼요. / 네, 찍으세요.* | *아니요, 안 돼요. / 죄송하지만 안 돼요.* |

## Ne faites pas : 지 마세요
*먹**지 마세요*** (meokji maseyo) — n'en mangez pas. Entre amis : *먹**지 마***.

## Au passé
*가야 **했어요*** (gaya haesseoyo) — J'ai dû y aller.`,
  romanisation: {"야":"ya","도":"do","안 와도 돼요.":"an wado dwaeyo.","오면 안 돼요.":"omyeon an dwaeyo.","와야 해요.":"waya haeyo.","걱정하지 마세요.":"geokjeonghaji maseyo.","걱정 마세요.":"geokjeong maseyo."},
  exercices: [
    { type: "trous", question: "내일 일찍 일어나___ 해요.", indice: "il faut", reponses: ["야"] },
    { type: "paires", paires: [["〜아야 / 어야 해요", "il faut / devoir"], ["〜아도 / 어도 돼요", "on peut (permission)"], ["〜(으)면 안 돼요", "il ne faut pas / interdit de"], ["〜지 마세요", "ne faites pas"], ["안 〜아도 돼요", "pas besoin de"]] },
    { type: "trous", question: "여기 앉아___ 돼요?", indice: "(permission)", reponses: ["도"] },
    { type: "ordre", question: "Demain, je dois me lever tôt.", mots: ["내일", "일찍", "일어나야", "해요."], reponses: ["내일 일찍 일어나야 해요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Tu n'es pas obligé de venir. »", options: ["안 와도 돼요.", "오면 안 돼요.", "와야 해요."], reponse: "안 와도 돼요." },
    { type: "dictee", audio: "여기 앉아도 돼요?", traduction: "Je peux m'asseoir ici ?", reponses: ["여기 앉아도 돼요?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 먹으면 안 돼요 »", options: ["il ne faut pas en manger", "on peut en manger", "il faut en manger"], reponse: "il ne faut pas en manger" },
    { type: "ecoute", audio: "여기서 담배를 피우면 안 돼요.", traduction: "Il est interdit de fumer ici.", options: ["여기서 담배를 피우면 안 돼요.", "내일은 안 와도 돼요.", "이 약을 꼭 먹어야 해요."], reponse: "여기서 담배를 피우면 안 돼요." },
    { type: "traduction", sens: "fr-en", question: "Ne vous inquiétez pas.", reponses: ["걱정하지 마세요. / 걱정 마세요."] },
    { type: "ordre", question: "Il faut absolument prendre ce médicament.", mots: ["이", "약을", "꼭", "먹어야", "해요."], reponses: ["이 약을 꼭 먹어야 해요."] },
    { type: "dictee", audio: "내일은 안 와도 돼요.", traduction: "Demain, ce n'est pas la peine de venir.", reponses: ["내일은 안 와도 돼요."] },
  ],
});
