Cours.lecon("coreen", {
  id: "a1-u01-l03",
  titre: "Hangul 2 : consonnes fortes, voyelles composées",
  objectifs: ["Lire ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ", "Distinguer consonnes simples, aspirées et tendues", "Lire les voyelles en y et en w"],
  vocabulaire: [
    { id: "ko.abeoji", en: "아버지", rom: "abeoji", fr: "père", note: "Poli. Familier : « 아빠 » (appa, papa)." },
    { id: "ko.appa", en: "아빠", rom: "appa", fr: "papa", note: "ㅃ : un p serré, sans souffle." },
    { id: "ko.uyu", en: "우유", rom: "uyu", fr: "lait" },
    { id: "ko.keopi", en: "커피", rom: "keopi", fr: "café", note: "ㅋ et ㅍ : k et p avec un fort souffle." },
    { id: "ko.cha", en: "차", rom: "cha", fr: "thé / voiture" },
    { id: "ko.ko", en: "코", rom: "ko", fr: "nez" },
    { id: "ko.podo", en: "포도", rom: "podo", fr: "raisin" },
    { id: "ko.hana", en: "하나", rom: "hana", fr: "un (1)" },
    { id: "ko.bissayo", en: "비싸요", rom: "bissayo", fr: "c'est cher", note: "ㅆ : un s serré, tendu." },
    { id: "ko.uija", en: "의자", rom: "uija", fr: "chaise" },
    { id: "ko.sagwa", en: "사과", rom: "sagwa", fr: "pomme / excuses", note: "ㅘ = « wa »." },
    { id: "ko.gae", en: "개", rom: "gae", fr: "chien", note: "ㅐ = « è »." },
  ],
  romanisation: {
    "ㅈ": "j", "ㅊ": "ch", "ㅋ": "k", "ㅌ": "t", "ㅍ": "p", "ㅎ": "h",
    "ㄲ": "kk", "ㄸ": "tt", "ㅃ": "pp", "ㅆ": "ss", "ㅉ": "jj",
    "ㅐ": "ae", "ㅔ": "e", "ㅑ": "ya", "ㅕ": "yeo", "ㅛ": "yo", "ㅠ": "yu", "ㅘ": "wa", "ㅝ": "wo", "ㅢ": "ui",
    "불": "bul", "풀": "pul", "뿔": "ppul", "커피 주세요.": "keopi juseyo.", "우유 하나 주세요.": "uyu hana juseyo.",
  },
  grammaire: `## 6 nouvelles consonnes
| Lettre | Son | Exemple |
|---|---|---|
| ㅈ | j (doux, entre « dj » et « tch ») | *의자* |
| ㅊ | tch avec souffle | *차* |
| ㅋ | k avec souffle | *코* |
| ㅌ | t avec souffle | |
| ㅍ | p avec souffle | *포도* |
| ㅎ | h soufflé | *하나* |

## Trois séries : simple, aspirée, tendue
C'est la difficulté n°1 du coréen pour l'oreille : trois consonnes proches, trois mots différents.

| Simple (doux) | Aspirée (souffle) | Tendue (serrée) |
|---|---|---|
| ㄱ g | ㅋ k | ㄲ kk |
| ㄷ d | ㅌ t | ㄸ tt |
| ㅂ b | ㅍ p | ㅃ pp |
| ㅈ j | ㅊ ch | ㅉ jj |
| ㅅ s | — | ㅆ ss |

Exemple célèbre : *불* (bul, feu), *풀* (pul, herbe), *뿔* (ppul, corne).

Astuce : mettez la main devant la bouche. Avec une **aspirée**, vous sentez un souffle ; avec une **tendue**, la gorge se serre et il n'y a aucun souffle.

## Voyelles en y et en w
- Un trait de plus = un **y** devant : ㅏ a → **ㅑ ya**, ㅓ eo → **ㅕ yeo**, ㅗ o → **ㅛ yo**, ㅜ u → **ㅠ yu**.
- **ㅐ** (ae) et **ㅔ** (e) se prononcent tous deux « è » aujourd'hui.
- Combinaisons en **w** : **ㅘ** (o + a = wa), **ㅝ** (u + eo = wo).
- **ㅢ** (eu + i) : « eui », souvent simplifié en « i » ou « è ».

## Commander, déjà !
*커피 주세요.* — Un café, s'il vous plaît. (« keopi juseyo »)`,
  exercices: [
    { type: "qcm", sansRom: true, consigne: "Comment se lit cette consonne ?", question: "ㅊ", options: ["ch (avec souffle)", "j", "s"], reponse: "ch (avec souffle)" },
    { type: "qcm", sansRom: true, consigne: "Comment se lit cette voyelle ?", question: "ㅑ", options: ["ya", "yeo", "a"], reponse: "ya" },
    { type: "qcm", sansRom: true, consigne: "Comment se lit cette voyelle ?", question: "ㅘ", options: ["wa", "wo", "o"], reponse: "wa" },
    { type: "ecoute", sansRom: true, audio: "불", traduction: "feu", options: ["불", "풀", "뿔"], reponse: "불", explication: "ㅂ simple : doux, sans souffle ni tension." },
    { type: "ecoute", sansRom: true, audio: "아빠", traduction: "papa", options: ["아빠", "아파", "아바"], reponse: "아빠" },
    { type: "paires", paires: [["우유", "lait"], ["포도", "raisin"], ["개", "chien"], ["사과", "pomme"]] },
    { type: "dictee", audio: "커피", traduction: "café", reponses: ["커피"] },
    { type: "dictee", audio: "아버지", traduction: "père", reponses: ["아버지"] },
    { type: "traduction", sens: "fr-en", question: "nez", reponses: ["코"] },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce mot ?", question: "의자", options: ["uija", "eoja", "uiya"], reponse: "uija" },
    { type: "traduction", sens: "fr-en", question: "Un café, s'il vous plaît.", reponses: ["커피 주세요."] },
    { type: "trous", question: "우유 ___ 주세요. (un)", indice: "un (1)", reponses: ["하나"] },
    { type: "ecoute", sansRom: true, audio: "비싸요", traduction: "c'est cher", options: ["비싸요", "비사요"], reponse: "비싸요" },
    { type: "dictee", audio: "우유 하나 주세요.", traduction: "Un lait, s'il vous plaît.", reponses: ["우유 하나 주세요."] },
    { type: "traduction", sens: "fr-en", question: "thé", reponses: ["차"] },
    { type: "traduction", sens: "en-fr", question: "비싸요.", reponses: ["C'est cher."] },
  ],
});
