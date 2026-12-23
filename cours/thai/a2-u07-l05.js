Cours.lecon("thai", {
  id: "a2-u07-l05",
  titre: "ชอบ, รัก, เกลียด : les goûts",
  objectifs: ["Dire ce qu'on aime", "Dire ce qu'on n'aime pas", "Dire ce qu'on préfère"],
  vocabulaire: [
    { id: "th.chaawp", en: "ชอบ", rom: "châawp", fr: "aimer (bien)", exemple: { en: "ฉันชอบฟังเพลง", rom: "chǎn châawp fang phleeng", fr: "J'aime écouter de la musique." } },
    { id: "th.chaawp-maak-kwaa", en: "ชอบมากกว่า", rom: "châawp mâak kwàa", fr: "préférer", exemple: { en: "ผมชอบชามากกว่ากาแฟ", rom: "phǒm châawp chaa mâak kwàa kaa-faae", fr: "Je préfère le thé au café." } },
    { id: "th.rak-a2-u07-l05", en: "รัก", rom: "rák", fr: "aimer (d'amour)", exemple: { en: "เขารักครอบครัวมาก", rom: "khǎo rák khrâawp-khrua mâak", fr: "Il aime beaucoup sa famille." } },
    { id: "th.kliat", en: "เกลียด", rom: "klìat", fr: "détester", exemple: { en: "น้องเกลียดผัก", rom: "náawng klìat phàk", fr: "Mon petit frère déteste les légumes." } },
    { id: "th.len-kii-laa", en: "เล่นกีฬา", rom: "lên kii-laa", fr: "faire du sport", exemple: { en: "คุณชอบเล่นกีฬาอะไร", rom: "khun châawp lên kii-laa à-rai", fr: "Quel sport aimes-tu faire ?" } },
    { id: "th.ngaan-a-di-reek", en: "งานอดิเรก", rom: "ngaan à-dì-rèek", fr: "loisir / passe-temps", exemple: { en: "งานอดิเรกของคุณคืออะไร", rom: "ngaan à-dì-rèek khǎawng khun khuue à-rai", fr: "Quel est ton passe-temps ?" } },
  ],
  grammaire: `## ชอบ + nom ou verbe
*ชอบ**แมว*** (châawp maaeo) j'aime les chats ; *ชอบ**อ่าน**หนังสือ* (châawp àan nǎng-sǔe) j'aime lire. Rien entre les deux verbes.

## Du plus au moins
| Thaï | Français |
|---|---|
| *ชอบที่สุด* châawp thîi-sùt | aimer le plus |
| *ชอบมาก* châawp mâak | aimer beaucoup |
| *ชอบ* | aimer bien |
| *เฉยๆ* chǒoei chǒoei | ça m'est égal |
| *ไม่ค่อยชอบ* mâi khâauy châawp | ne pas trop aimer |
| *ไม่ชอบ* mâi châawp | ne pas aimer |

## Préférer A à B
*ชอบ A **มากกว่า** B* (châawp… mâak kwàa…)

## รัก, seulement pour l'affection
On *รัก* une personne, un animal, son pays. Pour la musique ou un plat : *ชอบ*.`,
  romanisation: {"ชอบ":"châawp","มากกว่า":"mâak kwàa","ฉันชอบอาหารจานนี้":"chǎn châawp aa-hǎan jaan níi","ฉันรักอาหารจานนี้มาก":"chǎn rák aa-hǎan jaan níi mâak","ฉันเป็นอาหารจานนี้":"chǎn pen aa-hǎan jaan níi","คุณชอบเล่นกีฬาอะไร":"khun châawp lên kii-laa à-rai","คุณชอบเล่นกีฬาอะไรครับ":"khun châawp lên kii-laa à-rai khráp","คุณชอบเล่นกีฬาอะไรคะ":"khun châawp lên kii-laa à-rai khá"},
  exercices: [
    { type: "trous", question: "ฉัน___ฟังเพลง", indice: "aime", reponses: ["ชอบ"] },
    { type: "paires", paires: [["ชอบ", "aimer (bien)"], ["ชอบมากกว่า", "préférer"], ["รัก", "aimer (d'amour)"], ["เกลียด", "détester"], ["เล่นกีฬา", "faire du sport"]] },
    { type: "trous", question: "ผมชอบชา___กาแฟ", indice: "plus que", reponses: ["มากกว่า"] },
    { type: "ordre", question: "J'aime écouter de la musique.", mots: ["ฉัน", "ชอบ", "ฟัง", "เพลง"], reponses: ["ฉัน ชอบ ฟัง เพลง"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« เฉยๆ »", options: ["ça m'est égal", "j'adore", "je déteste"], reponse: "ça m'est égal" },
    { type: "dictee", audio: "ผมชอบชามากกว่ากาแฟ", traduction: "Je préfère le thé au café.", reponses: ["ผมชอบชามากกว่ากาแฟ"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'aime ce plat. »", options: ["ฉันชอบอาหารจานนี้", "ฉันรักอาหารจานนี้มาก", "ฉันเป็นอาหารจานนี้"], reponse: "ฉันชอบอาหารจานนี้" },
    { type: "ecoute", audio: "เขารักครอบครัวมาก", traduction: "Il aime beaucoup sa famille.", options: ["เขารักครอบครัวมาก", "น้องเกลียดผัก", "คุณชอบเล่นกีฬาอะไร"], reponse: "เขารักครอบครัวมาก" },
    { type: "traduction", sens: "fr-en", question: "Quel sport aimes-tu faire ?", reponses: ["คุณชอบเล่นกีฬาอะไร / คุณชอบเล่นกีฬาอะไรครับ / คุณชอบเล่นกีฬาอะไรคะ"] },
    { type: "ordre", question: "Quel est ton passe-temps ?", mots: ["งานอดิเรก", "ของ", "คุณ", "คือ", "อะไร"], reponses: ["งานอดิเรก ของ คุณ คือ อะไร"] },
    { type: "dictee", audio: "คุณชอบเล่นกีฬาอะไร", traduction: "Quel sport aimes-tu faire ?", reponses: ["คุณชอบเล่นกีฬาอะไร"] },
  ],
});
