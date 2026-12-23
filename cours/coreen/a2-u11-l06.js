Cours.lecon("coreen", {
  id: "a2-u11-l06",
  titre: "좋아해요, 싫어해요 : les goûts",
  objectifs: ["Dire ce qu'on aime", "Distinguer 좋다 et 좋아하다", "Dire ce qu'on préfère"],
  vocabulaire: [
    { id: "ko.joahada", en: "좋아하다", rom: "joahada", fr: "aimer", exemple: { en: "저는 음악을 좋아해요.", rom: "jeoneun eumageul joahaeyo.", fr: "J'aime la musique." } },
    { id: "ko.sireohada", en: "싫어하다", rom: "sireohada", fr: "ne pas aimer", exemple: { en: "동생은 야채를 싫어해요.", rom: "dongsaengeun yachaereul sireohaeyo.", fr: "Mon petit frère n'aime pas les légumes." } },
    { id: "ko.saranghada", en: "사랑하다", rom: "saranghada", fr: "aimer (d'amour)", exemple: { en: "가족을 사랑해요.", rom: "gajogeul saranghaeyo.", fr: "J'aime ma famille." } },
    { id: "ko.maeume-deulda", en: "마음에 들다", rom: "maeume deulda", fr: "plaire", exemple: { en: "이 옷이 마음에 들어요.", rom: "i osi maeume deureoyo.", fr: "Ce vêtement me plaît." } },
    { id: "ko.chwimi", en: "취미", rom: "chwimi", fr: "loisir / passe-temps", exemple: { en: "취미가 뭐예요?", rom: "chwimiga mwoyeyo?", fr: "Quel est votre passe-temps ?" } },
    { id: "ko.jeil-joahada", en: "제일 좋아하다", rom: "jeil joahada", fr: "préférer (entre tous)", exemple: { en: "제일 좋아하는 음식이 뭐예요?", rom: "jeil joahaneun eumsigi mwoyeyo?", fr: "Quel est votre plat préféré ?" } },
  ],
  grammaire: `## 좋다 ou 좋아하다 ?
| Verbe | Particule | Exemple |
|---|---|---|
| *좋다* être bien | *이 / 가* | *날씨**가** 좋아요.* |
| *좋아하다* aimer | *을 / 를* | *커피**를** 좋아해요.* |

Même paire : *싫다* (je n'en ai pas envie) et *싫어하다* (ne pas aimer).

## Aimer faire : -는 것 (거)
*책 읽**는 걸** 좋아해요.* (chaek ingneun geol joahaeyo) — J'aime lire. Et pour un loisir : *취미는 요리**예요**.* (chwimineun yoriyeyo)

## Préférer A à B
*커피**보다** 차를 **더** 좋아해요.* (keopiboda chareul deo joahaeyo) — Je préfère le thé au café.

## Du plus au moins
*정말 좋아해요* (jeongmal) j'adore → *좋아해요* → *별로 안 좋아해요* (byeollo an) pas tellement → *싫어해요*`,
  romanisation: {"를":"reul","들어요":"deureoyo","커피보다 차를 더 좋아해요.":"keopiboda chareul deo joahaeyo.","차보다 커피를 더 좋아해요.":"chaboda keopireul deo joahaeyo.","커피하고 차를 좋아해요.":"keopihago chareul joahaeyo.","취미가 뭐예요?":"chwimiga mwoyeyo?","취미가 무엇이에요?":"chwimiga mueosieyo?"},
  exercices: [
    { type: "trous", question: "커피___ 좋아해요.", indice: "(objet)", reponses: ["를"] },
    { type: "paires", paires: [["좋아하다", "aimer"], ["싫어하다", "ne pas aimer"], ["사랑하다", "aimer (d'amour)"], ["마음에 들다", "plaire"], ["취미", "loisir / passe-temps"]] },
    { type: "trous", question: "이 옷이 마음에 ___.", indice: "plaît", reponses: ["들어요"] },
    { type: "ordre", question: "J'aime la musique.", mots: ["저는", "음악을", "좋아해요."], reponses: ["저는 음악을 좋아해요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 별로 안 좋아해요 »", options: ["Je n'aime pas tellement.", "J'adore.", "Je déteste."], reponse: "Je n'aime pas tellement." },
    { type: "dictee", audio: "동생은 야채를 싫어해요.", traduction: "Mon petit frère n'aime pas les légumes.", reponses: ["동생은 야채를 싫어해요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je préfère le thé au café. »", options: ["커피보다 차를 더 좋아해요.", "차보다 커피를 더 좋아해요.", "커피하고 차를 좋아해요."], reponse: "커피보다 차를 더 좋아해요." },
    { type: "ecoute", audio: "이 옷이 마음에 들어요.", traduction: "Ce vêtement me plaît.", options: ["이 옷이 마음에 들어요.", "제일 좋아하는 음식이 뭐예요?", "가족을 사랑해요."], reponse: "이 옷이 마음에 들어요." },
    { type: "traduction", sens: "fr-en", question: "Quel est votre passe-temps ?", reponses: ["취미가 뭐예요? / 취미가 무엇이에요?"] },
    { type: "ordre", question: "J'aime ma famille.", mots: ["가족을", "사랑해요."], reponses: ["가족을 사랑해요."] },
    { type: "dictee", audio: "제일 좋아하는 음식이 뭐예요?", traduction: "Quel est votre plat préféré ?", reponses: ["제일 좋아하는 음식이 뭐예요?"] },
  ],
});
