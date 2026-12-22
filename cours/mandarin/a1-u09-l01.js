Cours.lecon("mandarin", {
  id: "a1-u09-l01",
  titre: "Au restaurant",
  objectifs: ["Commander", "Parler du goût", "Demander l'addition"],
  vocabulaire: [
    { id: "zh.caidan", en: "菜单", rom: "càidān", fr: "menu", exemple: { en: "请给我看看菜单。", rom: "qǐng gěi wǒ kànkan càidān.", fr: "Montrez-moi le menu, s'il vous plaît." } },
    { id: "zh.fuwuyuan", en: "服务员", rom: "fúwùyuán", fr: "serveur / serveuse", exemple: { en: "服务员，点菜！", rom: "fúwùyuán, diǎn cài!", fr: "S'il vous plaît, on voudrait commander !" } },
    { id: "zh.haochi", en: "好吃", rom: "hǎochī", fr: "bon (à manger)", note: "Pour une boisson : 好喝 (hǎohē).", exemple: { en: "这个菜非常好吃。", rom: "zhège cài fēicháng hǎochī.", fr: "Ce plat est vraiment délicieux." } },
    { id: "zh.la", en: "辣", rom: "là", fr: "épicé", exemple: { en: "我不能吃辣。", rom: "wǒ bù néng chī là.", fr: "Je ne peux pas manger épicé." } },
    { id: "zh.mifan", en: "米饭", rom: "mǐfàn", fr: "riz cuit", exemple: { en: "再来一碗米饭。", rom: "zài lái yì wǎn mǐfàn.", fr: "Encore un bol de riz." } },
    { id: "zh.maidan", en: "买单", rom: "mǎidān", fr: "régler l'addition", exemple: { en: "你好，我们买单。", rom: "nǐ hǎo, wǒmen mǎidān.", fr: "Bonjour, l'addition, s'il vous plaît." } },
  ],
  grammaire: `## Une commande de bout en bout
| Moment | Phrase |
|---|---|
| arriver | *两位。* (liǎng wèi) — Nous sommes deux. |
| montrer | *我要这个。* (wǒ yào zhège) |
| quantité | *来两瓶啤酒。* (lái liǎng píng píjiǔ) — Deux bières. |
| sans piment | *不要辣。* (bú yào là) |
| emporter | *打包。* (dǎbāo) |
| payer | *买单！* ou *结账！* (jiézhàng) |

*来* (venir) sert à commander : « fais venir… ».

## Les goûts
*酸* suān acide, *甜* tián sucré, *苦* kǔ amer, *辣* là piquant, *咸* xián salé

## Végétarien, allergique
- *我吃素。* (wǒ chī sù) — Je suis végétarien.
- *我对花生过敏。* (wǒ duì huāshēng guòmǐn) — Je suis allergique aux arachides.

## À table
On partage les plats au centre. Ne plantez **jamais** les baguettes debout dans le riz : c'est un geste de deuil. Pas de pourboire.`,
  romanisation: {"辣":"là","买单！":"mǎidān","点菜！":"diǎn cài","干杯！":"gānbēi","好喝":"hǎohē","好吃":"hǎochī","好看":"hǎokàn","很好吃。":"hěn hǎochī","非常好吃。":"fēicháng hǎochī","好吃。":"hǎochī","真好吃。":"zhēn hǎochī","我要这个。":"wǒ yào zhège","我想要这个。":"wǒ xiǎng yào zhège"},
  exercices: [
    { type: "trous", question: "我不能吃___。", indice: "épicé", reponses: ["辣"] },
    { type: "paires", paires: [["菜单", "menu"], ["服务员", "serveur / serveuse"], ["好吃", "bon (à manger)"], ["辣", "épicé"], ["米饭", "riz cuit"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "L'addition !", options: ["买单！", "点菜！", "干杯！"], reponse: "买单！" },
    { type: "ordre", question: "Montrez-moi le menu, s'il vous plaît.", mots: ["请", "给我", "看看", "菜单。"], reponses: ["请 给我 看看 菜单。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour une boisson, « c'est bon »", options: ["好喝", "好吃", "好看"], reponse: "好喝" },
    { type: "dictee", audio: "这个菜非常好吃。", traduction: "Ce plat est vraiment délicieux.", reponses: ["这个菜非常好吃。"] },
    { type: "traduction", sens: "fr-en", question: "C'est délicieux.", reponses: ["很好吃。 / 非常好吃。 / 好吃。 / 真好吃。"] },
    { type: "ecoute", audio: "我不能吃辣。", traduction: "Je ne peux pas manger épicé.", options: ["我不能吃辣。", "再来一碗米饭。", "你好，我们买单。"], reponse: "我不能吃辣。" },
    { type: "traduction", sens: "fr-en", question: "Je veux ceci.", reponses: ["我要这个。 / 我想要这个。"] },
    { type: "ordre", question: "Bonjour, l'addition, s'il vous plaît.", mots: ["你好，", "我们", "买单。"], reponses: ["你好， 我们 买单。"] },
    { type: "dictee", audio: "再来一碗米饭。", traduction: "Encore un bol de riz.", reponses: ["再来一碗米饭。"] },
  ],
});
