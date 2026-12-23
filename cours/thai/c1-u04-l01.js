Cours.lecon("thai", {
  id: "c1-u04-l01",
  titre: "ในความเห็นของผม : argumenter",
  objectifs: ["Exposer une thèse", "Citer et nuancer", "Conclure"],
  vocabulaire: [
    { id: "th.hen-duai-kap", en: "เห็นด้วยกับ", rom: "hěn dûai kàp", fr: "être d'accord avec", exemple: { en: "ผมเห็นด้วยกับคุณบางส่วน", rom: "phǒm hěn dûai kàp khun baang sùan", fr: "Je suis en partie d'accord avec vous." } },
    { id: "th.heet-phon", en: "เหตุผล", rom: "hèet-phǒn", fr: "raison, argument", exemple: { en: "เหตุผลของเขาฟังไม่ขึ้น", rom: "hèet-phǒn khǎawng khǎo fang mâi khûen", fr: "Ses arguments ne tiennent pas." } },
    { id: "th.phon-kra-thop", en: "ผลกระทบ", rom: "phǒn krà-thóp", fr: "impact", exemple: { en: "เรื่องนี้มีผลกระทบต่อสังคม", rom: "rûeang níi mii phǒn krà-thóp tàaw sǎng-khom", fr: "Cette affaire a un impact sur la société." } },
    { id: "th.nai-thaang-klap-kan", en: "ในทางกลับกัน", rom: "nai thaang klàp kan", fr: "à l'inverse", exemple: { en: "ในทางกลับกันบางคนไม่เห็นด้วย", rom: "nai thaang klàp kan baang khon mâi hěn dûai", fr: "À l'inverse, certains ne sont pas d'accord." } },
    { id: "th.liik-liang", en: "หลีกเลี่ยง", rom: "lìik-lîang", fr: "éviter", exemple: { en: "เราไม่ควรหลีกเลี่ยงปัญหานี้", rom: "rao mâi khuan lìik-lîang pan-hǎa níi", fr: "Nous ne devrions pas éviter ce problème." } },
    { id: "th.khaaw-sa-nooe", en: "ข้อเสนอ", rom: "khâaw sà-nǒoe", fr: "proposition", exemple: { en: "ข้อเสนอนี้น่าสนใจมาก", rom: "khâaw sà-nǒoe níi nâa sǒn-jai mâak", fr: "Cette proposition est très intéressante." } },
  ],
  grammaire: `## La charpente
| Étape | Formule |
|---|---|
| thèse | *ในความเห็นของผม…* (nai khwaam-hěn khǎawng phǒm) à mon avis |
| fait connu | *เป็นที่ทราบกันดีว่า…* (pen thîi sâap kan dii wâa) il est bien connu que |
| source | *จากการสำรวจพบว่า…* (jàak kaan sǎm-rùat phóp wâa) une enquête montre que |
| concession | *แม้…ก็ตาม* bien que |
| contraste | *ในทางตรงกันข้าม* (trong kan khâam) au contraire |
| conclusion | *กล่าวโดยสรุป* (klàao dooi sà-rùp) en résumé |

## Nuancer
- *มีแนวโน้มว่า* (naaeo-nóom) — la tendance est que
- *อาจกล่าวได้ว่า* (àat klàao dâi wâa) — on peut dire que
- *ไม่มากก็น้อย* (mâi mâak kâaw náawy) — peu ou prou
- *ในระดับหนึ่ง* (nai rá-dàp nùeng) — dans une certaine mesure

## Écrire sans « je »
Le thaï soutenu efface la personne : *เห็นได้ว่า* (on voit que), *ควรพิจารณา* (il convient d'examiner), *จำเป็นต้อง* (il est nécessaire de).

## Trois mots à changer
| Oral | Essai |
|---|---|
| *เยอะ* | *จำนวนมาก* (jam-nuan mâak) |
| *เรื่องใหญ่* | *ประเด็นสำคัญ* (prà-den sǎm-khan) |
| *แก้* | *แก้ไขปรับปรุง* (kâae-khǎi pràp-prung) |`,
  romanisation: {"กับ":"kàp","กล่าวโดยสรุป":"klàao dooi sà-rùp","ว่าแต่":"wâa tàae","เอาล่ะ":"ao lâ","ต่อ":"tàaw","ข้อเสนอนี้น่าสนใจมาก":"khâaw sà-nǒoe níi nâa sǒn-jai mâak"},
  exercices: [
    { type: "trous", question: "ผมเห็นด้วย___คุณ", indice: "avec", reponses: ["กับ"] },
    { type: "paires", paires: [["เห็นด้วยกับ", "être d'accord avec"], ["เหตุผล", "raison, argument"], ["ผลกระทบ", "impact"], ["ในทางกลับกัน", "à l'inverse"], ["หลีกเลี่ยง", "éviter"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour conclure un essai :", options: ["กล่าวโดยสรุป", "ว่าแต่", "เอาล่ะ"], reponse: "กล่าวโดยสรุป" },
    { type: "ordre", question: "Je suis en partie d'accord avec vous.", mots: ["ผม", "เห็นด้วย", "กับ", "คุณ", "บางส่วน"], reponses: ["ผม เห็นด้วย กับ คุณ บางส่วน"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ในระดับหนึ่ง »", options: ["dans une certaine mesure", "au premier étage", "une seule fois"], reponse: "dans une certaine mesure" },
    { type: "dictee", audio: "เหตุผลของเขาฟังไม่ขึ้น", traduction: "Ses arguments ne tiennent pas.", reponses: ["เหตุผลของเขาฟังไม่ขึ้น"] },
    { type: "trous", question: "เรื่องนี้มีผลกระทบ___สังคม", indice: "sur", reponses: ["ต่อ"] },
    { type: "ecoute", audio: "เรื่องนี้มีผลกระทบต่อสังคม", traduction: "Cette affaire a un impact sur la société.", options: ["เรื่องนี้มีผลกระทบต่อสังคม", "ในทางกลับกันบางคนไม่เห็นด้วย", "เราไม่ควรหลีกเลี่ยงปัญหานี้"], reponse: "เรื่องนี้มีผลกระทบต่อสังคม" },
    { type: "traduction", sens: "fr-en", question: "Cette proposition est très intéressante.", reponses: ["ข้อเสนอนี้น่าสนใจมาก"] },
    { type: "ordre", question: "Cette proposition est très intéressante.", mots: ["ข้อเสนอ", "นี้", "น่า", "สนใจ", "มาก"], reponses: ["ข้อเสนอ นี้ น่า สนใจ มาก"] },
    { type: "dictee", audio: "เราไม่ควรหลีกเลี่ยงปัญหานี้", traduction: "Nous ne devrions pas éviter ce problème.", reponses: ["เราไม่ควรหลีกเลี่ยงปัญหานี้"] },
  ],
});
