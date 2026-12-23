Cours.lecon("thai", {
  id: "b1-u09-l01",
  titre: "Texte : perdu à Bangkok",
  objectifs: ["Suivre un récit complet", "Repérer les mots du temps", "Raconter à son tour"],
  vocabulaire: [
    { id: "th.long-thaang", en: "หลงทาง", rom: "lǒng thaang", fr: "se perdre", exemple: { en: "วันแรกผมหลงทาง", rom: "wan râaek phǒm lǒng thaang", fr: "Le premier jour, je me suis perdu." } },
    { id: "th.baaet", en: "แบต", rom: "bàaet", fr: "batterie", exemple: { en: "มือถือแบตหมด", rom: "muue-thǔue bàaet mòt", fr: "Mon portable n'a plus de batterie." } },
    { id: "th.chook-dii", en: "โชคดี", rom: "chôok dii", fr: "heureusement, chanceux", exemple: { en: "โชคดีที่เจอคนใจดี", rom: "chôok dii thîi jooe khon jai dii", fr: "Heureusement, j'ai rencontré quelqu'un de gentil." } },
    { id: "th.phaa-pai", en: "พาไป", rom: "phaa pai", fr: "emmener", exemple: { en: "ป้าพาผมไปที่สถานี", rom: "pâa phaa phǒm pai thîi sà-thǎa-nii", fr: "La dame m'a emmené à la station." } },
    { id: "th.maae-khaa", en: "แม่ค้า", rom: "mâae kháa", fr: "marchande", exemple: { en: "แม่ค้าขายมะม่วงริมถนน", rom: "mâae kháa khǎai má-mûang rim thà-nǒn", fr: "La marchande vend des mangues au bord de la route." } },
    { id: "th.mai-luuem", en: "ไม่ลืม", rom: "mâi luuem", fr: "ne pas oublier", exemple: { en: "ผมจะไม่ลืมวันนั้น", rom: "phǒm jà mâi luuem wan nán", fr: "Je n'oublierai pas ce jour-là." } },
  ],
  grammaire: `## Le texte
Touchez chaque phrase pour l'écouter. Essayez de comprendre avant de lire la traduction.

*วันแรกที่ผมมาถึงกรุงเทพฯ ผมหลงทาง* *ตอนนั้นอากาศร้อนมาก และมือถือก็แบตหมด*

*ผมเดินไปเดินมาเกือบสองชั่วโมง แต่หาโรงแรมไม่เจอ* *ผมเหนื่อยจนเดินไม่ไหว*

*แล้วผมก็เห็นแม่ค้าคนหนึ่งขายมะม่วงอยู่ริมถนน* *ผมถามเธอว่าสถานีรถไฟฟ้าอยู่ที่ไหน*

*เธอยิ้มแล้วบอกให้ผมนั่งพักก่อน* *เธอให้น้ำเย็นกับมะม่วงผมด้วย แต่ไม่ยอมรับเงิน*

*หลังจากนั้นเธอพาผมไปที่สถานี* *ถึงจะผ่านมาหลายปีแล้ว ผมก็ยังไม่ลืมวันนั้น*

## La traduction
Le jour de mon arrivée à Bangkok, je me suis perdu. Il faisait très chaud et mon portable n'avait plus de batterie. J'ai tourné en rond presque deux heures sans trouver l'hôtel. J'étais si fatigué que je ne pouvais plus marcher. Puis j'ai vu une marchande qui vendait des mangues au bord de la route. Je lui ai demandé où était la station de métro aérien. Elle a souri et m'a dit de m'asseoir d'abord pour me reposer. Elle m'a aussi donné de l'eau fraîche et une mangue, mais n'a pas voulu d'argent. Ensuite, elle m'a emmené à la station. Bien des années ont passé, et je n'ai toujours pas oublié ce jour-là.

## À remarquer
- *เดิน**ไป**เดิน**มา*** (dooen pai dooen maa) — marcher de-ci de-là
- *…**จน**…* (jon) — au point de : *เหนื่อย**จน**เดินไม่ไหว*
- *แล้ว…**ก็*** — et puis
- *ไม่ยอม* (mâi yaawm) — refuser de`,
  romanisation: {"เพราะเหนื่อยมาก":"phráw nùeai mâak","เพราะฝนตก":"phráw fǒn tòk","เพราะเจ็บขา":"phráw jèp khǎa","มะม่วง":"má-mûang","น้ำเย็น":"náam yen","ตั๋วรถไฟ":"tǔua rót-fai","จน":"jon","ผมหลงทาง":"phǒm lǒng thaang"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "ทำไมเขาเดินไม่ไหว", options: ["เพราะเหนื่อยมาก", "เพราะฝนตก", "เพราะเจ็บขา"], reponse: "เพราะเหนื่อยมาก" },
    { type: "paires", paires: [["หลงทาง", "se perdre"], ["แบต", "batterie"], ["โชคดี", "heureusement, chanceux"], ["พาไป", "emmener"], ["แม่ค้า", "marchande"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "แม่ค้าขายอะไร", options: ["มะม่วง", "น้ำเย็น", "ตั๋วรถไฟ"], reponse: "มะม่วง" },
    { type: "ordre", question: "Le premier jour, je me suis perdu.", mots: ["วันแรก", "ผม", "หลงทาง"], reponses: ["วันแรก ผม หลงทาง"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Combien la marchande a-t-elle demandé ?", options: ["Rien du tout.", "Le prix de l'eau.", "Le prix de la mangue."], reponse: "Rien du tout." },
    { type: "dictee", audio: "มือถือแบตหมด", traduction: "Mon portable n'a plus de batterie.", reponses: ["มือถือแบตหมด"] },
    { type: "trous", question: "เหนื่อย___เดินไม่ไหว", indice: "au point de", reponses: ["จน"] },
    { type: "ecoute", audio: "โชคดีที่เจอคนใจดี", traduction: "Heureusement, j'ai rencontré quelqu'un de gentil.", options: ["โชคดีที่เจอคนใจดี", "ป้าพาผมไปที่สถานี", "แม่ค้าขายมะม่วงริมถนน"], reponse: "โชคดีที่เจอคนใจดี" },
    { type: "traduction", sens: "fr-en", question: "Je me suis perdu. (homme)", reponses: ["ผมหลงทาง"] },
    { type: "ordre", question: "Je n'oublierai pas ce jour-là.", mots: ["ผม", "จะ", "ไม่", "ลืม", "วัน", "นั้น"], reponses: ["ผม จะ ไม่ ลืม วัน นั้น"] },
    { type: "dictee", audio: "แม่ค้าขายมะม่วงริมถนน", traduction: "La marchande vend des mangues au bord de la route.", reponses: ["แม่ค้าขายมะม่วงริมถนน"] },
  ],
});
