Cours.lecon("thai", {
  id: "c2-u01-l02",
  titre: "คำผวน : jouer avec les sons",
  objectifs: ["Comprendre une contrepèterie", "Dire un virelangue", "Retenir des mots rimés"],
  vocabulaire: [
    { id: "th.kham-phuan", en: "คำผวน", rom: "kham phǔan", fr: "contrepèterie", exemple: { en: "คนไทยชอบเล่นคำผวน", rom: "khon thai châawp lên kham phǔan", fr: "Les Thaïlandais aiment les contrepèteries." } },
    { id: "th.sa-nuk", en: "สนุก", rom: "sà-nùk", fr: "amusant", exemple: { en: "ทำงานให้สนุกนะ", rom: "tham-ngaan hâi sà-nùk ná", fr: "Travaille en t'amusant." } },
    { id: "th.muk-ta-lok", en: "มุกตลก", rom: "múk tà-lòk", fr: "blague", exemple: { en: "เขาเล่ามุกตลกเก่ง", rom: "khǎo lâo múk tà-lòk kèng", fr: "Il raconte bien les blagues." } },
    { id: "th.khlaawng-jaawng", en: "คล้องจอง", rom: "khláawng-jaawng", fr: "qui rime", exemple: { en: "สองคำนี้คล้องจองกัน", rom: "sǎawng kham níi khláawng-jaawng kan", fr: "Ces deux mots riment." } },
    { id: "th.aawk-siang", en: "ออกเสียง", rom: "àawk sǐang", fr: "prononcer", exemple: { en: "คำนี้ออกเสียงยาก", rom: "kham níi àawk sǐang yâak", fr: "Ce mot est difficile à prononcer." } },
    { id: "th.lin-phan-kan", en: "ลิ้นพันกัน", rom: "lín phan kan", fr: "avoir la langue qui fourche", note: "« la langue s'emmêle ».", exemple: { en: "ผมพูดเร็วจนลิ้นพันกัน", rom: "phǒm phûut reo jon lín phan kan", fr: "Je parle si vite que ma langue fourche." } },
  ],
  grammaire: `## La contrepèterie : คำผวน
On échange les **rimes** de deux syllabes ; le résultat est souvent grivois. On en trouve dans les chansons, les sketchs et les noms de boutiques.

## Virelangues
| Thaï | Lecture | Français |
|---|---|---|
| *ใครขายไข่ไก่* | khrai khǎai khài kài | Qui vend des œufs de poule ? |
| *ไม้ใหม่ไม่ไหม้* | mái mài mâi mâi | Le bois neuf ne brûle pas. |

Le second : quatre fois « mai », trois tons.

## La langue aime rimer
| Expression | Sens |
|---|---|
| *ข้าวยากหมากแพง* khâao yâak màak phaaeng | temps de disette, vie chère |
| *ในน้ำมีปลา ในนามีข้าว* nai náam mii plaa nai naa mii khâao | pays d'abondance : du poisson dans l'eau, du riz dans les rizières |`,
  romanisation: {"ยาก":"yâak","เขาเล่ามุกตลกเก่ง":"khǎo lâo múk tà-lòk kèng"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ใครขายไข่ไก่ »", options: ["Qui vend des œufs de poule ?", "Qui a perdu son coq ?", "Qui mange du poulet ?"], reponse: "Qui vend des œufs de poule ?" },
    { type: "paires", paires: [["คำผวน", "contrepèterie"], ["สนุก", "amusant"], ["มุกตลก", "blague"], ["คล้องจอง", "qui rime"], ["ออกเสียง", "prononcer"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ไม้ใหม่ไม่ไหม้ »", options: ["Le bois neuf ne brûle pas.", "Le bois brûle bien.", "Ce n'est pas du bois neuf."], reponse: "Le bois neuf ne brûle pas." },
    { type: "ordre", question: "Les Thaïlandais aiment les contrepèteries.", mots: ["คน", "ไทย", "ชอบ", "เล่น", "คำผวน"], reponses: ["คน ไทย ชอบ เล่น คำผวน"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Dans une « คำผวน », on échange", options: ["les rimes de deux syllabes", "deux prénoms", "deux phrases entières"], reponse: "les rimes de deux syllabes" },
    { type: "dictee", audio: "ทำงานให้สนุกนะ", traduction: "Travaille en t'amusant.", reponses: ["ทำงานให้สนุกนะ"] },
    { type: "trous", question: "คำนี้ออกเสียง___", indice: "difficile", reponses: ["ยาก"] },
    { type: "ecoute", audio: "เขาเล่ามุกตลกเก่ง", traduction: "Il raconte bien les blagues.", options: ["เขาเล่ามุกตลกเก่ง", "สองคำนี้คล้องจองกัน", "คำนี้ออกเสียงยาก"], reponse: "เขาเล่ามุกตลกเก่ง" },
    { type: "traduction", sens: "fr-en", question: "Il raconte bien les blagues.", reponses: ["เขาเล่ามุกตลกเก่ง"] },
    { type: "ordre", question: "Je parle si vite que ma langue fourche.", mots: ["ผม", "พูด", "เร็ว", "จน", "ลิ้นพันกัน"], reponses: ["ผม พูด เร็ว จน ลิ้นพันกัน"] },
    { type: "dictee", audio: "คำนี้ออกเสียงยาก", traduction: "Ce mot est difficile à prononcer.", reponses: ["คำนี้ออกเสียงยาก"] },
  ],
});
