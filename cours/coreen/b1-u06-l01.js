Cours.lecon("coreen", {
  id: "b1-u06-l01",
  titre: "Donner son avis",
  objectifs: ["Dire ce qu'on pense", "Être d'accord ou non", "Nuancer"],
  vocabulaire: [
    { id: "ko.saenggakaeyo", en: "생각해요", rom: "saenggakaeyo", fr: "penser", exemple: { en: "어떻게 생각하세요?", rom: "eotteoke saenggakaseyo?", fr: "Qu'en pensez-vous ?" } },
    { id: "ko.eun", en: "〜(으)ㄴ / 는 것 같아요", rom: "eun / neun geot gatayo", fr: "j'ai l'impression que", exemple: { en: "비가 올 것 같아요.", rom: "biga ol geot gatayo.", fr: "On dirait qu'il va pleuvoir." } },
    { id: "ko.je-saenggageneun", en: "제 생각에는", rom: "je saenggageneun", fr: "à mon avis", exemple: { en: "제 생각에는 좀 비싸요.", rom: "je saenggageneun jom bissayo.", fr: "À mon avis, c'est un peu cher." } },
    { id: "ko.chanseong", en: "찬성", rom: "chanseong", fr: "accord / pour", note: "Contraire : 반대 (bandae).", exemple: { en: "저는 그 의견에 찬성해요.", rom: "jeoneun geu uigyeone chanseonghaeyo.", fr: "Je suis d'accord avec cet avis." } },
    { id: "ko.waenyahamyeon", en: "왜냐하면", rom: "waenyahamyeon", fr: "parce que (début de phrase)", exemple: { en: "왜냐하면 시간이 없기 때문이에요.", rom: "waenyahamyeon sigani eopgi ttaemunieyo.", fr: "Parce qu'on n'a pas le temps." } },
    { id: "ko.majayo", en: "맞아요", rom: "majayo", fr: "c'est vrai / exact", exemple: { en: "네, 그 말이 맞아요.", rom: "ne, geu mari majayo.", fr: "Oui, c'est juste." } },
  ],
  grammaire: `## 것 같아요 : l'avis à la coréenne
| | Forme |
|---|---|
| verbe, présent | *오**는 것 같아요*** |
| passé | *온 **것 같아요*** |
| futur | *올 **것 같아요*** |
| adjectif | *좋**은 것 같아요*** |

On l'emploie même quand on est **sûr** : c'est de la politesse.

## Construire un argument
| Étape | Expression |
|---|---|
| avis | *제 생각에는…* |
| raison | *왜냐하면 … -기 때문이에요* |
| exemple | *예를 들면* (yereul deulmyeon) |
| nuance | *그렇지만* (geureochiman) |
| conclusion | *그래서* |

## Être en désaccord avec douceur
- *글쎄요…* (geulsseyo) — Eh bien… je ne sais pas trop
- *그럴 수도 있지만…* (geureol sudo itjiman) — C'est possible, mais…
- *저는 좀 다르게 생각해요.* (jeoneun jom dareuge saenggakaeyo)`,
  romanisation: {"같아요":"gatayo","생각":"saenggak","어떻게 생각하세요?":"eotteoke saenggakaseyo","어떻게 생각해요?":"eotteoke saenggakaeyo","반대":"bandae","맞아요":"majayo"},
  exercices: [
    { type: "trous", question: "비가 올 것 ___.", indice: "on dirait", reponses: ["같아요"] },
    { type: "paires", paires: [["생각해요", "penser"], ["〜(으)ㄴ / 는 것 같아요", "j'ai l'impression que"], ["제 생각에는", "à mon avis"], ["찬성", "accord / pour"], ["왜냐하면", "parce que (début de phrase)"]] },
    { type: "trous", question: "제 ___에는 좀 비싸요.", indice: "avis", reponses: ["생각"] },
    { type: "ordre", question: "On dirait qu'il va pleuvoir.", mots: ["비가", "올", "것", "같아요."], reponses: ["비가 올 것 같아요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 글쎄요… »", options: ["un doute poli", "un accord enthousiaste", "une insulte"], reponse: "un doute poli" },
    { type: "dictee", audio: "제 생각에는 좀 비싸요.", traduction: "À mon avis, c'est un peu cher.", reponses: ["제 생각에는 좀 비싸요."] },
    { type: "traduction", sens: "fr-en", question: "Qu'en pensez-vous ?", reponses: ["어떻게 생각하세요? / 어떻게 생각해요?"] },
    { type: "ecoute", audio: "저는 그 의견에 찬성해요.", traduction: "Je suis d'accord avec cet avis.", options: ["저는 그 의견에 찬성해요.", "왜냐하면 시간이 없기 때문이에요.", "네, 그 말이 맞아요."], reponse: "저는 그 의견에 찬성해요." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "contraire de « 찬성 »", options: ["반대", "맞아요", "생각"], reponse: "반대" },
    { type: "ordre", question: "Oui, c'est juste.", mots: ["네,", "그", "말이", "맞아요."], reponses: ["네, 그 말이 맞아요."] },
    { type: "dictee", audio: "왜냐하면 시간이 없기 때문이에요.", traduction: "Parce qu'on n'a pas le temps.", reponses: ["왜냐하면 시간이 없기 때문이에요."] },
  ],
});
