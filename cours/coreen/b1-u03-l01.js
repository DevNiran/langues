Cours.lecon("coreen", {
  id: "b1-u03-l01",
  titre: "-(으)ㄴ 적이 있다 : l'expérience",
  objectifs: ["Parler de ses expériences", "Dire qu'on essaie", "Dire qu'on ne l'a jamais fait"],
  vocabulaire: [
    { id: "ko.eun-jeogi-itda", en: "〜(으)ㄴ 적이 있다", rom: "eun jeogi itda", fr: "avoir déjà fait", exemple: { en: "제주도에 가 본 적이 있어요?", rom: "jejudoe ga bon jeogi isseoyo?", fr: "Êtes-vous déjà allé à Jeju ?" } },
    { id: "ko.a", en: "〜아 / 어 보다", rom: "a / eo boda", fr: "essayer de", exemple: { en: "이 옷 한번 입어 보세요.", rom: "i ot hanbeon ibeo boseyo.", fr: "Essayez donc ce vêtement." } },
    { id: "ko.han-beondo", en: "한 번도", rom: "han beondo", fr: "pas une seule fois", exemple: { en: "한 번도 먹어 본 적이 없어요.", rom: "han beondo meogeo bon jeogi eopseoyo.", fr: "Je n'en ai jamais mangé, pas une fois." } },
    { id: "ko.gyeongheom", en: "경험", rom: "gyeongheom", fr: "expérience", exemple: { en: "정말 좋은 경험이었어요.", rom: "jeongmal joeun gyeongheomieosseoyo.", fr: "C'était vraiment une bonne expérience." } },
    { id: "ko.cheoeum", en: "처음", rom: "cheoeum", fr: "la première fois", exemple: { en: "한국 음식은 오늘 처음이에요.", rom: "hanguk eumsigeun oneul cheoeumieyo.", fr: "C'est la première fois aujourd'hui que je mange coréen." } },
    { id: "ko.yejeone", en: "예전에", rom: "yejeone", fr: "autrefois / avant", exemple: { en: "예전에 부산에 산 적이 있어요.", rom: "yejeone busane san jeogi isseoyo.", fr: "J'ai déjà habité à Busan autrefois." } },
  ],
  grammaire: `## Avoir déjà fait
Verbe au passé en *-(으)ㄴ* + *적이 있어요 / 없어요* :
| Radical | Forme |
|---|---|
| consonne *먹-* | *먹**은 적이 있어요*** |
| voyelle *가-* | *간 **적이 있어요*** |

On ajoute souvent *보다* (essayer) : *먹어 **본 적이 있어요*** (meogeo bon jeogi isseoyo).

## Jamais
*간 적이 **없어요**.* (gan jeogi eopseoyo) — Je n'y suis jamais allé. Plus fort : ***한 번도** 간 적이 없어요*.

## Essayer : 아 / 어 보다
| | |
|---|---|
| *먹**어 보세요*** | goûtez |
| *가 **봤어요*** | j'y suis (déjà) allé, pour voir |

## Attention
*적이 있어요* parle d'une expérience **marquante** ou lointaine, jamais d'hier ni d'un geste de tous les jours : *어제 커피를 마신 적이 있어요* ✘`,
  romanisation: {"적":"jeok","간 적이 없어요.":"gan jeogi eopseoyo.","갈 적이 없어요.":"gal jeogi eopseoyo.","가는 적이 있어요.":"ganeun jeogi isseoyo.","제주도에 가 본 적이 있어요?":"jejudoe ga bon jeogi isseoyo?","제주도에 간 적이 있어요?":"jejudoe gan jeogi isseoyo?","제주도에 가 봤어요?":"jejudoe ga bwasseoyo?"},
  exercices: [
    { type: "trous", question: "가 본 ___이 있어요?", indice: "(expérience)", reponses: ["적"] },
    { type: "paires", paires: [["〜(으)ㄴ 적이 있다", "avoir déjà fait"], ["〜아 / 어 보다", "essayer de"], ["한 번도", "pas une seule fois"], ["경험", "expérience"], ["처음", "la première fois"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 입어 보세요 »", options: ["essayez-le (vêtement)", "regardez-le", "enlevez-le"], reponse: "essayez-le (vêtement)" },
    { type: "ordre", question: "Êtes-vous déjà allé à Jeju ?", mots: ["제주도에", "가", "본", "적이", "있어요?"], reponses: ["제주도에 가 본 적이 있어요?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je n'y suis jamais allé. »", options: ["간 적이 없어요.", "갈 적이 없어요.", "가는 적이 있어요."], reponse: "간 적이 없어요." },
    { type: "dictee", audio: "이 옷 한번 입어 보세요.", traduction: "Essayez donc ce vêtement.", reponses: ["이 옷 한번 입어 보세요."] },
    { type: "traduction", sens: "fr-en", question: "Êtes-vous déjà allé à Jeju ?", reponses: ["제주도에 가 본 적이 있어요? / 제주도에 간 적이 있어요? / 제주도에 가 봤어요?"] },
    { type: "ecoute", audio: "한 번도 먹어 본 적이 없어요.", traduction: "Je n'en ai jamais mangé, pas une fois.", options: ["한 번도 먹어 본 적이 없어요.", "정말 좋은 경험이었어요.", "한국 음식은 오늘 처음이에요."], reponse: "한 번도 먹어 본 적이 없어요." },
    { type: "ordre", question: "J'ai déjà habité à Busan autrefois.", mots: ["예전에", "부산에", "산", "적이", "있어요."], reponses: ["예전에 부산에 산 적이 있어요."] },
    { type: "dictee", audio: "한국 음식은 오늘 처음이에요.", traduction: "C'est la première fois aujourd'hui que je mange coréen.", reponses: ["한국 음식은 오늘 처음이에요."] },
  ],
});
