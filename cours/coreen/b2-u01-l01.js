Cours.lecon("coreen", {
  id: "b2-u01-l01",
  titre: "Le langage du travail",
  objectifs: ["S'adresser par le titre", "Écrire et répondre poliment", "Demander sans imposer"],
  vocabulaire: [
    { id: "ko.bujangnim", en: "부장님", rom: "bujangnim", fr: "chef de département", exemple: { en: "부장님, 잠깐 시간 괜찮으십니까?", rom: "bujangnim, jamkkan sigan gwaenchaneusimnikka?", fr: "Chef, auriez-vous un instant ?" } },
    { id: "ko.sugohasyeotseumnida", en: "수고하셨습니다", rom: "sugohasyeotseumnida", fr: "merci pour votre travail", exemple: { en: "오늘도 수고하셨습니다.", rom: "oneuldo sugohasyeotseumnida.", fr: "Merci pour votre travail aujourd'hui." } },
    { id: "ko.malsseumdeurida", en: "말씀드리다", rom: "malsseumdeurida", fr: "dire (humble)", exemple: { en: "한 가지 말씀드리겠습니다.", rom: "han gaji malsseumdeurigesseumnida.", fr: "Permettez-moi de vous dire une chose." } },
    { id: "ko.geomto", en: "검토", rom: "geomto", fr: "examen (d'un dossier)", exemple: { en: "자료를 검토해 주시기 바랍니다.", rom: "jaryoreul geomtohae jusigi baramnida.", fr: "Merci de bien vouloir examiner le document." } },
    { id: "ko.hoeui", en: "회의", rom: "hoeui", fr: "réunion", exemple: { en: "회의는 세 시로 연기되었습니다.", rom: "hoeuineun se siro yeongidoeeotseumnida.", fr: "La réunion a été reportée à trois heures." } },
    { id: "ko.damdangja", en: "담당자", rom: "damdangja", fr: "responsable (du dossier)", exemple: { en: "담당자와 통화하고 싶습니다.", rom: "damdangjawa tonghwahago sipseumnida.", fr: "Je voudrais parler au responsable." } },
  ],
  grammaire: `## On appelle par le titre + 님
*사장님* (sajangnim) PDG, *부장님* chef de département, *과장님* (gwajangnim) chef de section, *대리님* (daerinim) adjoint. Avec le nom : *김 부장님*. **Jamais** le prénom seul.

De plus en plus d'entreprises emploient prénom + *님*.

## Trois outils de respect
| Outil | Exemple |
|---|---|
| *-(으)시-* | *말씀하**시**는 것* |
| verbe humble | *드리다, 여쭙다* (yeojjupda) demander, *뵙다* |
| *께서, 께* | *사장님**께** 보고드렸습니다* |

## Demandes, du plus direct au plus doux
1. *보내 주세요.* (bonae juseyo)
2. *보내 주시겠어요?* (jusigesseoyo)
3. *보내 주시면 감사하겠습니다.* (jusimyeon gamsahagesseumnida)
4. *보내 주시기 바랍니다.* (écrit)

## Courriel
*안녕하십니까, 〇〇사의 뒤퐁입니다.* … *감사합니다. 뒤퐁 **드림*** (deurim : « de la part de »)`,
  romanisation: {"수고하셨습니다":"sugohasyeotseumnida","잘 먹겠습니다":"jal meokgesseumnida","여보세요":"yeoboseyo","보내 주시면 감사하겠습니다":"bonae jusimyeon gamsahagesseumnida","보내 주세요":"bonae juseyo","보내!":"bonae","말씀":"malsseum","드림":"deurim","께서":"kkeseo","부장":"bujang","담당자와 통화하고 싶습니다.":"damdangjawa tonghwahago sipseumnida","담당자와 통화하고 싶은데요.":"damdangjawa tonghwahago sipeundeyo","담당자하고 통화하고 싶어요.":"damdangjahago tonghwahago sipeoyo"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "En quittant le bureau, à ses collègues :", options: ["수고하셨습니다", "잘 먹겠습니다", "여보세요"], reponse: "수고하셨습니다" },
    { type: "paires", paires: [["부장님", "chef de département"], ["수고하셨습니다", "merci pour votre travail"], ["말씀드리다", "dire (humble)"], ["검토", "examen (d'un dossier)"], ["회의", "réunion"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "La demande la plus douce", options: ["보내 주시면 감사하겠습니다", "보내 주세요", "보내!"], reponse: "보내 주시면 감사하겠습니다" },
    { type: "ordre", question: "Chef, auriez-vous un instant ?", mots: ["부장님,", "잠깐", "시간", "괜찮으십니까?"], reponses: ["부장님, 잠깐 시간 괜찮으십니까?"] },
    { type: "trous", question: "한 가지 ___드리겠습니다.", indice: "(paroles)", reponses: ["말씀"] },
    { type: "dictee", audio: "한 가지 말씀드리겠습니다.", traduction: "Permettez-moi de vous dire une chose.", reponses: ["한 가지 말씀드리겠습니다."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "On signe un courriel par", options: ["드림", "께서", "부장"], reponse: "드림" },
    { type: "ecoute", audio: "자료를 검토해 주시기 바랍니다.", traduction: "Merci de bien vouloir examiner le document.", options: ["자료를 검토해 주시기 바랍니다.", "회의는 세 시로 연기되었습니다.", "담당자와 통화하고 싶습니다."], reponse: "자료를 검토해 주시기 바랍니다." },
    { type: "traduction", sens: "fr-en", question: "Je voudrais parler au responsable.", reponses: ["담당자와 통화하고 싶습니다. / 담당자와 통화하고 싶은데요. / 담당자하고 통화하고 싶어요."] },
    { type: "ordre", question: "Je voudrais parler au responsable.", mots: ["담당자와", "통화하고", "싶습니다."], reponses: ["담당자와 통화하고 싶습니다."] },
    { type: "dictee", audio: "회의는 세 시로 연기되었습니다.", traduction: "La réunion a été reportée à trois heures.", reponses: ["회의는 세 시로 연기되었습니다."] },
  ],
});
