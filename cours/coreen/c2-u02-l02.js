Cours.lecon("coreen", {
  id: "c2-u02-l02",
  titre: "La presse",
  objectifs: ["Décoder un titre de presse", "Connaître les mots de l'actualité", "Repérer la prudence du journaliste"],
  vocabulaire: [
    { id: "ko.jeongbu", en: "정부", rom: "jeongbu", fr: "gouvernement", exemple: { en: "정부가 대책을 발표했다.", rom: "jeongbuga daechaegeul balpyohaetda.", fr: "Le gouvernement a annoncé des mesures." } },
    { id: "ko.nollan", en: "논란", rom: "nollan", fr: "controverse", exemple: { en: "새 법을 두고 논란이 크다.", rom: "sae beobeul dugo nollani keuda.", fr: "La nouvelle loi suscite une vive controverse." } },
    { id: "ko.mulga", en: "물가", rom: "mulga", fr: "les prix (niveau général)", note: "Prononcé « mul-kka ».", exemple: { en: "물가가 석 달째 올랐다.", rom: "mulgaga seok daljjae ollatda.", fr: "Les prix montent depuis trois mois." } },
    { id: "ko.gija", en: "기자", rom: "gija", fr: "journaliste", exemple: { en: "기자가 현장에서 전했다.", rom: "gijaga hyeonjangeseo jeonhaetda.", fr: "Le journaliste a rapporté les faits depuis les lieux." } },
    { id: "ko.yeoron", en: "여론", rom: "yeoron", fr: "opinion publique", exemple: { en: "여론이 빠르게 바뀌고 있다.", rom: "yeoroni ppareuge bakkwigo itda.", fr: "L'opinion publique change vite." } },
    { id: "ko.eun-geoseuro-allyeojyeotda", en: "〜(으)ㄴ 것으로 알려졌다", rom: "eun geoseuro allyeojyeotda", fr: "on rapporte que", exemple: { en: "두 사람은 합의한 것으로 알려졌다.", rom: "du sarameun habuihan geoseuro allyeojyeotda.", fr: "Les deux personnes seraient parvenues à un accord." } },
  ],
  grammaire: `## Les titres
| Procédé | Exemple |
|---|---|
| particules supprimées | *정부 대책 발표* |
| nom final | *물가 상승* hausse des prix |
| caractères isolés | *美* États-Unis, *日* Japon, *中* Chine, *北* Corée du Nord |

## Du titre à la phrase
*정부 대책 발표* → *정부**가** 대책**을** 발표**했다**.*

## Le journaliste reste prudent
| Forme | Sens |
|---|---|
| *-(으)ㄴ 것으로 알려졌다* | on rapporte que |
| *-(으)ㄹ 전망이다* | on prévoit que |
| *-다고 밝혔다* | a déclaré que |
| *-에 따르면* | selon |

## Les rubriques
*정치* (jeongchi) politique, *경제* (gyeongje) économie, *사회* (sahoe) société, *문화* (munhwa) culture, *사설* (saseol) éditorial`,
  romanisation: {"발표했다":"balpyohaetda","발표하였다":"balpyohayeotda","여론이 빠르게 바뀌고 있다.":"yeoroni ppareuge bakkwigo itda.","여론이 빨리 바뀌고 있다.":"yeoroni ppalli bakkwigo itda."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 北 » dans un titre", options: ["la Corée du Nord", "le Japon", "le sud"], reponse: "la Corée du Nord" },
    { type: "paires", paires: [["정부", "gouvernement"], ["논란", "controverse"], ["물가", "les prix (niveau général)"], ["기자", "journaliste"], ["여론", "opinion publique"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 물가 상승 »", options: ["hausse des prix", "montée des eaux", "baisse des salaires"], reponse: "hausse des prix" },
    { type: "ordre", question: "Le gouvernement a annoncé des mesures.", mots: ["정부가", "대책을", "발표했다."], reponses: ["정부가 대책을 발표했다."] },
    { type: "trous", question: "정부가 대책을 ___. (écrit, passé)", indice: "a annoncé", reponses: ["발표했다 / 발표하였다"] },
    { type: "dictee", audio: "새 법을 두고 논란이 크다.", traduction: "La nouvelle loi suscite une vive controverse.", reponses: ["새 법을 두고 논란이 크다."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« -(으)ㄹ 전망이다 »", options: ["on prévoit que", "on regrette que", "on a prouvé que"], reponse: "on prévoit que" },
    { type: "ecoute", audio: "물가가 석 달째 올랐다.", traduction: "Les prix montent depuis trois mois.", options: ["물가가 석 달째 올랐다.", "기자가 현장에서 전했다.", "여론이 빠르게 바뀌고 있다."], reponse: "물가가 석 달째 올랐다." },
    { type: "traduction", sens: "fr-en", question: "L'opinion publique change vite. (écrit)", reponses: ["여론이 빠르게 바뀌고 있다. / 여론이 빨리 바뀌고 있다."] },
    { type: "ordre", question: "Les deux personnes seraient parvenues à un accord.", mots: ["두", "사람은", "합의한", "것으로", "알려졌다."], reponses: ["두 사람은 합의한 것으로 알려졌다."] },
    { type: "dictee", audio: "여론이 빠르게 바뀌고 있다.", traduction: "L'opinion publique change vite.", reponses: ["여론이 빠르게 바뀌고 있다."] },
  ],
});
