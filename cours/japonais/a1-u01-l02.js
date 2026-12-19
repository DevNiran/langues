Cours.lecon("japonais", {
  id: "a1-u01-l02",
  titre: "Hiragana 1 : a, ka, sa",
  objectifs: ["Lire les 5 voyelles あ い う え お", "Lire les séries か et さ", "Lire et écrire vos premiers mots"],
  vocabulaire: [
    { id: "ja.ao", en: "あお", rom: "ao", fr: "bleu (le bleu)", exemple: { en: "あおと あか", rom: "ao to aka", fr: "le bleu et le rouge" } },
    { id: "ja.ie", en: "いえ", rom: "ie", fr: "maison", exemple: { en: "いえは ここです。", rom: "ie wa koko desu.", fr: "La maison est ici." } },
    { id: "ja.kao", en: "かお", rom: "kao", fr: "visage" },
    { id: "ja.asa", en: "あさ", rom: "asa", fr: "matin" },
    { id: "ja.isu", en: "いす", rom: "isu", fr: "chaise", note: "Le u de « su » est presque muet : « iss ».", exemple: { en: "いすは ここです。", rom: "isu wa koko desu.", fr: "La chaise est ici." } },
    { id: "ja.kasa", en: "かさ", rom: "kasa", fr: "parapluie" },
    { id: "ja.sushi", en: "すし", rom: "sushi", fr: "sushi", note: "す + し. Le u est presque muet : « s'shi »." },
    { id: "ja.aki", en: "あき", rom: "aki", fr: "automne" },
    { id: "ja.eki", en: "えき", rom: "eki", fr: "gare", exemple: { en: "えきは ここです。", rom: "eki wa koko desu.", fr: "La gare est ici." } },
    { id: "ja.ue", en: "うえ", rom: "ue", fr: "dessus / en haut" },
    { id: "ja.koko", en: "ここ", rom: "koko", fr: "ici" },
    { id: "ja.okashi", en: "おかし", rom: "okashi", fr: "sucreries / gâteaux" },
  ],
  romanisation: {
    "あ": "a", "い": "i", "う": "u", "え": "e", "お": "o",
    "か": "ka", "き": "ki", "く": "ku", "け": "ke", "こ": "ko",
    "さ": "sa", "し": "shi", "す": "su", "せ": "se", "そ": "so",
  },
  grammaire: `## Les hiragana : un signe = une syllabe
Chaque hiragana note **une syllabe** : une voyelle seule, ou une consonne + une voyelle. Il y en a 46, rangés en séries de 5. On commence par les voyelles et les séries **k** et **s**.

| | a | i | u | e | o |
|---|---|---|---|---|---|
| — | *あ* a | *い* i | *う* u | *え* e | *お* o |
| k | *か* ka | *き* ki | *く* ku | *け* ke | *こ* ko |
| s | *さ* sa | *し* **shi** | *す* su | *せ* se | *そ* so |

## Les voyelles
Elles se prononcent comme en espagnol, toujours pareil : **a**, **i**, **u** (lèvres non arrondies, entre « ou » et « eu »), **é**, **o**. **Jamais de nasale**.

## Deux exceptions de la série s
- **し** se lit « **shi** » (et non « si »).
- **す** se lit « su », mais le **u** est presque muet à la fin d'un mot : *いす* = « iss ».

## Astuces pour retenir
- **く** (ku) ressemble à un bec d'oiseau qui fait « kou-kou ».
- **し** (shi) est un hameçon : *she* fishes.
- **こ** (ko) : deux petits traits, comme deux « co-pains ».
- **い** (i) : deux traits verticaux, comme deux « i ».

## Votre première phrase
*えきは ここです。* — La gare est ici. (« eki wa koko desu »)

Le **は** est une particule qui se lit « **wa** » : elle indique de quoi on parle. On l'étudiera en détail plus tard.`,
  exercices: [
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce signe ?", question: "あ", options: ["a", "o", "i"], reponse: "a" },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce signe ?", question: "き", options: ["ki", "sa", "ku"], reponse: "ki" },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce signe ?", question: "し", options: ["shi", "su", "so"], reponse: "shi", explication: "し se lit « shi », pas « si »." },
    { type: "ecoute", sansRom: true, audio: "す", traduction: "la syllabe « su »", options: ["す", "さ", "そ"], reponse: "す" },
    { type: "paires", paires: [["いえ", "maison"], ["かさ", "parapluie"], ["えき", "gare"], ["すし", "sushi"]] },
    { type: "dictee", audio: "いえ", traduction: "maison", reponses: ["いえ"], explication: "En romaji : « ie »." },
    { type: "dictee", audio: "かお", traduction: "visage", reponses: ["かお"] },
    { type: "traduction", sens: "fr-en", question: "parapluie", reponses: ["かさ"] },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce mot ?", question: "おかし", options: ["okashi", "akashi", "okeshi"], reponse: "okashi" },
    { type: "ecoute", sansRom: true, audio: "あさ", traduction: "matin", options: ["あさ", "あき", "かさ"], reponse: "あさ" },
    { type: "traduction", sens: "fr-en", question: "chaise", reponses: ["いす"] },
    { type: "trous", question: "えきは ___です。 (ici)", indice: "ici", reponses: ["ここ"] },
    { type: "dictee", audio: "えきは ここです。", traduction: "La gare est ici.", reponses: ["えきは ここです。"] },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce signe ?", question: "け", options: ["ke", "ki", "ka"], reponse: "ke" },
    { type: "traduction", sens: "fr-en", question: "automne", reponses: ["あき"] },
    { type: "traduction", sens: "en-fr", question: "うえ", reponses: ["dessus / en haut / au-dessus"] },
  ],
});
