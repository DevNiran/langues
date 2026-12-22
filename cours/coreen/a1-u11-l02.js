Cours.lecon("coreen", {
  id: "a1-u11-l02",
  titre: "Le futur",
  objectifs: ["Parler de l'avenir", "Promettre et proposer", "Faire des projets"],
  vocabulaire: [
    { id: "ko.eul-geoyeyo", en: "〜(으)ㄹ 거예요", rom: "eul geoyeyo", fr: "(futur)", exemple: { en: "내일 집에 있을 거예요.", rom: "naeil jibe isseul geoyeyo.", fr: "Demain, je serai à la maison." } },
    { id: "ko.gal-geoyeyo", en: "갈 거예요", rom: "gal geoyeyo", fr: "irai", exemple: { en: "내년에 한국에 갈 거예요.", rom: "naenyeone hanguge gal geoyeyo.", fr: "L'année prochaine, j'irai en Corée." } },
    { id: "ko.eulgeyo", en: "〜(으)ㄹ게요", rom: "eulgeyo", fr: "je le fais (promesse)", exemple: { en: "제가 전화할게요.", rom: "jega jeonhwahalgeyo.", fr: "C'est moi qui vous appellerai." } },
    { id: "ko.eulkkayo", en: "〜(으)ㄹ까요?", rom: "eulkkayo", fr: "et si on… ?", exemple: { en: "같이 점심 먹을까요?", rom: "gachi jeomsim meogeulkkayo?", fr: "On déjeune ensemble ?" } },
    { id: "ko.daeum-ju", en: "다음 주", rom: "daeum ju", fr: "la semaine prochaine", exemple: { en: "다음 주에 시험이 있어요.", rom: "daeum jue siheomi isseoyo.", fr: "J'ai un examen la semaine prochaine." } },
    { id: "ko.gachi", en: "같이", rom: "gachi", fr: "ensemble", note: "Écrit 같이, prononcé « ga-chi ».", exemple: { en: "우리 같이 가요.", rom: "uri gachi gayo.", fr: "Allons-y ensemble." } },
  ],
  grammaire: `## Le futur : radical + (으)ㄹ 거예요
| Radical | Futur |
|---|---|
| voyelle *하-* | *할 거예요* (hal geoyeyo) |
| consonne *먹-* | *먹을 거예요* (meogeul geoyeyo) |

Se prononce avec un k dur : « kkeoyeyo ».

## Trois avenirs
| Forme | Idée |
|---|---|
| *갈 **거예요*** | c'est mon projet / c'est probable |
| *갈**게요*** | je m'engage **envers toi** |
| *갈**까요**?* | je propose |

*갈게요* seulement avec **je / nous**.

## Le présent suffit souvent
*내일 **가요**.* — J'y vais demain.

## Répondre à une proposition
- *좋아요!* (joayo) — D'accord !
- *미안해요, 약속이 있어요.* (mianhaeyo, yaksogi isseoyo) — Désolé, j'ai déjà quelque chose de prévu.`,
  romanisation: {"거예요":"geoyeyo","먹을까요?":"meogeulkkayo","먹을 거예요":"meogeul geoyeyo","먹었어요":"meogeosseoyo","전화할게요":"jeonhwahalgeyo","전화할까요?":"jeonhwahalkkayo","전화했어요":"jeonhwahaesseoyo","내일 집에 있을 거예요.":"naeil jibe isseul geoyeyo","저는 내일 집에 있을 거예요.":"jeoneun naeil jibe isseul geoyeyo","같이 점심 먹을까요?":"gachi jeomsim meogeulkkayo","점심 같이 먹을까요?":"jeomsim gachi meogeulkkayo","같이 점심 먹어요.":"gachi jeomsim meogeoyo"},
  exercices: [
    { type: "trous", question: "내년에 한국에 갈 ___.", indice: "(futur)", reponses: ["거예요"] },
    { type: "paires", paires: [["〜(으)ㄹ 거예요", "(futur)"], ["갈 거예요", "irai"], ["〜(으)ㄹ게요", "je le fais (promesse)"], ["〜(으)ㄹ까요?", "et si on… ?"], ["다음 주", "la semaine prochaine"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Je propose :", options: ["먹을까요?", "먹을 거예요", "먹었어요"], reponse: "먹을까요?" },
    { type: "ordre", question: "Demain, je serai à la maison.", mots: ["내일", "집에", "있을", "거예요."], reponses: ["내일 집에 있을 거예요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Je promets d'appeler :", options: ["전화할게요", "전화할까요?", "전화했어요"], reponse: "전화할게요" },
    { type: "dictee", audio: "내년에 한국에 갈 거예요.", traduction: "L'année prochaine, j'irai en Corée.", reponses: ["내년에 한국에 갈 거예요."] },
    { type: "traduction", sens: "fr-en", question: "Demain, je serai à la maison.", reponses: ["내일 집에 있을 거예요. / 저는 내일 집에 있을 거예요."] },
    { type: "ecoute", audio: "같이 점심 먹을까요?", traduction: "On déjeune ensemble ?", options: ["같이 점심 먹을까요?", "다음 주에 시험이 있어요.", "우리 같이 가요."], reponse: "같이 점심 먹을까요?" },
    { type: "traduction", sens: "fr-en", question: "On déjeune ensemble ?", reponses: ["같이 점심 먹을까요? / 점심 같이 먹을까요? / 같이 점심 먹어요."] },
    { type: "ordre", question: "Allons-y ensemble.", mots: ["우리", "같이", "가요."], reponses: ["우리 같이 가요."] },
    { type: "dictee", audio: "다음 주에 시험이 있어요.", traduction: "J'ai un examen la semaine prochaine.", reponses: ["다음 주에 시험이 있어요."] },
  ],
});
