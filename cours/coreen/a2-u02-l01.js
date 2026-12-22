Cours.lecon("coreen", {
  id: "a2-u02-l01",
  titre: "Le banmal",
  objectifs: ["Passer au style familier", "Savoir avec qui", "Comprendre les questions entre amis"],
  vocabulaire: [
    { id: "ko.na", en: "나", rom: "na", fr: "je / moi (familier)", exemple: { en: "나는 집에 있어.", rom: "naneun jibe isseo.", fr: "Moi, je suis chez moi." } },
    { id: "ko.neo", en: "너", rom: "neo", fr: "tu / toi (familier)", exemple: { en: "너는 뭐 먹을래?", rom: "neoneun mwo meogeullae?", fr: "Et toi, tu veux manger quoi ?" } },
    { id: "ko.mwo-hae", en: "뭐 해?", rom: "mwo hae", fr: "tu fais quoi ?", exemple: { en: "야, 지금 뭐 해?", rom: "ya, jigeum mwo hae?", fr: "Hé, tu fais quoi là ?" } },
    { id: "ko.eung", en: "응", rom: "eung", fr: "ouais / oui (familier)", note: "Non : 아니 (ani).", exemple: { en: "응, 나도 가.", rom: "eung, nado ga.", fr: "Ouais, j'y vais aussi." } },
    { id: "ko.gomawo", en: "고마워", rom: "gomawo", fr: "merci (entre amis)", exemple: { en: "도와줘서 고마워.", rom: "dowajwoseo gomawo.", fr: "Merci de ton aide." } },
    { id: "ko.mal-nota", en: "말 놓다", rom: "mal nota", fr: "se tutoyer", exemple: { en: "우리 말 놓을까요?", rom: "uri mal noeulkkayo?", fr: "On se tutoie ?" } },
  ],
  grammaire: `## Le banmal : retirez 요
| Poli | Familier |
|---|---|
| *먹어요* | *먹어* |
| *갔어요* | *갔어* |
| *할 거예요* | *할 거**야*** |
| *학생이에요* | *학생**이야*** (haksaengiya) |
| *의사예요* | *의사**야*** (uisaya) |

## Les mots changent aussi
| Poli | Familier |
|---|---|
| *저, 제* | *나, 내* (nae) |
| *네* | *응, 어* |
| *아니요* | *아니* |

## Appeler un ami : prénom + 아 / 야
*지민**아**!* (consonne), *민수**야**!* (voyelle)

## Avec qui ?
✔ amis du même âge, plus jeunes, enfants — ✘ inconnus, aînés, collègues.
On demande la permission : *말 놓아도 돼요?* Passer au banmal **sans accord** est blessant.

## Proposer entre amis : -자
*가**자**!* (gaja) — On y va !`,
  romanisation: {"학생이야":"haksaengiya","학생야":"haksaengya","학생해":"haksaenghae","민수야!":"minsuya","민수아!":"minsua","민수 씨요!":"minsu ssiyo","해":"hae","가자!":"gaja","우리 가자!":"uri gaja"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "familier de « 학생이에요 »", options: ["학생이야", "학생야", "학생해"], reponse: "학생이야" },
    { type: "paires", paires: [["나", "je / moi (familier)"], ["너", "tu / toi (familier)"], ["뭐 해?", "tu fais quoi ?"], ["응", "ouais / oui (familier)"], ["고마워", "merci (entre amis)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Appeler 민수 :", options: ["민수야!", "민수아!", "민수 씨요!"], reponse: "민수야!" },
    { type: "ordre", question: "Moi, je suis chez moi.", mots: ["나는", "집에", "있어."], reponses: ["나는 집에 있어."] },
    { type: "trous", question: "야, 지금 뭐 ___?", indice: "tu fais", reponses: ["해"] },
    { type: "dictee", audio: "너는 뭐 먹을래?", traduction: "Et toi, tu veux manger quoi ?", reponses: ["너는 뭐 먹을래?"] },
    { type: "traduction", sens: "fr-en", question: "On y va ! (entre amis)", reponses: ["가자! / 우리 가자!"] },
    { type: "ecoute", audio: "야, 지금 뭐 해?", traduction: "Hé, tu fais quoi là ?", options: ["야, 지금 뭐 해?", "응, 나도 가.", "우리 말 놓을까요?"], reponse: "야, 지금 뭐 해?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Avec un inconnu plus âgé, le banmal est", options: ["impoli", "obligatoire", "affectueux"], reponse: "impoli" },
    { type: "ordre", question: "On se tutoie ?", mots: ["우리", "말", "놓을까요?"], reponses: ["우리 말 놓을까요?"] },
    { type: "dictee", audio: "응, 나도 가.", traduction: "Ouais, j'y vais aussi.", reponses: ["응, 나도 가."] },
  ],
});
