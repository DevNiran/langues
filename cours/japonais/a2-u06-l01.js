Cours.lecon("japonais", {
  id: "a2-u06-l01",
  titre: "Ageru, kureru, morau",
  objectifs: ["Dire donner", "Dire recevoir", "Exprimer un service rendu"],
  vocabulaire: [
    { id: "ja.ageru", en: "あげる", rom: "ageru", fr: "donner (à un autre)", exemple: { en: "ともだちに プレゼントを あげた。", rom: "tomodachi ni purezento o ageta.", fr: "J'ai offert un cadeau à un ami." } },
    { id: "ja.kureru", en: "くれる", rom: "kureru", fr: "donner (à moi)", exemple: { en: "あねが ほんを くれた。", rom: "ane ga hon o kureta.", fr: "Ma grande sœur m'a donné un livre." } },
    { id: "ja.morau", en: "もらう", rom: "morau", fr: "recevoir", exemple: { en: "ちちに とけいを もらった。", rom: "chichi ni tokei o moratta.", fr: "J'ai reçu une montre de mon père." } },
    { id: "ja.te-kureru", en: "〜てくれる", rom: "te kureru", fr: "faire (pour moi)", exemple: { en: "かれが てつだって くれた。", rom: "kare ga tetsudatte kureta.", fr: "Il m'a aidé." } },
    { id: "ja.omiyage", en: "おみやげ", rom: "omiyage", fr: "souvenir (cadeau de voyage)", exemple: { en: "みんなに おみやげを かった。", rom: "minna ni omiyage o katta.", fr: "J'ai acheté des souvenirs pour tout le monde." } },
    { id: "ja.okaeshi", en: "おかえし", rom: "okaeshi", fr: "cadeau en retour", exemple: { en: "おかえしを しなければ なりません。", rom: "okaeshi o shinakereba narimasen.", fr: "Je dois faire un cadeau en retour." } },
  ],
  grammaire: `## Le sens du cadeau
| Verbe | Direction | Sujet |
|---|---|---|
| *あげる* | **moi → autre** | celui qui donne |
| *くれる* | **autre → moi** (ou mes proches) | celui qui donne |
| *もらう* | **autre → moi** | celui qui **reçoit** |

*たなかさん**が** くれた。* = *(わたしは) たなかさん**に** もらった。*

## Des services aussi : て + verbe
| | |
|---|---|
| *おしえて **あげる*** | expliquer à quelqu'un |
| *おしえて **くれる*** | on m'explique (merci !) |
| *おしえて **もらう*** | je me fais expliquer |

Dire seulement *てつだいました* cache la gratitude : *てつだって **くれました***.

## Demander un service
*てつだって **くれませんか**。* poli ; *てつだって **いただけませんか**。* (itadakemasen ka) très poli.`,
  romanisation: {"くれた":"kureta","あげた":"ageta","かった":"katta","あげる":"ageru","くれる":"kureru","もらう":"morau","に":"ni","から":"kara","くれました":"kuremashita","あねが ほんを くれた。":"ane ga hon o kureta","あねが ほんを くれました。":"ane ga hon o kuremashita"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "On m'a donné un livre :", options: ["くれた", "あげた", "かった"], reponse: "くれた" },
    { type: "paires", paires: [["あげる", "donner (à un autre)"], ["くれる", "donner (à moi)"], ["もらう", "recevoir"], ["〜てくれる", "faire (pour moi)"], ["おみやげ", "souvenir (cadeau de voyage)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "J'offre un cadeau à un ami :", options: ["あげる", "くれる", "もらう"], reponse: "あげる" },
    { type: "ordre", question: "J'ai offert un cadeau à un ami.", mots: ["ともだちに", "プレゼントを", "あげた。"], reponses: ["ともだちに プレゼントを あげた。"] },
    { type: "trous", question: "ちち___ とけいを もらった。", indice: "de la part de", reponses: ["に / から"] },
    { type: "dictee", audio: "あねが ほんを くれた。", traduction: "Ma grande sœur m'a donné un livre.", reponses: ["あねが ほんを くれた。"] },
    { type: "trous", question: "かれが てつだって ___。", indice: "(pour moi, passé)", reponses: ["くれた / くれました"] },
    { type: "ecoute", audio: "ちちに とけいを もらった。", traduction: "J'ai reçu une montre de mon père.", options: ["ちちに とけいを もらった。", "かれが てつだって くれた。", "みんなに おみやげを かった。"], reponse: "ちちに とけいを もらった。" },
    { type: "traduction", sens: "fr-en", question: "Ma grande sœur m'a donné un livre.", reponses: ["あねが ほんを くれた。 / あねが ほんを くれました。 / 姉が本をくれた / 姉が本をくれました"] },
    { type: "ordre", question: "Je dois faire un cadeau en retour.", mots: ["おかえしを", "しなければ", "なりません。"], reponses: ["おかえしを しなければ なりません。"] },
    { type: "dictee", audio: "みんなに おみやげを かった。", traduction: "J'ai acheté des souvenirs pour tout le monde.", reponses: ["みんなに おみやげを かった。"] },
  ],
});
