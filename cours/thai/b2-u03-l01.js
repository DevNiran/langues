Cours.lecon("thai", {
  id: "b2-u03-l01",
  titre: "L'oral rapide",
  objectifs: ["Reconnaître les sons avalés", "Comprendre les contractions", "Employer les mots du quotidien"],
  vocabulaire: [
    { id: "th.mai-b2-u03-l01", en: "มั้ย", rom: "mái", fr: "(question, oral de ไหม)", exemple: { en: "ไปด้วยกันมั้ย", rom: "pai dûai gan mái", fr: "On y va ensemble ?" } },
    { id: "th.yang-ngai", en: "ยังไง", rom: "yang-ngai", fr: "comment (oral)", note: "Écrit : อย่างไร.", exemple: { en: "เป็นยังไงบ้าง", rom: "pen yang-ngai bâang", fr: "Alors, comment ça va ?" } },
    { id: "th.ngan", en: "งั้น", rom: "ngán", fr: "dans ce cas / alors", exemple: { en: "งั้นไปก่อนนะ", rom: "ngán pai gàawn ná", fr: "Bon, alors j'y vais." } },
    { id: "th.paaep-nueng", en: "แป๊บนึง", rom: "páaep nueng", fr: "une seconde / un instant", exemple: { en: "รอแป๊บนึงนะ", rom: "raaw páaep nueng ná", fr: "Attends une seconde." } },
    { id: "th.noe", en: "เนอะ", rom: "nóe", fr: "hein (accord)", exemple: { en: "วันนี้ร้อนเนอะ", rom: "wan-níi ráawn nóe", fr: "Il fait chaud aujourd'hui, hein ?" } },
    { id: "th.rai-a", en: "ไรอะ", rom: "rai à", fr: "quoi ? (très familier)", note: "= ทำอะไร.", exemple: { en: "ทำไรอะ", rom: "tham rai à", fr: "Tu fais quoi ?" } },
  ],
  grammaire: `## Écrit → entendu
| Écrit | Oral rapide |
|---|---|
| *อะไร* à-rai | « rai » |
| *อย่างไร* | *ยังไง* |
| *หรือ* rǔue | *เหรอ, อ๋อ* (rǒoe) |
| *หนึ่ง* après un classificateur | *นึง* (nueng, ton neutre) |
| *ครับ* khráp | « kháp » |
| *อย่างนั้น* | *งั้น* |
| *อย่างนี้* | *งี้* |
| *มหาวิทยาลัย* | *มหา'ลัย* (má-hǎa-lai) |

## R et l
Au quotidien, **r → l** : *รัก* « lák », *เรียน* « lian ». Et dans les groupes, il tombe : *ครู* « khuu », *ปลา* « paa ». Au journal télévisé, on le roule.

## Les pronoms familiers
| | |
|---|---|
| *เรา* rao | je / nous, doux |
| *แก, เธอ* gaae, thooe | tu |
| *กู, มึง* guu, mueng | je, tu : **vulgaire**, entre amis intimes |

## Réagir
*จริงดิ* (jing dì) sérieux ?, *เออ* (ooe) ouais, *อ๋อ* (ǎaw) ah d'accord, *ตลกอะ* (tà-lòk à) trop drôle`,
  romanisation: {"นึง":"nueng","หนึ่ง":"nùeng","ไปด้วยกันมั้ย":"pai dûai gan mái","ไปด้วยกันไหม":"pai dûai gan mái","ไปด้วยกันไหมครับ":"pai dûai gan mái khráp","ไปด้วยกันไหมคะ":"pai dûai gan mái khá"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« งั้น »", options: ["dans ce cas", "une seconde", "où"], reponse: "dans ce cas" },
    { type: "paires", paires: [["มั้ย", "(question, oral de ไหม)"], ["ยังไง", "comment (oral)"], ["งั้น", "dans ce cas / alors"], ["แป๊บนึง", "une seconde / un instant"], ["เนอะ", "hein (accord)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« รัก » dit très vite ressemble à", options: ["lák", "sák", "nák"], reponse: "lák" },
    { type: "ordre", question: "On y va ensemble ?", mots: ["ไป", "ด้วย", "กัน", "มั้ย"], reponses: ["ไป ด้วย กัน มั้ย"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« กู, มึง » sont", options: ["vulgaires", "très polis", "réservés aux moines"], reponse: "vulgaires" },
    { type: "dictee", audio: "เป็นยังไงบ้าง", traduction: "Alors, comment ça va ?", reponses: ["เป็นยังไงบ้าง"] },
    { type: "trous", question: "รอแป๊บ___นะ", indice: "une (seconde)", reponses: ["นึง / หนึ่ง"] },
    { type: "ecoute", audio: "งั้นไปก่อนนะ", traduction: "Bon, alors j'y vais.", options: ["งั้นไปก่อนนะ", "รอแป๊บนึงนะ", "วันนี้ร้อนเนอะ"], reponse: "งั้นไปก่อนนะ" },
    { type: "traduction", sens: "fr-en", question: "On y va ensemble ?", reponses: ["ไปด้วยกันมั้ย / ไปด้วยกันไหม / ไปด้วยกันไหมครับ / ไปด้วยกันไหมคะ"] },
    { type: "ordre", question: "Il fait chaud aujourd'hui, hein ?", mots: ["วันนี้", "ร้อน", "เนอะ"], reponses: ["วันนี้ ร้อน เนอะ"] },
    { type: "dictee", audio: "รอแป๊บนึงนะ", traduction: "Attends une seconde.", reponses: ["รอแป๊บนึงนะ"] },
  ],
});
