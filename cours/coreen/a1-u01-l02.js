Cours.lecon("coreen", {
  id: "a1-u01-l02",
  titre: "Hangul 1 : voyelles et consonnes de base",
  objectifs: ["Lire les 6 voyelles de base", "Lire 8 consonnes de base", "Assembler des syllabes et lire vos premiers mots"],
  vocabulaire: [
    { id: "ko.ai", en: "아이", rom: "ai", fr: "enfant" },
    { id: "ko.oi", en: "오이", rom: "oi", fr: "concombre" },
    { id: "ko.nara", en: "나라", rom: "nara", fr: "pays" },
    { id: "ko.namu", en: "나무", rom: "namu", fr: "arbre" },
    { id: "ko.bada", en: "바다", rom: "bada", fr: "mer" },
    { id: "ko.meori", en: "머리", rom: "meori", fr: "tête / cheveux" },
    { id: "ko.eomeoni", en: "어머니", rom: "eomeoni", fr: "mère", note: "Poli. Familier : « 엄마 » (eomma, maman)." },
    { id: "ko.dari", en: "다리", rom: "dari", fr: "jambe / pont" },
    { id: "ko.nugu", en: "누구", rom: "nugu", fr: "qui ?" },
    { id: "ko.gasu", en: "가수", rom: "gasu", fr: "chanteur / chanteuse" },
    { id: "ko.uri", en: "우리", rom: "uri", fr: "nous / notre", note: "Les Coréens disent « notre mère », « notre pays » là où l'on dit « ma »." },
    { id: "ko.gogi", en: "고기", rom: "gogi", fr: "viande" },
  ],
  romanisation: {
    "ㅏ": "a", "ㅓ": "eo", "ㅗ": "o", "ㅜ": "u", "ㅡ": "eu", "ㅣ": "i",
    "ㄱ": "g / k", "ㄴ": "n", "ㄷ": "d / t", "ㄹ": "r / l", "ㅁ": "m", "ㅂ": "b / p", "ㅅ": "s", "ㅇ": "(muet)",
    "아": "a", "어": "eo", "오": "o", "우": "u", "으": "eu", "이": "i",
    "가": "ga", "나": "na", "다": "da", "라": "ra", "마": "ma", "바": "ba", "사": "sa", "거": "geo", "구": "gu", "소": "so",
  },
  grammaire: `## Le hangul : des lettres rangées en syllabes
Les lettres ne s'écrivent pas en ligne comme en français : elles se **groupent en blocs d'une syllabe**. Chaque bloc commence par une consonne et contient une voyelle :
- *가* = ㄱ (g) + ㅏ (a) → « ga »
- *나무* = 나 (na) + 무 (mu) → « namu »

## Les 6 voyelles de base
| Lettre | Son | Syllabe |
|---|---|---|
| ㅏ | a | *아* |
| ㅓ | **eo** : un « o » très ouvert, proche du « o » de « bol » | *어* |
| ㅗ | o fermé, lèvres arrondies | *오* |
| ㅜ | ou | *우* |
| ㅡ | **eu** : lèvres étirées, comme un sourire | *으* |
| ㅣ | i | *이* |

Astuce : le petit trait indique la direction. ㅏ (vers la droite) / ㅓ (vers la gauche), ㅗ (vers le haut) / ㅜ (vers le bas).

## 8 consonnes de base
| Lettre | Son | Exemple |
|---|---|---|
| ㄱ | g / k | *가* ga |
| ㄴ | n | *나* na |
| ㄷ | d / t | *다* da |
| ㄹ | r / l (entre les deux) | *라* ra |
| ㅁ | m | *마* ma |
| ㅂ | b / p | *바* ba |
| ㅅ | s (ch devant i : *시* = « shi ») | *사* sa |
| ㅇ | **muet** au début d'une syllabe | *아* a |

Le **ㅇ** sert à « tenir la place » quand une syllabe commence par une voyelle : *아이* (enfant) = a-i.

Les consonnes ㄱ, ㄷ, ㅂ sont **douces** : entre g et k, d et t, b et p. On les entend plus « k / t / p » en début de mot.`,
  exercices: [
    { type: "qcm", sansRom: true, consigne: "Quel son fait cette voyelle ?", question: "ㅓ", options: ["eo (o ouvert)", "a", "ou"], reponse: "eo (o ouvert)" },
    { type: "qcm", sansRom: true, consigne: "Quel son fait cette voyelle ?", question: "ㅡ", options: ["eu (lèvres étirées)", "ou", "i"], reponse: "eu (lèvres étirées)" },
    { type: "qcm", sansRom: true, consigne: "Comment se lit cette syllabe ?", question: "나", options: ["na", "da", "ma"], reponse: "na" },
    { type: "qcm", sansRom: true, consigne: "Au début d'une syllabe, ㅇ se prononce…", question: "ㅇ", options: ["il ne se prononce pas", "ng", "o"], reponse: "il ne se prononce pas" },
    { type: "ecoute", sansRom: true, audio: "바다", traduction: "mer", options: ["바다", "나라", "다리"], reponse: "바다" },
    { type: "paires", paires: [["아이", "enfant"], ["나무", "arbre"], ["고기", "viande"], ["우리", "nous"]] },
    { type: "dictee", audio: "나라", traduction: "pays", reponses: ["나라"], explication: "En romanisation : « nara »." },
    { type: "dictee", audio: "어머니", traduction: "mère", reponses: ["어머니"] },
    { type: "traduction", sens: "fr-en", question: "qui ?", reponses: ["누구"] },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce mot ?", question: "머리", options: ["meori", "mori", "mari"], reponse: "meori" },
    { type: "ecoute", sansRom: true, audio: "오이", traduction: "concombre", options: ["오이", "아이", "우리"], reponse: "오이" },
    { type: "traduction", sens: "fr-en", question: "chanteur", reponses: ["가수"] },
    { type: "trous", question: "___ 아이 (notre enfant)", indice: "notre", reponses: ["우리"] },
    { type: "dictee", audio: "다리", traduction: "jambe / pont", reponses: ["다리"] },
    { type: "traduction", sens: "fr-en", question: "arbre", reponses: ["나무"] },
    { type: "traduction", sens: "en-fr", question: "바다", reponses: ["mer / la mer"] },
  ],
});
