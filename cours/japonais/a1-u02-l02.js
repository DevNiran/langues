Cours.lecon("japonais", {
  id: "a1-u02-l02",
  titre: "Katakana 1",
  objectifs: ["Lire les katakana de ア à ト", "Reconnaître les mots étrangers", "Lire le trait d'allongement"],
  vocabulaire: [
    { id: "ja.aisu", en: "アイス", rom: "aisu", fr: "glace (à manger)", exemple: { en: "アイスを たべます。", rom: "aisu o tabemasu.", fr: "Je mange une glace." } },
    { id: "ja.keki", en: "ケーキ", rom: "kēki", fr: "gâteau", note: "Le trait ー allonge la voyelle.", exemple: { en: "ケーキが すきです。", rom: "kēki ga suki desu.", fr: "J'aime les gâteaux." } },
    { id: "ja.takushi", en: "タクシー", rom: "takushī", fr: "taxi", exemple: { en: "タクシーで いきます。", rom: "takushī de ikimasu.", fr: "J'y vais en taxi." } },
    { id: "ja.suki", en: "スキー", rom: "sukī", fr: "ski", exemple: { en: "ふゆは スキーを します。", rom: "fuyu wa sukī o shimasu.", fr: "L'hiver, je fais du ski." } },
    { id: "ja.koto", en: "コート", rom: "kōto", fr: "manteau", exemple: { en: "あかい コートを かいました。", rom: "akai kōto o kaimashita.", fr: "J'ai acheté un manteau rouge." } },
    { id: "ja.chizu", en: "チーズ", rom: "chīzu", fr: "fromage", exemple: { en: "フランスの チーズは おいしいです。", rom: "furansu no chīzu wa oishii desu.", fr: "Le fromage français est bon." } },
  ],
  grammaire: `## À quoi servent les katakana ?
Mêmes sons que les hiragana, dessin plus **anguleux**. Pour les mots étrangers, les noms étrangers et les bruits.

## Les 20 premiers
| | a | i | u | e | o |
|---|---|---|---|---|---|
| — | *ア* | *イ* | *ウ* | *エ* | *オ* |
| k | *カ* | *キ* | *ク* | *ケ* | *コ* |
| s | *サ* | *シ* shi | *ス* | *セ* | *ソ* |
| t | *タ* | *チ* chi | *ツ* tsu | *テ* | *ト* |

## Le trait ー
Il **allonge** la voyelle : *ケーキ* (kēki).

## Attention aux jumeaux
- *シ* (shi) : petits traits presque **couchés**
- *ツ* (tsu) : petits traits presque **debout**

Les accents ゛ marchent aussi : *カ → ガ* (ga), *ス → ズ* (zu).`,
  romanisation: {"ケーキ":"kēki"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« シ » se lit", options: ["shi", "tsu", "so"], reponse: "shi" },
    { type: "paires", paires: [["アイス", "glace (à manger)"], ["ケーキ", "gâteau"], ["タクシー", "taxi"], ["スキー", "ski"], ["コート", "manteau"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ツ » se lit", options: ["tsu", "shi", "chi"], reponse: "tsu" },
    { type: "ordre", question: "L'hiver, je fais du ski.", mots: ["ふゆは", "スキーを", "します。"], reponses: ["ふゆは スキーを します。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« タクシー »", options: ["taxi", "tasse", "ticket"], reponse: "taxi" },
    { type: "dictee", audio: "あかい コートを かいました。", traduction: "J'ai acheté un manteau rouge.", reponses: ["あかい コートを かいました。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le trait « ー »", options: ["allonge la voyelle", "marque une pause", "sépare deux mots"], reponse: "allonge la voyelle" },
    { type: "ecoute", audio: "フランスの チーズは おいしいです。", traduction: "Le fromage français est bon.", options: ["フランスの チーズは おいしいです。", "アイスを たべます。", "ケーキが すきです。"], reponse: "フランスの チーズは おいしいです。" },
    { type: "traduction", sens: "fr-en", question: "gâteau", reponses: ["ケーキ"] },
    { type: "ordre", question: "J'aime les gâteaux.", mots: ["ケーキが", "すきです。"], reponses: ["ケーキが すきです。"] },
    { type: "dictee", audio: "アイスを たべます。", traduction: "Je mange une glace.", reponses: ["アイスを たべます。"] },
  ],
});
