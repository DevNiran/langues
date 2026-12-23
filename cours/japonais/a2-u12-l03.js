Cours.lecon("japonais", {
  id: "a2-u12-l03",
  titre: "もしもし : au téléphone",
  objectifs: ["Commencer un appel", "Demander quelqu'un", "Laisser un message"],
  vocabulaire: [
    { id: "ja.moshimoshi", en: "もしもし", rom: "moshimoshi", fr: "allô", exemple: { en: "もしもし、 たなかさんですか。", rom: "moshimoshi, tanaka san desu ka.", fr: "Allô, c'est monsieur Tanaka ?" } },
    { id: "ja.denwa-o-kakeru", en: "でんわを かける", rom: "denwa o kakeru", fr: "téléphoner", exemple: { en: "あとで でんわを かけます。", rom: "ato de denwa o kakemasu.", fr: "Je téléphonerai plus tard." } },
    { id: "ja.deru", en: "でる", rom: "deru", fr: "décrocher (et sortir)", exemple: { en: "だれも でんわに でません。", rom: "dare mo denwa ni demasen.", fr: "Personne ne décroche." } },
    { id: "ja.denwa-bango", en: "でんわばんごう", rom: "denwa bangō", fr: "numéro de téléphone", exemple: { en: "でんわばんごうを おしえて ください。", rom: "denwa bangō o oshiete kudasai.", fr: "Donnez-moi votre numéro, s'il vous plaît." } },
    { id: "ja.rusu", en: "るす", rom: "rusu", fr: "absence (de chez soi)", exemple: { en: "ちちは いま るすです。", rom: "chichi wa ima rusu desu.", fr: "Mon père est absent en ce moment." } },
    { id: "ja.tsutaeru-a2-u12-l03", en: "つたえる", rom: "tsutaeru", fr: "transmettre", exemple: { en: "よろしく つたえて ください。", rom: "yoroshiku tsutaete kudasai.", fr: "Transmettez-lui mes salutations." } },
  ],
  grammaire: `## Un appel, étape par étape
| Étape | Phrase |
|---|---|
| répondre | *はい、 マリです。* |
| demander quelqu'un | *たなかさん、 いらっしゃいますか。* irasshaimasu ka |
| faire patienter | *しょうしょう おまち ください。* shōshō omachi kudasai |
| rappeler | *また かけます。* mata kakemasu |
| finir | *しつれいします。* shitsurei shimasu |

*もしもし* sert entre proches, ou si l'on n'entend plus rien. Au travail, on répond ***はい*** et le nom de la société.

## Le numéro
Chiffre par chiffre, et *の* (no) à la place du tiret. 0 = *ゼロ* (zero), 4 = *よん*, 7 = *なな*.

## Problèmes
- *はなしちゅうです。* (hanashichū desu) — C'est occupé.
- *まちがえました。* (machigaemashita) — Je me suis trompé.
- *よく きこえません。* (yoku kikoemasen) — J'entends mal.

## Par écrit
Un message : *メッセージ* (messēji) ; un e-mail : *メール* (mēru). Tout le monde emploie LINE : *ラインして！* (rain shite)`,
  romanisation: {"はい、 マリです。":"hai, mari desu.","もしもし？":"moshimoshi?","おやすみなさい。":"oyasuminasai.","でません":"demasen","しつれいします。":"shitsurei shimasu.","いただきます。":"itadakimasu.","いらっしゃいますか。":"irasshaimasu ka.","あとで でんわを かけます。":"ato de denwa o kakemasu.","あとで でんわします。":"ato de denwa shimasu."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Au bureau, on répond", options: ["はい、 マリです。", "もしもし？", "おやすみなさい。"], reponse: "はい、 マリです。" },
    { type: "paires", paires: [["もしもし", "allô"], ["でんわを かける", "téléphoner"], ["でる", "décrocher (et sortir)"], ["でんわばんごう", "numéro de téléphone"], ["るす", "absence (de chez soi)"]] },
    { type: "trous", question: "だれも でんわに ___。", indice: "décroche (négatif)", reponses: ["でません / 出ません"] },
    { type: "ordre", question: "Je téléphonerai plus tard.", mots: ["あとで", "でんわを", "かけます。"], reponses: ["あとで でんわを かけます。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« はなしちゅうです »", options: ["C'est occupé.", "J'écoute.", "Je me suis trompé."], reponse: "C'est occupé." },
    { type: "dictee", audio: "だれも でんわに でません。", traduction: "Personne ne décroche.", reponses: ["だれも でんわに でません。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour finir l'appel, poliment :", options: ["しつれいします。", "いただきます。", "いらっしゃいますか。"], reponse: "しつれいします。" },
    { type: "ecoute", audio: "でんわばんごうを おしえて ください。", traduction: "Donnez-moi votre numéro, s'il vous plaît.", options: ["でんわばんごうを おしえて ください。", "ちちは いま るすです。", "よろしく つたえて ください。"], reponse: "でんわばんごうを おしえて ください。" },
    { type: "traduction", sens: "fr-en", question: "Je téléphonerai plus tard.", reponses: ["あとで でんわを かけます。 / あとで でんわします。 / 後で電話します。"] },
    { type: "ordre", question: "Transmettez-lui mes salutations.", mots: ["よろしく", "つたえて", "ください。"], reponses: ["よろしく つたえて ください。"] },
    { type: "dictee", audio: "ちちは いま るすです。", traduction: "Mon père est absent en ce moment.", reponses: ["ちちは いま るすです。"] },
  ],
});
