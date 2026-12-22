Cours.lecon("coreen", {
  id: "a1-u10-l02",
  titre: "Combien ça coûte ?",
  objectifs: ["Demander un prix", "Trouver sa taille", "Négocier et payer"],
  vocabulaire: [
    { id: "ko.bissayo", en: "비싸요", rom: "bissayo", fr: "c'est cher", exemple: { en: "너무 비싸요.", rom: "neomu bissayo.", fr: "C'est trop cher." } },
    { id: "ko.ssayo", en: "싸요", rom: "ssayo", fr: "c'est bon marché", exemple: { en: "이 가게는 정말 싸요.", rom: "i gageneun jeongmal ssayo.", fr: "Ce magasin est vraiment bon marché." } },
    { id: "ko.kkakka-juseyo", en: "깎아 주세요", rom: "kkakka juseyo", fr: "faites-moi un prix", exemple: { en: "조금만 깎아 주세요.", rom: "jogeumman kkakka juseyo.", fr: "Faites-moi un petit prix." } },
    { id: "ko.igeo", en: "이거", rom: "igeo", fr: "ceci", note: "Là : 그거 (geugeo) ; là-bas : 저거 (jeogeo).", exemple: { en: "이거 하나 주세요.", rom: "igeo hana juseyo.", fr: "Donnez-m'en un comme ça." } },
    { id: "ko.dareun-saek", en: "다른 색", rom: "dareun saek", fr: "une autre couleur", exemple: { en: "다른 색 있어요?", rom: "dareun saek isseoyo?", fr: "Vous l'avez dans une autre couleur ?" } },
    { id: "ko.kadeu", en: "카드", rom: "kadeu", fr: "carte bancaire", exemple: { en: "카드로 계산할게요.", rom: "kadeuro gyesanhalgeyo.", fr: "Je vais payer par carte." } },
  ],
  grammaire: `## Ceci, cela
| près de moi | près de vous | loin |
|---|---|---|
| *이거* | *그거* | *저거* |
| *이 옷* ce vêtement | *그 옷* | *저 옷* |

## Phrases utiles
| Coréen | Français |
|---|---|
| *입어 봐도 돼요?* (ibeo bwado dwaeyo) | Je peux essayer ? |
| *더 큰 거 있어요?* (deo keun geo isseoyo) | Y a-t-il plus grand ? |
| *그냥 보는 거예요.* (geunyang boneun geoyeyo) | Je regarde juste. |
| *봉투 필요하세요?* (bongtu piryohaseyo) | Vous voulez un sac ? |

## Négocier ?
Au **marché**, oui, avec le sourire. En magasin à prix affichés, non.

## Payer
*현금* (hyeongeum) espèces, *카드**로*** par carte : la particule *로* indique le **moyen**.`,
  romanisation: {"비싸요":"bissayo","로":"ro","이거 주세요.":"igeo juseyo","이거 하나 주세요.":"igeo hana juseyo","다른 색 있어요?":"dareun saek isseoyo","다른 색 있나요?":"dareun saek innayo","다른 색도 있어요?":"dareun saekdo isseoyo"},
  exercices: [
    { type: "trous", question: "너무 ___.", indice: "c'est cher", reponses: ["비싸요"] },
    { type: "paires", paires: [["비싸요", "c'est cher"], ["싸요", "c'est bon marché"], ["깎아 주세요", "faites-moi un prix"], ["이거", "ceci"], ["다른 색", "une autre couleur"]] },
    { type: "trous", question: "카드___ 계산할게요.", indice: "par", reponses: ["로"] },
    { type: "ordre", question: "Ce magasin est vraiment bon marché.", mots: ["이", "가게는", "정말", "싸요."], reponses: ["이 가게는 정말 싸요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 깎아 주세요 »", options: ["Faites-moi un prix.", "Coupez-moi les cheveux court.", "Emballez-le."], reponse: "Faites-moi un prix." },
    { type: "dictee", audio: "조금만 깎아 주세요.", traduction: "Faites-moi un petit prix.", reponses: ["조금만 깎아 주세요."] },
    { type: "traduction", sens: "fr-en", question: "Donnez-moi ceci, s'il vous plaît.", reponses: ["이거 주세요. / 이거 하나 주세요."] },
    { type: "ecoute", audio: "이거 하나 주세요.", traduction: "Donnez-m'en un comme ça.", options: ["이거 하나 주세요.", "다른 색 있어요?", "너무 비싸요."], reponse: "이거 하나 주세요." },
    { type: "traduction", sens: "fr-en", question: "Vous l'avez dans une autre couleur ?", reponses: ["다른 색 있어요? / 다른 색 있나요? / 다른 색도 있어요?"] },
    { type: "ordre", question: "C'est trop cher.", mots: ["너무", "비싸요."], reponses: ["너무 비싸요."] },
    { type: "dictee", audio: "다른 색 있어요?", traduction: "Vous l'avez dans une autre couleur ?", reponses: ["다른 색 있어요?"] },
  ],
});
