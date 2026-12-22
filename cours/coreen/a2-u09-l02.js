Cours.lecon("coreen", {
  id: "a2-u09-l02",
  titre: "Chez le médecin",
  objectifs: ["Dire où on a mal", "Décrire ses symptômes", "Comprendre une ordonnance"],
  vocabulaire: [
    { id: "ko.apayo", en: "아파요", rom: "apayo", fr: "avoir mal / être malade", note: "Dictionnaire : 아프다.", exemple: { en: "머리가 아파요.", rom: "meoriga apayo.", fr: "J'ai mal à la tête." } },
    { id: "ko.yeol", en: "열", rom: "yeol", fr: "fièvre", exemple: { en: "어젯밤부터 열이 나요.", rom: "eojetbambuteo yeori nayo.", fr: "J'ai de la fièvre depuis hier soir." } },
    { id: "ko.gamgi", en: "감기", rom: "gamgi", fr: "rhume", exemple: { en: "감기에 걸렸어요.", rom: "gamgie geollyeosseoyo.", fr: "J'ai attrapé un rhume." } },
    { id: "ko.yak", en: "약", rom: "yak", fr: "médicament", exemple: { en: "식사 후에 약을 드세요.", rom: "siksa hue yageul deuseyo.", fr: "Prenez le médicament après le repas." } },
    { id: "ko.byeongwon", en: "병원", rom: "byeongwon", fr: "hôpital / cabinet médical", exemple: { en: "병원에 가야 해요.", rom: "byeongwone gaya haeyo.", fr: "Il faut que j'aille chez le médecin." } },
    { id: "ko.dowajuseyo", en: "도와주세요", rom: "dowajuseyo", fr: "aidez-moi", exemple: { en: "여기 좀 도와주세요!", rom: "yeogi jom dowajuseyo!", fr: "Aidez-moi, par ici !" } },
  ],
  grammaire: `## Partie du corps + 이 / 가 아파요
| | |
|---|---|
| *머리* meori | tête |
| *목* mok | gorge, cou |
| *배* bae | ventre |
| *이* i | dent |
| *허리* heori | bas du dos |
| *다리* dari | jambe |

## Symptômes
- *기침이 나요.* (gichimi nayo) — Je tousse.
- *콧물이 나요.* (konmuri nayo) — J'ai le nez qui coule.
- *토했어요.* (tohaesseoyo) — J'ai vomi.
- *알레르기가 있어요.* (allereugiga isseoyo)

## Il faut : 아 / 어야 해요
*가**야 해요*** (gaya haeyo), *먹**어야 해요*** (meogeoya haeyo). Aussi *-야 돼요* (dwaeyo).

## Interdit, permis
| | |
|---|---|
| *먹**으면 안 돼요*** | il ne faut pas en manger |
| *먹**어도 돼요*** | vous pouvez en manger |

## Urgences
**119** ambulance et pompiers, **112** police.`,
  romanisation: {"아파요":"apayo","야":"ya","배가 아파요.":"baega apayo","배 아파요.":"bae apayo","감기에 걸렸어요.":"gamgie geollyeosseoyo","감기 걸렸어요.":"gamgi geollyeosseoyo"},
  exercices: [
    { type: "trous", question: "머리가 ___.", indice: "ai mal", reponses: ["아파요"] },
    { type: "paires", paires: [["아파요", "avoir mal / être malade"], ["열", "fièvre"], ["감기", "rhume"], ["약", "médicament"], ["병원", "hôpital / cabinet médical"]] },
    { type: "trous", question: "병원에 가___ 해요.", indice: "il faut", reponses: ["야"] },
    { type: "ordre", question: "J'ai de la fièvre depuis hier soir.", mots: ["어젯밤부터", "열이", "나요."], reponses: ["어젯밤부터 열이 나요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 먹으면 안 돼요 »", options: ["il ne faut pas en manger", "on peut en manger", "il faut en manger"], reponse: "il ne faut pas en manger" },
    { type: "dictee", audio: "식사 후에 약을 드세요.", traduction: "Prenez le médicament après le repas.", reponses: ["식사 후에 약을 드세요."] },
    { type: "traduction", sens: "fr-en", question: "J'ai mal au ventre.", reponses: ["배가 아파요. / 배 아파요."] },
    { type: "ecoute", audio: "병원에 가야 해요.", traduction: "Il faut que j'aille chez le médecin.", options: ["병원에 가야 해요.", "여기 좀 도와주세요!", "머리가 아파요."], reponse: "병원에 가야 해요." },
    { type: "traduction", sens: "fr-en", question: "J'ai attrapé un rhume.", reponses: ["감기에 걸렸어요. / 감기 걸렸어요."] },
    { type: "ordre", question: "J'ai mal à la tête.", mots: ["머리가", "아파요."], reponses: ["머리가 아파요."] },
    { type: "dictee", audio: "여기 좀 도와주세요!", traduction: "Aidez-moi, par ici !", reponses: ["여기 좀 도와주세요!"] },
  ],
});
