Cours.lecon("japonais", {
  id: "c2-u02-l02",
  titre: "La presse",
  objectifs: ["Décoder un titre de presse", "Connaître les mots de l'actualité", "Repérer la prudence du journaliste"],
  vocabulaire: [
    { id: "ja.midashi", en: "見出し", rom: "midashi", fr: "titre (de presse)", exemple: { en: "見出しだけ読んだ。", rom: "midashi dake yonda.", fr: "Je n'ai lu que les titres." } },
    { id: "ja.shusho", en: "首相", rom: "shushō", fr: "Premier ministre", exemple: { en: "首相が辞任を表明した。", rom: "shushō ga jinin o hyōmei shita.", fr: "Le Premier ministre a annoncé sa démission." } },
    { id: "ja.seifu", en: "政府", rom: "seifu", fr: "gouvernement", exemple: { en: "政府は新しい対策を発表した。", rom: "seifu wa atarashii taisaku o happyō shita.", fr: "Le gouvernement a annoncé de nouvelles mesures." } },
    { id: "ja.ni-yoru-to-c2-u02-l02", en: "〜によると", rom: "ni yoru to", fr: "selon", exemple: { en: "警察によると、けが人はいない。", rom: "keisatsu ni yoru to, keganin wa inai.", fr: "Selon la police, il n'y a pas de blessés." } },
    { id: "ja.neage", en: "値上げ", rom: "neage", fr: "hausse des prix", exemple: { en: "電気代の値上げが続く。", rom: "denkidai no neage ga tsuzuku.", fr: "La hausse du prix de l'électricité se poursuit." } },
    { id: "ja.to-mirareru", en: "〜とみられる", rom: "to mirareru", fr: "on pense que", exemple: { en: "原因はたばことみられる。", rom: "gen'in wa tabako to mirareru.", fr: "On pense que la cause est une cigarette." } },
  ],
  grammaire: `## Les titres
| Procédé | Exemple |
|---|---|
| particule finale, verbe supprimé | *首相、訪米**へ*** — va se rendre aux États-Unis |
| nom seul | *会談中止* — entretiens annulés |
| kanji abrégés des pays | *米* États-Unis, *仏* France, *英* Royaume-Uni, *中* Chine |

## Du titre à la phrase
*首相、辞任へ* → *首相**が**辞任**する見通しだ**。* (shushō ga jinin suru mitōshi da) — Le Premier ministre devrait démissionner.

## Le journaliste reste prudent
| Forme | Sens |
|---|---|
| *〜とみられる* | on pense que |
| *〜という* | dit-on |
| *〜見通しだ* mitōshi da | on prévoit que |
| *〜恐れがある* osore ga aru | on craint que |

## Les rubriques
*政治* (seiji) politique, *経済* (keizai) économie, *社会* (shakai) société, *国際* (kokusai) international, *社説* (shasetsu) éditorial`,
  romanisation: {"によると":"ni yoru to","によれば":"ni yoreba","見出しだけ読んだ。":"midashi dake yonda.","見出しだけ読みました。":"midashi dake yomimashita.","見出ししか読んでいない。":"midashi shika yonde inai."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 仏 » dans un titre de presse", options: ["France", "États-Unis", "Allemagne"], reponse: "France" },
    { type: "paires", paires: [["見出し", "titre (de presse)"], ["首相", "Premier ministre"], ["政府", "gouvernement"], ["〜によると", "selon"], ["値上げ", "hausse des prix"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 首相、訪米へ »", options: ["le Premier ministre va aller aux États-Unis", "le Premier ministre est rentré des États-Unis", "les États-Unis ont un Premier ministre"], reponse: "le Premier ministre va aller aux États-Unis" },
    { type: "ordre", question: "Je n'ai lu que les titres.", mots: ["見出し", "だけ", "読んだ。"], reponses: ["見出し だけ 読んだ。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 〜恐れがある »", options: ["on craint que", "on espère que", "on a prouvé que"], reponse: "on craint que" },
    { type: "dictee", audio: "首相が辞任を表明した。", traduction: "Le Premier ministre a annoncé sa démission.", reponses: ["首相が辞任を表明した。"] },
    { type: "trous", question: "警察___、けが人はいない。", indice: "selon", reponses: ["によると / によれば"] },
    { type: "ecoute", audio: "政府は新しい対策を発表した。", traduction: "Le gouvernement a annoncé de nouvelles mesures.", options: ["政府は新しい対策を発表した。", "警察によると、けが人はいない。", "電気代の値上げが続く。"], reponse: "政府は新しい対策を発表した。" },
    { type: "traduction", sens: "fr-en", question: "Je n'ai lu que les titres.", reponses: ["見出しだけ読んだ。 / 見出しだけ読みました。 / 見出ししか読んでいない。"] },
    { type: "ordre", question: "On pense que la cause est une cigarette.", mots: ["原因", "は", "たばこ", "と", "みられる。"], reponses: ["原因 は たばこ と みられる。"] },
    { type: "dictee", audio: "電気代の値上げが続く。", traduction: "La hausse du prix de l'électricité se poursuit.", reponses: ["電気代の値上げが続く。"] },
  ],
});
