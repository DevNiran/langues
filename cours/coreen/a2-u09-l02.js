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
    { id: "ko.yakguk", en: "약국", rom: "yakguk", fr: "pharmacie", exemple: { en: "근처에 약국이 있어요?", rom: "geuncheoe yakgugi isseoyo?", fr: "Y a-t-il une pharmacie près d'ici ?" } },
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
- *알레르기가 있어요.* (allereugiga isseoyo) — J'ai une allergie.

## Le médecin parle
| Coréen | Français |
|---|---|
| *어디가 아프세요?* (eodiga apeuseyo) | Où avez-vous mal ? |
| *언제부터 아팠어요?* (eonjebuteo apasseoyo) | Depuis quand ? |
| *하루에 세 번* (harue se beon) | trois fois par jour |
| *식후 30분* (sikhu samsip bun) | une demi-heure après le repas |

## Guérir
*푹 쉬세요.* (puk swiseyo) — Reposez-vous bien. *빨리 나으세요!* (ppalli naeuseyo) — Bon rétablissement !

## Urgences
**119** ambulance et pompiers, **112** police.`,
  romanisation: {"아파요":"apayo","배가 아파요.":"baega apayo.","배 아파요.":"bae apayo.","감기에 걸렸어요.":"gamgie geollyeosseoyo.","감기 걸렸어요.":"gamgi geollyeosseoyo."},
  exercices: [
    { type: "trous", question: "머리가 ___.", indice: "ai mal", reponses: ["아파요"] },
    { type: "paires", paires: [["아파요", "avoir mal / être malade"], ["열", "fièvre"], ["감기", "rhume"], ["약", "médicament"], ["병원", "hôpital / cabinet médical"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 하루에 세 번 »", options: ["trois fois par jour", "tous les trois jours", "pendant trois jours"], reponse: "trois fois par jour" },
    { type: "ordre", question: "J'ai de la fièvre depuis hier soir.", mots: ["어젯밤부터", "열이", "나요."], reponses: ["어젯밤부터 열이 나요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 기침이 나요 »", options: ["je tousse", "j'ai de la fièvre", "j'ai mal au dos"], reponse: "je tousse" },
    { type: "dictee", audio: "식사 후에 약을 드세요.", traduction: "Prenez le médicament après le repas.", reponses: ["식사 후에 약을 드세요."] },
    { type: "traduction", sens: "fr-en", question: "J'ai mal au ventre.", reponses: ["배가 아파요. / 배 아파요."] },
    { type: "ecoute", audio: "병원에 가야 해요.", traduction: "Il faut que j'aille chez le médecin.", options: ["병원에 가야 해요.", "여기 좀 도와주세요!", "근처에 약국이 있어요?"], reponse: "병원에 가야 해요." },
    { type: "traduction", sens: "fr-en", question: "J'ai attrapé un rhume.", reponses: ["감기에 걸렸어요. / 감기 걸렸어요."] },
    { type: "ordre", question: "Y a-t-il une pharmacie près d'ici ?", mots: ["근처에", "약국이", "있어요?"], reponses: ["근처에 약국이 있어요?"] },
    { type: "dictee", audio: "여기 좀 도와주세요!", traduction: "Aidez-moi, par ici !", reponses: ["여기 좀 도와주세요!"] },
  ],
});
