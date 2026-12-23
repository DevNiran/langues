Cours.lecon("japonais", {
  id: "a2-u12-l02",
  titre: "まいあさ : ma journée",
  objectifs: ["Raconter sa journée", "Enchaîner avec la forme て", "Dire à quelle fréquence"],
  vocabulaire: [
    { id: "ja.okiru", en: "おきる", rom: "okiru", fr: "se lever", exemple: { en: "まいあさ ろくじに おきます。", rom: "maiasa rokuji ni okimasu.", fr: "Je me lève tous les matins à six heures." } },
    { id: "ja.kao-o-arau", en: "かおを あらう", rom: "kao o arau", fr: "se laver le visage", exemple: { en: "かおを あらって、 はを みがきます。", rom: "kao o aratte, ha o migakimasu.", fr: "Je me lave le visage et je me brosse les dents." } },
    { id: "ja.dekakeru", en: "でかける", rom: "dekakeru", fr: "sortir (de chez soi)", exemple: { en: "はちじに うちを でかけます。", rom: "hachiji ni uchi o dekakemasu.", fr: "Je sors de chez moi à huit heures." } },
    { id: "ja.kaeru", en: "かえる", rom: "kaeru", fr: "rentrer (chez soi)", exemple: { en: "ちちは おそく かえります。", rom: "chichi wa osoku kaerimasu.", fr: "Mon père rentre tard." } },
    { id: "ja.ofuro-ni-hairu", en: "おふろに はいる", rom: "ofuro ni hairu", fr: "prendre un bain", exemple: { en: "よる おふろに はいります。", rom: "yoru ofuro ni hairimasu.", fr: "Je prends un bain le soir." } },
    { id: "ja.neru", en: "ねる", rom: "neru", fr: "se coucher / dormir", exemple: { en: "たいてい じゅういちじに ねます。", rom: "taitei jūichiji ni nemasu.", fr: "Je me couche en général à onze heures." } },
  ],
  grammaire: `## Pas de « se »
*おきる, ねる, でかける* : aucun pronom.

## Enchaîner : la forme て
*おき**て**、 かおを あらっ**て**、 あさごはんを たべます。* (okite, kao o aratte, asagohan o tabemasu) — Je me lève, je me lave le visage et je mange.

« Et après » : *〜て**から***. *たべ**てから** でかけます。* (tabete kara dekakemasu) — Je sors après avoir mangé.

## Chaque…
| Japonais | Français |
|---|---|
| *まいにち* mainichi | chaque jour |
| *まいあさ* maiasa | chaque matin |
| *まいばん* maiban | chaque soir |
| *まいしゅう* maishū | chaque semaine |

## Combien de fois ?
*いっしゅうかん**に** にかい* (isshūkan ni nikai) — deux fois **par** semaine

## À une heure : に
*ろくじ**に*** — mais pas après *きょう, あした, まいにち*.`,
  romanisation: {"に":"ni","から":"kara","いっしゅうかんに にかい":"isshūkan ni nikai","にしゅうかんに いっかい":"nishūkan ni ikkai","まいしゅう に":"maishū ni","ちちは おそく かえります。":"chichi wa osoku kaerimasu."},
  exercices: [
    { type: "trous", question: "まいあさ ろくじ___ おきます。", indice: "à", reponses: ["に"] },
    { type: "paires", paires: [["おきる", "se lever"], ["かおを あらう", "se laver le visage"], ["でかける", "sortir (de chez soi)"], ["かえる", "rentrer (chez soi)"], ["おふろに はいる", "prendre un bain"]] },
    { type: "trous", question: "たべて___ でかけます。", indice: "après avoir", reponses: ["から"] },
    { type: "ordre", question: "Je me lève tous les matins à six heures.", mots: ["まいあさ", "ろくじに", "おきます。"], reponses: ["まいあさ ろくじに おきます。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« deux fois par semaine »", options: ["いっしゅうかんに にかい", "にしゅうかんに いっかい", "まいしゅう に"], reponse: "いっしゅうかんに にかい" },
    { type: "dictee", audio: "かおを あらって、 はを みがきます。", traduction: "Je me lave le visage et je me brosse les dents.", reponses: ["かおを あらって、 はを みがきます。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ねる »", options: ["se coucher", "se lever", "rentrer"], reponse: "se coucher" },
    { type: "ecoute", audio: "はちじに うちを でかけます。", traduction: "Je sors de chez moi à huit heures.", options: ["はちじに うちを でかけます。", "ちちは おそく かえります。", "よる おふろに はいります。"], reponse: "はちじに うちを でかけます。" },
    { type: "traduction", sens: "fr-en", question: "Mon père rentre tard.", reponses: ["ちちは おそく かえります。 / 父は遅く帰ります。"] },
    { type: "ordre", question: "Je me couche en général à onze heures.", mots: ["たいてい", "じゅういちじに", "ねます。"], reponses: ["たいてい じゅういちじに ねます。"] },
    { type: "dictee", audio: "よる おふろに はいります。", traduction: "Je prends un bain le soir.", reponses: ["よる おふろに はいります。"] },
  ],
});
