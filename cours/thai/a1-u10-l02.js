Cours.lecon("thai", {
  id: "a1-u10-l02",
  titre: "กว่า, ที่สุด : comparer",
  objectifs: ["Dire plus que", "Dire le plus", "Dire aussi et moins"],
  vocabulaire: [
    { id: "th.gwaa", en: "กว่า", rom: "kwàa", fr: "plus… que", exemple: { en: "รถไฟเร็วกว่ารถเมล์", rom: "rót-fai reo kwàa rót-mee", fr: "Le train est plus rapide que le bus." } },
    { id: "th.thii-sut", en: "ที่สุด", rom: "thîi-sùt", fr: "le plus", exemple: { en: "อาหารจานนี้อร่อยที่สุด", rom: "aa-hǎan jaan níi à-ràauy thîi-sùt", fr: "Ce plat est le meilleur." } },
    { id: "th.thao-kap", en: "เท่ากับ", rom: "thâo kàp", fr: "aussi… que / égal à", exemple: { en: "น้องสูงเท่ากับพี่", rom: "náawng sǔung thâo kàp phîi", fr: "Le cadet est aussi grand que l'aîné." } },
    { id: "th.mai-thao", en: "ไม่…เท่า", rom: "mâi thâo", fr: "pas aussi… que", exemple: { en: "รถเมล์ไม่เร็วเท่ารถไฟ", rom: "rót-mee mâi reo thâo rót-fai", fr: "Le bus n'est pas aussi rapide que le train." } },
    { id: "th.dii-kwaa", en: "ดีกว่า", rom: "dii kwàa", fr: "mieux / meilleur", exemple: { en: "อันนี้ดีกว่าอันนั้น", rom: "an níi dii kwàa an nán", fr: "Celui-ci est mieux que celui-là." } },
    { id: "th.muean-kan", en: "เหมือนกัน", rom: "mǔean kan", fr: "pareil", exemple: { en: "สองอันนี้เหมือนกัน", rom: "sǎawng an níi mǔean kan", fr: "Ces deux-là sont pareils." } },
  ],
  grammaire: `## Le tableau complet
| Français | Thaï |
|---|---|
| plus… que | A + adj. + ***กว่า*** + B |
| le plus | adj. + ***ที่สุด*** |
| aussi… que | A + adj. + ***เท่ากับ*** + B |
| pas aussi… que | A + ***ไม่*** + adj. + ***เท่า*** + B |

*ผมสูง**กว่า**คุณ* (phǒm sǔung kwàa khun) — Je suis plus grand que toi.

## Moins que ?
Le thaï dit rarement « moins ». On retourne la phrase, ou on dit *ไม่…เท่า*.

## Beaucoup plus, un peu plus
- *ถูกกว่า**มาก*** (thùuk kwàa mâak) — beaucoup moins cher
- *ถูกกว่า**นิดหน่อย*** (thùuk kwàa nít-nòi) — un peu moins cher

## Sans le second terme
*แบบนี้ดี**กว่า*** (bàaep níi dii kwàa) — C'est mieux comme ça.`,
  romanisation: {"กว่า":"kwàa","ที่สุด":"thîi-sùt","รถเมล์ไม่เร็วเท่ารถไฟ":"rót-mee mâi reo thâo rót-fai","รถเมล์เร็วกว่ารถไฟ":"rót-mee reo kwàa rót-fai","รถไฟไม่เร็วเท่ารถเมล์":"rót-fai mâi reo thâo rót-mee","อันนี้ดีกว่า":"an níi dii kwàa","อันนี้ดีกว่าครับ":"an níi dii kwàa khráp","อันนี้ดีกว่าค่ะ":"an níi dii kwàa khâ"},
  exercices: [
    { type: "trous", question: "รถไฟเร็ว___รถเมล์", indice: "plus… que", reponses: ["กว่า"] },
    { type: "paires", paires: [["กว่า", "plus… que"], ["ที่สุด", "le plus"], ["เท่ากับ", "aussi… que / égal à"], ["ไม่…เท่า", "pas aussi… que"], ["ดีกว่า", "mieux / meilleur"]] },
    { type: "trous", question: "อาหารจานนี้อร่อย___", indice: "le plus", reponses: ["ที่สุด"] },
    { type: "ordre", question: "Le train est plus rapide que le bus.", mots: ["รถไฟ", "เร็ว", "กว่า", "รถเมล์"], reponses: ["รถไฟ เร็ว กว่า รถเมล์"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« เหมือนกัน »", options: ["pareil", "mieux", "le plus petit"], reponse: "pareil" },
    { type: "dictee", audio: "อาหารจานนี้อร่อยที่สุด", traduction: "Ce plat est le meilleur.", reponses: ["อาหารจานนี้อร่อยที่สุด"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Le bus n'est pas aussi rapide que le train. »", options: ["รถเมล์ไม่เร็วเท่ารถไฟ", "รถเมล์เร็วกว่ารถไฟ", "รถไฟไม่เร็วเท่ารถเมล์"], reponse: "รถเมล์ไม่เร็วเท่ารถไฟ" },
    { type: "ecoute", audio: "น้องสูงเท่ากับพี่", traduction: "Le cadet est aussi grand que l'aîné.", options: ["น้องสูงเท่ากับพี่", "รถเมล์ไม่เร็วเท่ารถไฟ", "อันนี้ดีกว่าอันนั้น"], reponse: "น้องสูงเท่ากับพี่" },
    { type: "traduction", sens: "fr-en", question: "Celui-ci est mieux.", reponses: ["อันนี้ดีกว่า / อันนี้ดีกว่าครับ / อันนี้ดีกว่าค่ะ"] },
    { type: "ordre", question: "Ces deux-là sont pareils.", mots: ["สอง", "อัน", "นี้", "เหมือนกัน"], reponses: ["สอง อัน นี้ เหมือนกัน"] },
    { type: "dictee", audio: "อันนี้ดีกว่าอันนั้น", traduction: "Celui-ci est mieux que celui-là.", reponses: ["อันนี้ดีกว่าอันนั้น"] },
  ],
});
