Cours.lecon("coreen", {
  id: "a1-u08-l01",
  titre: "Quelle heure est-il ?",
  objectifs: ["Demander l'heure", "Dire l'heure", "Donner un horaire"],
  vocabulaire: [
    { id: "ko.myeot-si", en: "몇 시", rom: "myeot si", fr: "quelle heure", note: "Prononcé « myeossi ».", exemple: { en: "지금 몇 시예요?", rom: "jigeum myeot siyeyo?", fr: "Quelle heure est-il ?" } },
    { id: "ko.si", en: "시", rom: "si", fr: "heure", exemple: { en: "세 시에 만나요.", rom: "se sie mannayo.", fr: "On se voit à trois heures." } },
    { id: "ko.bun", en: "분", rom: "bun", fr: "minute", exemple: { en: "두 시 십 분이에요.", rom: "du si sip bunieyo.", fr: "Il est deux heures dix." } },
    { id: "ko.ban", en: "반", rom: "ban", fr: "demie", exemple: { en: "일곱 시 반에 일어나요.", rom: "ilgop si bane ireonayo.", fr: "Je me lève à sept heures et demie." } },
    { id: "ko.ojeon", en: "오전", rom: "ojeon", fr: "matin (avant midi)", exemple: { en: "오전 아홉 시에 시작해요.", rom: "ojeon ahop sie sijakaeyo.", fr: "Ça commence à neuf heures du matin." } },
    { id: "ko.ohu", en: "오후", rom: "ohu", fr: "après-midi", exemple: { en: "오후에 시간이 있어요.", rom: "ohue sigani isseoyo.", fr: "J'ai du temps l'après-midi." } },
  ],
  grammaire: `## Le grand mélange
| Heures | Minutes |
|---|---|
| nombres **coréens** | nombres **sino-coréens** |
| *세 시* (se si) | *삼십 분* (samsip bun) |

*네 시 이십오 분* (ne si isibo bun) — 4 h 25

## Les douze heures
*한 시, 두 시, 세 시, 네 시, 다섯 시, 여섯 시, 일곱 시, 여덟 시, 아홉 시, 열 시, 열한 시, 열두 시*

## Avant l'heure
*오전* (matin), *오후* (après-midi), *저녁* (jeonyeok, soir), *밤* (bam, nuit) : ***오후** 두 시*

## De… à…
*아홉 시**부터** 여섯 시**까지** 일해요.* (ahop sibuteo yeoseot sikkaji ilhaeyo) — Je travaille de 9 h à 18 h.`,
  romanisation: {"세 시 삼십 분":"se si samsip bun","삼 시 서른 분":"sam si seoreun bun","셋 시 반":"set si ban","시":"si","에":"e","지금 몇 시예요?":"jigeum myeot siyeyo","몇 시예요?":"myeot siyeyo","일곱 시 반":"ilgop si ban","일곱 시 삼십 분":"ilgop si samsip bun"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "3 h 30", options: ["세 시 삼십 분", "삼 시 서른 분", "셋 시 반"], reponse: "세 시 삼십 분" },
    { type: "paires", paires: [["몇 시", "quelle heure"], ["시", "heure"], ["분", "minute"], ["반", "demie"], ["오전", "matin (avant midi)"]] },
    { type: "trous", question: "지금 몇 ___예요?", indice: "heure", reponses: ["시"] },
    { type: "ordre", question: "Quelle heure est-il ?", mots: ["지금", "몇", "시예요?"], reponses: ["지금 몇 시예요?"] },
    { type: "trous", question: "세 시___ 만나요.", indice: "à", reponses: ["에"] },
    { type: "dictee", audio: "세 시에 만나요.", traduction: "On se voit à trois heures.", reponses: ["세 시에 만나요."] },
    { type: "traduction", sens: "fr-en", question: "Quelle heure est-il ?", reponses: ["지금 몇 시예요? / 몇 시예요?"] },
    { type: "ecoute", audio: "두 시 십 분이에요.", traduction: "Il est deux heures dix.", options: ["두 시 십 분이에요.", "일곱 시 반에 일어나요.", "오전 아홉 시에 시작해요."], reponse: "두 시 십 분이에요." },
    { type: "traduction", sens: "fr-en", question: "sept heures et demie", reponses: ["일곱 시 반 / 일곱 시 삼십 분 / 일곱시 반"] },
    { type: "ordre", question: "J'ai du temps l'après-midi.", mots: ["오후에", "시간이", "있어요."], reponses: ["오후에 시간이 있어요."] },
    { type: "dictee", audio: "오전 아홉 시에 시작해요.", traduction: "Ça commence à neuf heures du matin.", reponses: ["오전 아홉 시에 시작해요."] },
  ],
});
