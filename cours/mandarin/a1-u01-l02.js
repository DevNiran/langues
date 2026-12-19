Cours.lecon("mandarin", {
  id: "a1-u01-l02",
  titre: "Les 4 tons",
  objectifs: ["Reconnaître les 4 tons et le ton neutre", "Lire les accents du pinyin", "Appliquer les deux changements de ton les plus fréquents"],
  vocabulaire: [
    { id: "zh.ma1", en: "妈", rom: "mā", fr: "maman (1ᵉʳ ton)", note: "Ton haut et plat, comme une note tenue." },
    { id: "zh.ma3", en: "马", rom: "mǎ", fr: "cheval (3ᵉ ton)", note: "Ton bas : la voix descend et reste en bas." },
    { id: "zh.ma4", en: "骂", rom: "mà", fr: "gronder (4ᵉ ton)", note: "Ton qui tombe, sec, comme un ordre : « Non ! »." },
    { id: "zh.mama", en: "妈妈", rom: "māma", fr: "maman", note: "La 2ᵉ syllabe est au ton neutre : courte et légère." },
    { id: "zh.baba", en: "爸爸", rom: "bàba", fr: "papa" },
    { id: "zh.bu", en: "不", rom: "bù", fr: "non / ne… pas", note: "Devient « bú » devant un 4ᵉ ton : 不是 (bú shì)." },
    { id: "zh.shi", en: "是", rom: "shì", fr: "être / oui, c'est ça", exemple: { en: "我是学生。", rom: "wǒ shì xuésheng.", fr: "Je suis étudiant(e)." } },
    { id: "zh.bushi", en: "不是", rom: "bú shì", fr: "ne pas être / non", exemple: { en: "我不是老师。", rom: "wǒ bú shì lǎoshī.", fr: "Je ne suis pas professeur." } },
    { id: "zh.hao", en: "好", rom: "hǎo", fr: "bien / bon / d'accord" },
    { id: "zh.mai3", en: "买", rom: "mǎi", fr: "acheter", note: "Ne pas confondre avec 卖 (mài, vendre) : seul le ton change !" },
    { id: "zh.mai4", en: "卖", rom: "mài", fr: "vendre" },
    { id: "zh.ta", en: "他 / 她", rom: "tā", fr: "il / elle", note: "Même prononciation : seul l'écrit distingue « il » (他) et « elle » (她)." },
  ],
  romanisation: {
    "麻": "má", "吗": "ma", "我是老师。": "wǒ shì lǎoshī.", "他是爸爸。": "tā shì bàba.",
    "我": "wǒ", "不": "bù", "是": "shì", "学生。": "xuésheng.", "我 不 是 学生。": "wǒ bú shì xuésheng.", "我不是学生。": "wǒ bú shì xuésheng.",
    "妈妈好吗？": "māma hǎo ma?", "我很好。": "wǒ hěn hǎo.",
  },
  grammaire: `## Les 4 tons
Chaque syllabe a une **mélodie** qui fait partie du mot. Changer le ton, c'est changer de mot.

| Ton | Signe | Mélodie | Exemple |
|---|---|---|---|
| 1ᵉʳ | ā | haut et plat, tenu | *妈* mā (maman) |
| 2ᵉ | á | monte, comme « Hein ? » | *麻* má (chanvre) |
| 3ᵉ | ǎ | bas, la voix descend et reste en bas | *马* mǎ (cheval) |
| 4ᵉ | à | tombe, sec, comme « Non ! » | *骂* mà (gronder) |
| neutre | a | court, léger, sans accent | *吗* ma (question) |

Astuce : l'accent dessine la mélodie. **ā** reste en haut, **á** monte, **ǎ** creuse, **à** descend.

## Deux changements de ton à connaître
1. **Deux 3ᵉ tons de suite** : le premier devient 2ᵉ ton. *你好* s'écrit « nǐ hǎo » mais se dit « **ní** hǎo ».
2. **不 (bù) devant un 4ᵉ ton** devient « **bú** » : *不是* (bú shì), *不要* (bú yào).

## Être : 是
*我是老师。* — Je suis professeur.
*我不是学生。* — Je ne suis pas étudiant.

Attention : **是** relie deux noms. Devant un adjectif, on ne le met pas : *我很好* (je vais bien), jamais *我是好*.

## Comment travailler les tons
- Exagérez au début : montez et descendez franchement.
- Répétez chaque mot à voix haute après l'enregistrement.
- En répondant, vous pouvez omettre les accents ; mais à l'oral, le ton compte autant que les lettres.`,
  exercices: [
    { type: "ecoute", audio: "妈", traduction: "maman", options: ["mā", "má", "mǎ", "mà"], reponse: "mā", explication: "Haut et plat : 1ᵉʳ ton." },
    { type: "ecoute", audio: "马", traduction: "cheval", options: ["mā", "má", "mǎ", "mà"], reponse: "mǎ", explication: "Bas : 3ᵉ ton." },
    { type: "ecoute", audio: "骂", traduction: "gronder", options: ["mā", "má", "mǎ", "mà"], reponse: "mà", explication: "Qui tombe : 4ᵉ ton." },
    { type: "ecoute", audio: "麻", traduction: "chanvre", options: ["mā", "má", "mǎ", "mà"], reponse: "má", explication: "Qui monte : 2ᵉ ton." },
    { type: "qcm", sansRom: true, consigne: "Quel ton porte « 不 » dans « 不是 » ?", question: "不是", options: ["bú (2ᵉ ton)", "bù (4ᵉ ton)", "bǔ (3ᵉ ton)"], reponse: "bú (2ᵉ ton)", explication: "Devant un 4ᵉ ton (shì), 不 passe au 2ᵉ ton." },
    { type: "paires", paires: [["妈妈", "maman"], ["爸爸", "papa"], ["买", "acheter"], ["卖", "vendre"]] },
    { type: "ecoute", audio: "买", traduction: "acheter", options: ["买", "卖"], reponse: "买", explication: "mǎi (bas) = acheter ; mài (qui tombe) = vendre." },
    { type: "dictee", audio: "妈妈", traduction: "maman", reponses: ["妈妈"], explication: "En pinyin : « māma » (ou « mama »)." },
    { type: "traduction", sens: "fr-en", question: "Je suis professeur.", reponses: ["我是老师。"] },
    { type: "ordre", question: "Je ne suis pas étudiant.", mots: ["我", "不", "是", "学生。"], reponses: ["我 不 是 学生。"] },
    { type: "traduction", sens: "fr-en", question: "Je vais bien.", reponses: ["我很好。"], explication: "Pas de 是 devant un adjectif : jamais « 我是好 »." },
    { type: "dictee", audio: "他是爸爸。", traduction: "C'est le papa.", reponses: ["他是爸爸。"] },
    { type: "traduction", sens: "fr-en", question: "papa", reponses: ["爸爸"] },
    { type: "trous", question: "我___是老师。 (ne… pas)", indice: "négation", reponses: ["不"] },
    { type: "traduction", sens: "en-fr", question: "妈妈好吗？", reponses: ["Comment va maman ? / Maman va bien ? / Est-ce que maman va bien ?"] },
  ],
});
