Cours.lecon("russe", {
  id: "b2-u02-l02",
  titre: "Ни пуха ни пера : premières expressions",
  objectifs: ["Souhaiter bonne chance", "Comprendre des expressions imagées", "Les replacer dans une phrase"],
  vocabulaire: [
    { id: "ru.ni-pukha-ni-pera", en: "ни пуха ни пера", fr: "bonne chance (merde !)", note: "On répond toujours : к чёрту!", exemple: { en: "Ни пуха ни пера! К чёрту!", fr: "Bonne chance ! Au diable !" } },
    { id: "ru.veshat-lapshu-na-ushi", en: "вешать лапшу на уши", fr: "raconter des salades", exemple: { en: "Не вешай мне лапшу на уши!", fr: "Ne me raconte pas de salades !" } },
    { id: "ru.kogda-rak-na-gore-svistnet", en: "когда рак на горе свистнет", fr: "quand les poules auront des dents", exemple: { en: "Он придёт, когда рак на горе свистнет.", fr: "Il viendra quand les poules auront des dents." } },
    { id: "ru.kak-ryba-v-vode", en: "как рыба в воде", fr: "comme un poisson dans l'eau", exemple: { en: "Она здесь как рыба в воде.", fr: "Elle est ici comme un poisson dans l'eau." } },
    { id: "ru.delat-iz-mukhi-slona-b2-u02-l02", en: "делать из мухи слона", fr: "en faire une montagne", exemple: { en: "Не делай из мухи слона!", fr: "N'en fais pas une montagne !" } },
    { id: "ru.u-chyorta-na-kulichkakh", en: "у чёрта на куличках", fr: "au bout du monde, au diable vauvert", exemple: { en: "Он живёт у чёрта на куличках.", fr: "Il habite au bout du monde." } },
  ],
  grammaire: `## L'image et le sens
| Russe | Mot à mot |
|---|---|
| *ни пуха ни пера* | ni duvet ni plume |
| *вешать лапшу на уши* | accrocher des nouilles aux oreilles |
| *когда рак на горе свистнет* | quand l'écrevisse sifflera sur la montagne |
| *делать из мухи слона* | faire d'une mouche un éléphant |
| *у чёрта на куличках* | chez le diable, dans les champs lointains |

## Quand les employer
Toutes sont **familières** : entre amis, en famille, pas dans une lettre.

*Ни пуха ни пера!* se dit avant un examen ou une épreuve. Répondre *спасибо* porterait malheur : on dit ***К чёрту!***

## Le verbe se conjugue
*Он **вешает** мне лапшу на уши.* — Il me raconte des salades. *Ты **делаешь** из мухи слона.*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "On répond à « Ни пуха ни пера! »", options: ["К чёрту!", "Спасибо!", "Пожалуйста!"], reponse: "К чёрту!" },
    { type: "paires", paires: [["ни пуха ни пера", "bonne chance (merde !)"], ["вешать лапшу на уши", "raconter des salades"], ["когда рак на горе свистнет", "quand les poules auront des dents"], ["как рыба в воде", "comme un poisson dans l'eau"], ["делать из мухи слона", "en faire une montagne"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« делать из мухи слона »", options: ["exagérer", "dompter", "cuisiner"], reponse: "exagérer" },
    { type: "ordre", question: "Bonne chance ! Au diable !", mots: ["Ни", "пуха", "ни", "пера!", "К", "чёрту!"], reponses: ["Ни пуха ни пера! К чёрту!"] },
    { type: "trous", question: "Когда ___ на горе свистнет", indice: "écrevisse", reponses: ["рак"] },
    { type: "dictee", audio: "Не вешай мне лапшу на уши!", traduction: "Ne me raconte pas de salades !", reponses: ["Не вешай мне лапшу на уши!"] },
    { type: "trous", question: "Она здесь как ___ в воде.", indice: "poisson", reponses: ["рыба"] },
    { type: "ecoute", audio: "Он придёт, когда рак на горе свистнет.", traduction: "Il viendra quand les poules auront des dents.", options: ["Он придёт, когда рак на горе свистнет.", "Она здесь как рыба в воде.", "Не делай из мухи слона!"], reponse: "Он придёт, когда рак на горе свистнет." },
    { type: "traduction", sens: "fr-en", question: "N'en fais pas une montagne !", reponses: ["Не делай из мухи слона!"] },
    { type: "ordre", question: "Il habite au bout du monde.", mots: ["Он", "живёт", "у", "чёрта", "на", "куличках."], reponses: ["Он живёт у чёрта на куличках."] },
    { type: "dictee", audio: "Не делай из мухи слона!", traduction: "N'en fais pas une montagne !", reponses: ["Не делай из мухи слона!"] },
  ],
});
