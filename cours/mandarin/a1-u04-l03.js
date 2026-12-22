Cours.lecon("mandarin", {
  id: "a1-u04-l03",
  titre: "Les classificateurs",
  objectifs: ["Employer un classificateur", "Choisir le bon", "Dire ce, cette"],
  vocabulaire: [
    { id: "zh.ge", en: "个", rom: "gè", fr: "(classificateur général)", exemple: { en: "我要一个苹果。", rom: "wǒ yào yí ge píngguǒ.", fr: "Je voudrais une pomme." } },
    { id: "zh.ben", en: "本", rom: "běn", fr: "(classificateur des livres)", exemple: { en: "这本书很有意思。", rom: "zhè běn shū hěn yǒu yìsi.", fr: "Ce livre est intéressant." } },
    { id: "zh.bei", en: "杯", rom: "bēi", fr: "verre / tasse de", exemple: { en: "请给我一杯茶。", rom: "qǐng gěi wǒ yì bēi chá.", fr: "Donnez-moi une tasse de thé, s'il vous plaît." } },
    { id: "zh.zhi", en: "只", rom: "zhī", fr: "(classificateur des animaux)", exemple: { en: "我有两只猫。", rom: "wǒ yǒu liǎng zhī māo.", fr: "J'ai deux chats." } },
    { id: "zh.zhang", en: "张", rom: "zhāng", fr: "(classificateur des objets plats)", exemple: { en: "我买两张票。", rom: "wǒ mǎi liǎng zhāng piào.", fr: "J'achète deux billets." } },
    { id: "zh.zhe", en: "这 / 那", rom: "zhè / nà", fr: "ce…-ci / ce…-là", exemple: { en: "那个人是谁？", rom: "nàge rén shì shéi?", fr: "Qui est cette personne ?" } },
  ],
  grammaire: `## Nombre + classificateur + nom
On ne dit pas « trois livre » mais « trois **[volume]** livre » : *三**本**书*.

Même règle avec *这, 那, 哪, 几* : *这**本**书* (ce livre).

## Les plus utiles
| | Pour | Exemple |
|---|---|---|
| *个* gè | tout, par défaut | *一个人* |
| *本* běn | livres | *一本书* |
| *杯* bēi | verres, tasses | *一杯水* |
| *只* zhī | animaux | *一只猫* |
| *张* zhāng | plat : table, billet | *一张票* |
| *条* tiáo | long et souple : route, poisson | *一条河* |
| *件* jiàn | vêtements du haut, affaires | *一件衣服* |
| *辆* liàng | véhicules | *一辆车* |
| *位* wèi | personnes, poli | *一位老师* |

En cas de doute : *个*. On vous comprendra.

## Le ton de 一
*一* se dit **yì** devant les tons 1, 2, 3 (*yì bēi*) et **yí** devant un 4e ton (*yí ge*).`,
  romanisation: {"本":"běn","只":"zhī","杯":"bēi","两张票":"liǎng zhāng piào","二票":"èr piào","两本票":"liǎng běn piào","我要一个苹果。":"wǒ yào yí ge píngguǒ","我想要一个苹果。":"wǒ xiǎng yào yí ge píngguǒ"},
  exercices: [
    { type: "trous", question: "三___书", indice: "(livres)", reponses: ["本"] },
    { type: "paires", paires: [["个", "(classificateur général)"], ["本", "(classificateur des livres)"], ["杯", "verre / tasse de"], ["只", "(classificateur des animaux)"], ["张", "(classificateur des objets plats)"]] },
    { type: "trous", question: "两___猫", indice: "(animaux)", reponses: ["只"] },
    { type: "ordre", question: "Je voudrais une pomme.", mots: ["我要", "一个", "苹果。"], reponses: ["我要 一个 苹果。"] },
    { type: "trous", question: "一___茶", indice: "tasse de", reponses: ["杯"] },
    { type: "dictee", audio: "这本书很有意思。", traduction: "Ce livre est intéressant.", reponses: ["这本书很有意思。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« deux billets »", options: ["两张票", "二票", "两本票"], reponse: "两张票" },
    { type: "ecoute", audio: "请给我一杯茶。", traduction: "Donnez-moi une tasse de thé, s'il vous plaît.", options: ["请给我一杯茶。", "我有两只猫。", "我买两张票。"], reponse: "请给我一杯茶。" },
    { type: "traduction", sens: "fr-en", question: "Je voudrais une pomme.", reponses: ["我要一个苹果。 / 我想要一个苹果。"] },
    { type: "ordre", question: "J'achète deux billets.", mots: ["我", "买", "两张", "票。"], reponses: ["我 买 两张 票。"] },
    { type: "dictee", audio: "我有两只猫。", traduction: "J'ai deux chats.", reponses: ["我有两只猫。"] },
  ],
});
