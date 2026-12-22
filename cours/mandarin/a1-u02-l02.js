Cours.lecon("mandarin", {
  id: "a1-u02-l02",
  titre: "Les clés : comment se construit un caractère",
  objectifs: ["Repérer la clé d'un caractère", "Deviner le sens", "Deviner le son"],
  vocabulaire: [
    { id: "zh.mama", en: "妈妈", rom: "māma", fr: "maman", note: "女 (femme) + 马 (mǎ, pour le son).", exemple: { en: "妈妈在做饭。", rom: "māma zài zuò fàn.", fr: "Maman fait la cuisine." } },
    { id: "zh.shui", en: "水", rom: "shuǐ", fr: "eau", note: "En clé : 氵.", exemple: { en: "我想喝水。", rom: "wǒ xiǎng hē shuǐ.", fr: "Je voudrais boire de l'eau." } },
    { id: "zh.he-a1-u02-l02", en: "河", rom: "hé", fr: "rivière", note: "Clé de l'eau 氵.", exemple: { en: "这条河很长。", rom: "zhè tiáo hé hěn cháng.", fr: "Cette rivière est longue." } },
    { id: "zh.mu", en: "木", rom: "mù", fr: "bois / arbre", note: "林 : un bois ; 森 : une forêt.", exemple: { en: "这是木头的桌子。", rom: "zhè shì mùtou de zhuōzi.", fr: "C'est une table en bois." } },
    { id: "zh.shuo", en: "说", rom: "shuō", fr: "parler / dire", note: "Clé de la parole 讠.", exemple: { en: "你说什么？", rom: "nǐ shuō shénme?", fr: "Qu'est-ce que tu dis ?" } },
    { id: "zh.hao-a1-u02-l02", en: "好", rom: "hǎo", fr: "bon / bien", note: "Une femme 女 et un enfant 子.", exemple: { en: "今天天气很好。", rom: "jīntiān tiānqì hěn hǎo.", fr: "Il fait beau aujourd'hui." } },
  ],
  grammaire: `## La plupart des caractères ont deux parties
| Partie | Donne |
|---|---|
| la **clé** | une idée du **sens** |
| la **phonétique** | une idée du **son** |

*妈* mā = *女* (femme) + *马* mǎ (cheval, seulement pour le son)

## Les clés à connaître
| Clé | Idée | Exemples |
|---|---|---|
| *氵* | eau | *河* rivière, *海* mer |
| *讠* | parole | *说* dire, *话* mots |
| *亻* | personne | *你* tu, *他* il |
| *女* | femme | *她* elle, *姐* grande sœur |
| *木* | bois | *林* bois, *桌* table |
| *口* | bouche | *吃* manger, *喝* boire |
| *饣* | nourriture | *饭* riz, repas |
| *忄 / 心* | cœur | *快* vite, *想* penser |

## La même phonétique
*马* mǎ → *妈* mā maman, *吗* ma (question), *骂* mà insulter`,
  romanisation: {"饭":"fàn","河":"hé","说":"shuō","我想喝水。":"wǒ xiǎng hē shuǐ"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "La clé « 氵 »", options: ["eau", "parole", "femme"], reponse: "eau" },
    { type: "paires", paires: [["妈妈", "maman"], ["水", "eau"], ["河", "rivière"], ["木", "bois / arbre"], ["说", "parler / dire"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Dans 妈, la partie 马 donne", options: ["le son", "le sens", "rien"], reponse: "le son" },
    { type: "ordre", question: "Maman fait la cuisine.", mots: ["妈妈", "在", "做饭。"], reponses: ["妈妈 在 做饭。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quel caractère parle de nourriture ?", options: ["饭", "河", "说"], reponse: "饭" },
    { type: "dictee", audio: "我想喝水。", traduction: "Je voudrais boire de l'eau.", reponses: ["我想喝水。"] },
    { type: "trous", question: "你___什么？", indice: "dis", reponses: ["说"] },
    { type: "ecoute", audio: "这是木头的桌子。", traduction: "C'est une table en bois.", options: ["这是木头的桌子。", "今天天气很好。", "这条河很长。"], reponse: "这是木头的桌子。" },
    { type: "traduction", sens: "fr-en", question: "Je voudrais boire de l'eau.", reponses: ["我想喝水。"] },
    { type: "ordre", question: "Cette rivière est longue.", mots: ["这条河", "很长。"], reponses: ["这条河 很长。"] },
    { type: "dictee", audio: "今天天气很好。", traduction: "Il fait beau aujourd'hui.", reponses: ["今天天气很好。"] },
  ],
});
