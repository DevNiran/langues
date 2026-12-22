Cours.lecon("japonais", {
  id: "a2-u10-l02",
  titre: "Chez le médecin",
  objectifs: ["Dire où l'on a mal", "Expliquer ses symptômes", "Comprendre une ordonnance"],
  vocabulaire: [
    { id: "ja.itai", en: "いたい", rom: "itai", fr: "douloureux / avoir mal", exemple: { en: "おなかが いたいです。", rom: "onaka ga itai desu.", fr: "J'ai mal au ventre." } },
    { id: "ja.netsu", en: "ねつ", rom: "netsu", fr: "fièvre", exemple: { en: "ねつが さんじゅうはちど あります。", rom: "netsu ga sanjūhachido arimasu.", fr: "J'ai 38 de fièvre." } },
    { id: "ja.kusuri", en: "くすり", rom: "kusuri", fr: "médicament", note: "On « boit » (のむ) un médicament.", exemple: { en: "くすりを のんで ください。", rom: "kusuri o nonde kudasai.", fr: "Prenez ce médicament." } },
    { id: "ja.byoin", en: "びょういん", rom: "byōin", fr: "hôpital", exemple: { en: "びょういんに いった ほうが いいです。", rom: "byōin ni itta hō ga ii desu.", fr: "Vous feriez mieux d'aller à l'hôpital." } },
    { id: "ja.kaze", en: "かぜ", rom: "kaze", fr: "rhume", exemple: { en: "かぜを ひきました。", rom: "kaze o hikimashita.", fr: "J'ai attrapé un rhume." } },
    { id: "ja.odaiji-ni", en: "おだいじに", rom: "odaiji ni", fr: "bon rétablissement", exemple: { en: "では、 おだいじに。", rom: "dewa, odaiji ni.", fr: "Allez, bon rétablissement." } },
  ],
  grammaire: `## J'ai mal à… : partie が いたい
| Corps | |
|---|---|
| *あたま* atama | tête |
| *のど* nodo | gorge |
| *おなか* onaka | ventre |
| *は* ha | dent |
| *せなか* senaka | dos |
| *あし* ashi | jambe, pied |

*のど**が** いたいです。*

## Symptômes
- *せきが でます。* (seki ga demasu) — Je tousse.
- *きもちが わるいです。* (kimochi ga warui desu) — J'ai la nausée.
- *アレルギーが あります。*

## Conseiller : た ほうが いい
| | |
|---|---|
| *ね**た ほうが いい**です。* | Vous devriez dormir. |
| *のま**ない ほうが いい**です。* | Vous ne devriez pas boire. |

## Urgence
**119** : pompiers et ambulance. *きゅうきゅうしゃを よんで ください！* (kyūkyūsha o yonde kudasai) — Appelez une ambulance !`,
  romanisation: {"が":"ga","ひきました":"hikimashita","ひいた":"hiita","くすりを のむ":"kusuri o nomu","くすりを たべる":"kusuri o taberu","くすりを する":"kusuri o suru","おなかが いたいです。":"onaka ga itai desu","おなかが いたい。":"onaka ga itai"},
  exercices: [
    { type: "trous", question: "あたま___ いたいです。", indice: "(particule)", reponses: ["が"] },
    { type: "paires", paires: [["いたい", "douloureux / avoir mal"], ["ねつ", "fièvre"], ["くすり", "médicament"], ["びょういん", "hôpital"], ["かぜ", "rhume"]] },
    { type: "trous", question: "かぜを ___。", indice: "ai attrapé", reponses: ["ひきました / ひいた"] },
    { type: "ordre", question: "J'ai 38 de fièvre.", mots: ["ねつが", "さんじゅうはちど", "あります。"], reponses: ["ねつが さんじゅうはちど あります。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« prendre un médicament »", options: ["くすりを のむ", "くすりを たべる", "くすりを する"], reponse: "くすりを のむ" },
    { type: "dictee", audio: "くすりを のんで ください。", traduction: "Prenez ce médicament.", reponses: ["くすりを のんで ください。"] },
    { type: "traduction", sens: "fr-en", question: "J'ai mal au ventre.", reponses: ["おなかが いたいです。 / お腹が痛いです / おなかが いたい。"] },
    { type: "ecoute", audio: "びょういんに いった ほうが いいです。", traduction: "Vous feriez mieux d'aller à l'hôpital.", options: ["びょういんに いった ほうが いいです。", "おなかが いたいです。", "かぜを ひきました。"], reponse: "びょういんに いった ほうが いいです。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ねた ほうが いいです »", options: ["Vous devriez dormir.", "Vous avez bien dormi.", "Vous dormez trop."], reponse: "Vous devriez dormir." },
    { type: "ordre", question: "J'ai attrapé un rhume.", mots: ["かぜを", "ひきました。"], reponses: ["かぜを ひきました。"] },
    { type: "dictee", audio: "おなかが いたいです。", traduction: "J'ai mal au ventre.", reponses: ["おなかが いたいです。"] },
  ],
});
