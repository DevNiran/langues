Cours.lecon("coreen", {
  id: "a1-u06-l01",
  titre: "Isseoyo, eopseoyo",
  objectifs: ["Dire qu'il y a ou qu'il n'y a pas", "Dire ce qu'on possède", "Situer un objet"],
  vocabulaire: [
    { id: "ko.isseoyo", en: "있어요", rom: "isseoyo", fr: "il y a / avoir / être quelque part", exemple: { en: "시간 있어요?", rom: "sigan isseoyo?", fr: "Tu as le temps ?" } },
    { id: "ko.eopseoyo", en: "없어요", rom: "eopseoyo", fr: "il n'y a pas / ne pas avoir", exemple: { en: "오늘은 수업이 없어요.", rom: "oneureun sueobi eopseoyo.", fr: "Aujourd'hui, il n'y a pas cours." } },
    { id: "ko.wi", en: "위", rom: "wi", fr: "dessus", exemple: { en: "책이 책상 위에 있어요.", rom: "chaegi chaeksang wie isseoyo.", fr: "Le livre est sur le bureau." } },
    { id: "ko.mit", en: "밑", rom: "mit", fr: "dessous", note: "Aussi : 아래 (arae).", exemple: { en: "고양이가 의자 밑에 있어요.", rom: "goyangiga uija mite isseoyo.", fr: "Le chat est sous la chaise." } },
    { id: "ko.an", en: "안", rom: "an", fr: "dedans", exemple: { en: "지갑이 가방 안에 있어요.", rom: "jigabi gabang ane isseoyo.", fr: "Le portefeuille est dans le sac." } },
    { id: "ko.eodi", en: "어디", rom: "eodi", fr: "où", exemple: { en: "화장실이 어디에 있어요?", rom: "hwajangsiri eodie isseoyo?", fr: "Où sont les toilettes ?" } },
  ],
  grammaire: `## Un verbe, trois sens
| Phrase | Sens |
|---|---|
| *고양이가 **있어요**.* | **il y a** un chat / **j'ai** un chat |
| *집에 **있어요**.* | je **suis** à la maison |

Le contraire est un autre verbe : ***없어요***.

## 이 / 가 : ce qui existe
consonne + *이*, voyelle + *가* : *시간**이** 없어요, 친구**가** 있어요*

## Situer : nom + position + 에
| | |
|---|---|
| *위* wi | sur |
| *밑 / 아래* | sous |
| *안* an | dans |
| *밖* bak | dehors |
| *앞* ap | devant |
| *뒤* dwi | derrière |
| *옆* yeop | à côté |

*은행 **옆에** 있어요.* (eunhaeng yeope isseoyo) — C'est à côté de la banque.

## Être quoi, être où
*학생**이에요*** (identité) / *서울에 **있어요*** (lieu)`,
  romanisation: {"없어요":"eopseoyo","위":"wi","화장실이 어디에 있어요?":"hwajangsiri eodie isseoyo","화장실이 어디예요?":"hwajangsiri eodiyeyo","화장실 어디예요?":"hwajangsil eodiyeyo","서울에 있어요.":"seoure isseoyo","서울이에요.":"seourieyo","서울에 없어요.":"seoure eopseoyo"},
  exercices: [
    { type: "trous", question: "시간이 ___.", indice: "n'ai pas", reponses: ["없어요"] },
    { type: "paires", paires: [["있어요", "il y a / avoir / être quelque part"], ["없어요", "il n'y a pas / ne pas avoir"], ["위", "dessus"], ["밑", "dessous"], ["안", "dedans"]] },
    { type: "trous", question: "책상 ___에 있어요.", indice: "dessus", reponses: ["위"] },
    { type: "ordre", question: "Aujourd'hui, il n'y a pas cours.", mots: ["오늘은", "수업이", "없어요."], reponses: ["오늘은 수업이 없어요."] },
    { type: "traduction", sens: "fr-en", question: "Où sont les toilettes ?", reponses: ["화장실이 어디에 있어요? / 화장실이 어디예요? / 화장실 어디예요?"] },
    { type: "dictee", audio: "책이 책상 위에 있어요.", traduction: "Le livre est sur le bureau.", reponses: ["책이 책상 위에 있어요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je suis à Séoul. »", options: ["서울에 있어요.", "서울이에요.", "서울에 없어요."], reponse: "서울에 있어요." },
    { type: "ecoute", audio: "고양이가 의자 밑에 있어요.", traduction: "Le chat est sous la chaise.", options: ["고양이가 의자 밑에 있어요.", "지갑이 가방 안에 있어요.", "화장실이 어디에 있어요?"], reponse: "고양이가 의자 밑에 있어요." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 은행 옆에 »", options: ["à côté de la banque", "devant la banque", "dans la banque"], reponse: "à côté de la banque" },
    { type: "ordre", question: "Où sont les toilettes ?", mots: ["화장실이", "어디에", "있어요?"], reponses: ["화장실이 어디에 있어요?"] },
    { type: "dictee", audio: "지갑이 가방 안에 있어요.", traduction: "Le portefeuille est dans le sac.", reponses: ["지갑이 가방 안에 있어요."] },
  ],
});
