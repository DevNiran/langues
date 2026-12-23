Cours.lecon("coreen", {
  id: "b1-u02-l01",
  titre: "Le discours rapporté",
  objectifs: ["Rapporter une affirmation", "Rapporter une question ou un ordre", "Comprendre les formes courtes"],
  vocabulaire: [
    { id: "ko.dago-haeyo", en: "〜다고 해요", rom: "dago haeyo", fr: "on dit que", exemple: { en: "내일 비가 온다고 해요.", rom: "naeil biga ondago haeyo.", fr: "On dit qu'il pleuvra demain." } },
    { id: "ko.irago-haeyo", en: "〜(이)라고 해요", rom: "irago haeyo", fr: "s'appeler / dire que c'est", exemple: { en: "저는 뒤퐁이라고 해요.", rom: "jeoneun dwipongirago haeyo.", fr: "Je m'appelle Dupont." } },
    { id: "ko.nyago", en: "〜냐고", rom: "nyago", fr: "demander si", exemple: { en: "어디 가냐고 물었어요.", rom: "eodi ganyago mureosseoyo.", fr: "Il m'a demandé où j'allais." } },
    { id: "ko.jago", en: "〜자고", rom: "jago", fr: "proposer de", exemple: { en: "같이 먹자고 했어요.", rom: "gachi meokjago haesseoyo.", fr: "Il a proposé qu'on mange ensemble." } },
    { id: "ko.eurago", en: "〜(으)라고", rom: "eurago", fr: "dire de (ordre)", exemple: { en: "의사가 쉬라고 했어요.", rom: "uisaga swirago haesseoyo.", fr: "Le médecin m'a dit de me reposer." } },
    { id: "ko.daeyo", en: "〜대요", rom: "daeyo", fr: "il paraît que (court)", exemple: { en: "그 영화 재미있대요.", rom: "geu yeonghwa jaemiitdaeyo.", fr: "Il paraît que ce film est bien." } },
  ],
  grammaire: `## Quatre phrases, quatre fins
| Phrase d'origine | Rapportée | Version courte |
|---|---|---|
| affirmation, verbe | *간**다고** 해요* | *간**대요*** |
| affirmation, adjectif | *좋**다고** 해요* | *좋**대요*** |
| nom | *학생**이라고** 해요* | *학생**이래요*** |
| question | *가**냐고** 해요* | *가**냬요*** |
| ordre | *가**라고** 해요* | *가**래요*** |
| proposition | *가**자고** 해요* | *가**재요*** |

## Le présent des verbes : ㄴ / 는다고
*가다 → **간**다고*, *먹다 → 먹**는**다고* ; passé : *갔다고*.

La politesse **disparaît** à l'intérieur ; seul *해요 / 했어요* la porte.

## « Donne-moi » rapporté
- à moi : *달라고* (dallago)
- à un autre : *주라고* (jurago)

## Je pense que
*좋**다고 생각해요**.* (jotago saenggakaeyo) — Je pense que c'est bien.`,
  romanisation: {"다고":"dago","온대요":"ondaeyo","오래요":"oraeyo","오재요":"ojaeyo","자고":"jago","그 영화 재미있대요.":"geu yeonghwa jaemiitdaeyo","그 영화가 재미있대요.":"geu yeonghwaga jaemiitdaeyo","그 영화 재미있다고 해요.":"geu yeonghwa jaemiitdago haeyo"},
  exercices: [
    { type: "trous", question: "내일 비가 온___ 해요.", indice: "que", reponses: ["다고"] },
    { type: "paires", paires: [["〜다고 해요", "on dit que"], ["〜(이)라고 해요", "s'appeler / dire que c'est"], ["〜냐고", "demander si"], ["〜자고", "proposer de"], ["〜(으)라고", "dire de (ordre)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 의사가 쉬라고 했어요. »", options: ["Le médecin m'a dit de me reposer.", "Le médecin se repose.", "Le médecin a proposé une promenade."], reponse: "Le médecin m'a dit de me reposer." },
    { type: "ordre", question: "On dit qu'il pleuvra demain.", mots: ["내일", "비가", "온다고", "해요."], reponses: ["내일 비가 온다고 해요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "version courte de « 온다고 해요 »", options: ["온대요", "오래요", "오재요"], reponse: "온대요" },
    { type: "dictee", audio: "저는 뒤퐁이라고 해요.", traduction: "Je m'appelle Dupont.", reponses: ["저는 뒤퐁이라고 해요."] },
    { type: "trous", question: "같이 먹___ 했어요.", indice: "(a proposé)", reponses: ["자고"] },
    { type: "ecoute", audio: "어디 가냐고 물었어요.", traduction: "Il m'a demandé où j'allais.", options: ["어디 가냐고 물었어요.", "같이 먹자고 했어요.", "의사가 쉬라고 했어요."], reponse: "어디 가냐고 물었어요." },
    { type: "traduction", sens: "fr-en", question: "Il paraît que ce film est bien.", reponses: ["그 영화 재미있대요. / 그 영화가 재미있대요. / 그 영화 재미있다고 해요."] },
    { type: "ordre", question: "Il paraît que ce film est bien.", mots: ["그", "영화", "재미있대요."], reponses: ["그 영화 재미있대요."] },
    { type: "dictee", audio: "의사가 쉬라고 했어요.", traduction: "Le médecin m'a dit de me reposer.", reponses: ["의사가 쉬라고 했어요."] },
  ],
});
