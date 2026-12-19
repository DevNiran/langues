Cours.lecon("coreen", {
  id: "a1-u01-l04",
  titre: "Hangul 3 : le batchim et les liaisons",
  objectifs: ["Lire une consonne finale (batchim)", "Connaître ses 7 sons possibles", "Faire les liaisons : 한국어 = « han-gu-geo »"],
  vocabulaire: [
    { id: "ko.hanguk", en: "한국", rom: "hanguk", fr: "Corée (du Sud)", exemple: { en: "한국 사람이에요.", rom: "hanguk saramieyo.", fr: "Je suis coréen(ne)." } },
    { id: "ko.hangugeo", en: "한국어", rom: "hangugeo", fr: "la langue coréenne", note: "Liaison : le ㄱ final de 국 passe à la syllabe suivante : « han-gu-geo »." },
    { id: "ko.mul", en: "물", rom: "mul", fr: "eau", exemple: { en: "물 주세요.", rom: "mul juseyo.", fr: "De l'eau, s'il vous plaît." } },
    { id: "ko.bap", en: "밥", rom: "bap", fr: "riz cuit / repas" },
    { id: "ko.jip", en: "집", rom: "jip", fr: "maison" },
    { id: "ko.chaek", en: "책", rom: "chaek", fr: "livre" },
    { id: "ko.saram", en: "사람", rom: "saram", fr: "personne" },
    { id: "ko.hakgyo", en: "학교", rom: "hakgyo", fr: "école", note: "Se prononce « hak-kyo » : le ㄱ après un batchim se durcit." },
    { id: "ko.gamsahamnida", en: "감사합니다", rom: "gamsahamnida", fr: "merci", note: "Écrit « hap-ni-da », prononcé « ham-ni-da » : ㅂ devant ㄴ devient m." },
    { id: "ko.seonsaengnim", en: "선생님", rom: "seonsaengnim", fr: "professeur", note: "Aussi une façon polie de s'adresser à quelqu'un de respecté." },
    { id: "ko.eumsik", en: "음식", rom: "eumsik", fr: "nourriture / plat" },
    { id: "ko.chingu", en: "친구", rom: "chingu", fr: "ami(e)" },
  ],
  romanisation: {
    "음악": "eumak", "밥 주세요.": "bap juseyo.", "선생님, 감사합니다.": "seonsaengnim, gamsahamnida.",
    "제 친구예요.": "je chinguyeyo.", "책": "chaek",
  },
  grammaire: `## Le batchim : la consonne du bas
Une syllabe peut se terminer par une consonne, écrite **en dessous** : c'est le **batchim** (받침).
- *한* = ㅎ + ㅏ + **ㄴ** → « han »
- *밥* = ㅂ + ㅏ + **ㅂ** → « bap »

## 7 sons seulement
En fin de syllabe, toutes les consonnes se ramènent à **7 sons**, prononcés sans relâcher la bouche :

| Batchim | Son | Exemple |
|---|---|---|
| ㄱ ㅋ ㄲ | k | *책* chaek |
| ㄴ | n | *한* han |
| ㄷ ㅌ ㅅ ㅆ ㅈ ㅊ ㅎ | t | *옷* ot (vêtement) |
| ㄹ | l | *물* mul |
| ㅁ | m | *사람* saram |
| ㅂ ㅍ | p | *집* jip |
| ㅇ | **ng** | *방* bang (chambre) |

Attention : en fin de syllabe, **ㅇ** n'est plus muet, il se dit **ng**.

## La liaison
Quand la syllabe suivante commence par **ㅇ** (muet), le batchim **glisse** vers elle :
- *한국어* → « han-gu-**g**eo »
- *음악* (musique) → « eu-**m**ak »

## Les assimilations
Certaines rencontres de consonnes changent le son. La plus fréquente : **ㅂ + ㄴ → m + n**.
- *감사합니다* s'écrit « gam-sa-hap-ni-da » mais se dit « gam-sa-**ham**-ni-da ».

C'est pourquoi l'écrit et l'oral coréens diffèrent un peu : écoutez toujours l'enregistrement.`,
  exercices: [
    { type: "qcm", sansRom: true, consigne: "Comment se lit cette syllabe ?", question: "한", options: ["han", "ha-n-eu", "hang"], reponse: "han" },
    { type: "qcm", sansRom: true, consigne: "En fin de syllabe (방), ㅇ se prononce…", question: "방", options: ["ng", "il est muet", "o"], reponse: "ng" },
    { type: "qcm", sansRom: true, consigne: "Comment se prononce « 한국어 » ?", question: "한국어", options: ["han-gu-geo", "han-guk-eo", "hang-u-geo"], reponse: "han-gu-geo", explication: "Le ㄱ final glisse vers la syllabe suivante qui commence par ㅇ." },
    { type: "ecoute", sansRom: true, audio: "물", traduction: "eau", options: ["물", "불", "말"], reponse: "물" },
    { type: "ecoute", sansRom: true, audio: "집", traduction: "maison", options: ["집", "짐", "질"], reponse: "집" },
    { type: "paires", paires: [["책", "livre"], ["사람", "personne"], ["친구", "ami"], ["학교", "école"]] },
    { type: "dictee", audio: "감사합니다", traduction: "merci", reponses: ["감사합니다"], explication: "En romanisation : « gamsahamnida »." },
    { type: "dictee", audio: "밥", traduction: "riz / repas", reponses: ["밥"] },
    { type: "traduction", sens: "fr-en", question: "De l'eau, s'il vous plaît.", reponses: ["물 주세요."] },
    { type: "qcm", sansRom: true, consigne: "Comment se prononce « 감사합니다 » ?", question: "감사합니다", options: ["gam-sa-ham-ni-da", "gam-sa-hap-ni-da"], reponse: "gam-sa-ham-ni-da", explication: "ㅂ devant ㄴ se prononce m." },
    { type: "traduction", sens: "fr-en", question: "la langue coréenne", reponses: ["한국어"] },
    { type: "trous", question: "선생님, ___. (merci)", indice: "merci", reponses: ["감사합니다"] },
    { type: "ecoute", sansRom: true, audio: "음식", traduction: "nourriture", options: ["음식", "음악", "은식"], reponse: "음식" },
    { type: "dictee", audio: "한국 사람이에요.", traduction: "Je suis coréen(ne).", reponses: ["한국 사람이에요."] },
    { type: "traduction", sens: "fr-en", question: "ami", reponses: ["친구"] },
    { type: "traduction", sens: "en-fr", question: "제 친구예요.", reponses: ["C'est mon ami. / C'est mon amie."] },
  ],
});
