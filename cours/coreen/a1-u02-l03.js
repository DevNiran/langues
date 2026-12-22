Cours.lecon("coreen", {
  id: "a1-u02-l03",
  titre: "Pays, langues, nationalités",
  objectifs: ["Dire son pays", "Dire sa nationalité", "Dire quelle langue on parle"],
  vocabulaire: [
    { id: "ko.hanguk-a1-u02-l03", en: "한국", rom: "hanguk", fr: "la Corée du Sud", exemple: { en: "한국에 처음 왔어요.", rom: "hanguge cheoeum wasseoyo.", fr: "C'est la première fois que je viens en Corée." } },
    { id: "ko.peurangseu", en: "프랑스", rom: "peurangseu", fr: "la France", exemple: { en: "저는 프랑스에서 왔어요.", rom: "jeoneun peurangseueseo wasseoyo.", fr: "Je viens de France." } },
    { id: "ko.saram", en: "사람", rom: "saram", fr: "personne", exemple: { en: "저는 벨기에 사람이에요.", rom: "jeoneun belgie saramieyo.", fr: "Je suis belge." } },
    { id: "ko.hangugeo", en: "한국어", rom: "hangugeo", fr: "la langue coréenne", exemple: { en: "한국어를 공부해요.", rom: "hangugeoreul gongbuhaeyo.", fr: "J'étudie le coréen." } },
    { id: "ko.eoneu-nara", en: "어느 나라", rom: "eoneu nara", fr: "quel pays", exemple: { en: "어느 나라 사람이에요?", rom: "eoneu nara saramieyo?", fr: "De quel pays êtes-vous ?" } },
    { id: "ko.jogeum", en: "조금", rom: "jogeum", fr: "un peu", exemple: { en: "한국어를 조금 해요.", rom: "hangugeoreul jogeum haeyo.", fr: "Je parle un peu coréen." } },
  ],
  grammaire: `## Pays + 사람 / + 어
| Pays | Habitant | Langue |
|---|---|---|
| *한국* | *한국 **사람*** | *한국**어*** (hangugeo) |
| *프랑스* | *프랑스 **사람*** | *프랑스**어*** |
| *일본* Japon | *일본 사람* | *일본어* |
| *중국* Chine | *중국 사람* | *중국어* |
| *미국* États-Unis | *미국 사람* | *영어* (yeongeo) |

À l'oral, on dit aussi *한국**말*** (hangungmal).

## Je viens de
*프랑스**에서** 왔어요.* (peurangseueseo wasseoyo) — mot à mot « je suis venu de France »

## Se débrouiller
- *한국말 잘 못해요.* (hangungmal jal motaeyo) — Je ne parle pas bien coréen.
- *영어 하세요?* (yeongeo haseyo) — Parlez-vous anglais ?`,
  romanisation: {"사람":"saram","에서":"eseo","프랑스어":"peurangseueo","프랑스 사람":"peurangseu saram","프랑스에서":"peurangseueseo","한국어를 공부해요.":"hangugeoreul gongbuhaeyo","저는 한국어를 공부해요.":"jeoneun hangugeoreul gongbuhaeyo","한국말을 공부해요.":"hangungmareul gongbuhaeyo","저는 프랑스 사람이에요.":"jeoneun peurangseu saramieyo","프랑스 사람이에요.":"peurangseu saramieyo"},
  exercices: [
    { type: "trous", question: "저는 프랑스 ___이에요.", indice: "personne", reponses: ["사람"] },
    { type: "paires", paires: [["한국", "la Corée du Sud"], ["프랑스", "la France"], ["사람", "personne"], ["한국어", "la langue coréenne"], ["어느 나라", "quel pays"]] },
    { type: "trous", question: "프랑스___ 왔어요.", indice: "de", reponses: ["에서"] },
    { type: "ordre", question: "C'est la première fois que je viens en Corée.", mots: ["한국에", "처음", "왔어요."], reponses: ["한국에 처음 왔어요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« la langue française »", options: ["프랑스어", "프랑스 사람", "프랑스에서"], reponse: "프랑스어" },
    { type: "dictee", audio: "저는 프랑스에서 왔어요.", traduction: "Je viens de France.", reponses: ["저는 프랑스에서 왔어요."] },
    { type: "traduction", sens: "fr-en", question: "J'étudie le coréen.", reponses: ["한국어를 공부해요. / 저는 한국어를 공부해요. / 한국말을 공부해요."] },
    { type: "ecoute", audio: "저는 벨기에 사람이에요.", traduction: "Je suis belge.", options: ["저는 벨기에 사람이에요.", "어느 나라 사람이에요?", "한국어를 조금 해요."], reponse: "저는 벨기에 사람이에요." },
    { type: "traduction", sens: "fr-en", question: "Je suis français.", reponses: ["저는 프랑스 사람이에요. / 프랑스 사람이에요."] },
    { type: "ordre", question: "Je parle un peu coréen.", mots: ["한국어를", "조금", "해요."], reponses: ["한국어를 조금 해요."] },
    { type: "dictee", audio: "어느 나라 사람이에요?", traduction: "De quel pays êtes-vous ?", reponses: ["어느 나라 사람이에요?"] },
  ],
});
