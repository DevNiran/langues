Cours.lecon("mandarin", {
  id: "b2-u03-l01",
  titre: "L'oral réel",
  objectifs: ["Suivre un débit naturel", "Reconnaître le Nord et le Sud", "Employer les mots de remplissage"],
  vocabulaire: [
    { id: "zh.neige", en: "那个", rom: "nèige", fr: "euh… / le truc", note: "Prononcé souvent « nèige » : rien d'offensant !", exemple: { en: "那个，我想问一下。", rom: "nèige, wǒ xiǎng wèn yíxià.", fr: "Euh… je voudrais demander quelque chose." } },
    { id: "zh.zanmen", en: "咱们", rom: "zánmen", fr: "nous (toi et moi)", exemple: { en: "咱们走吧！", rom: "zánmen zǒu ba!", fr: "On y va, nous !" } },
    { id: "zh.mei-shir", en: "没事儿", rom: "méi shìr", fr: "c'est rien / pas grave", exemple: { en: "没事儿，别担心。", rom: "méi shìr, bié dānxīn.", fr: "Ce n'est rien, ne t'inquiète pas." } },
    { id: "zh.ting-de", en: "挺…的", rom: "tǐng de", fr: "plutôt / assez", exemple: { en: "这家店挺便宜的。", rom: "zhè jiā diàn tǐng piányi de.", fr: "Ce magasin est plutôt bon marché." } },
    { id: "zh.ganma", en: "干嘛", rom: "gànmá", fr: "quoi faire / pourquoi", exemple: { en: "你在干嘛呢？", rom: "nǐ zài gànmá ne?", fr: "Tu fais quoi ?" } },
    { id: "zh.suibian", en: "随便", rom: "suíbiàn", fr: "comme tu veux / n'importe", exemple: { en: "吃什么都行，随便。", rom: "chī shénme dōu xíng, suíbiàn.", fr: "N'importe quoi me va, comme tu veux." } },
  ],
  grammaire: `## Ce qui disparaît à l'oral
| Écrit | Oral rapide |
|---|---|
| *不知道* bù zhīdào | « bùrdào » |
| *这样* zhèyàng | « jiàng » |
| *什么* shénme | « shém » |
| *我们* wǒmen | « wǒm » |

## Nord : le 儿 final
*哪**儿**, 一点**儿**, 玩**儿**, 事**儿***. Au Sud, on dit *哪里, 一点, 玩, 事*.

## Sud et Taïwan
| Standard | Prononcé au Sud |
|---|---|
| zh, ch, sh | z, c, s : *是* « sì » |
| -ng | -n : *冷* « lěn » |
| n | l (parfois) |

## Un vocabulaire différent
| | Nord | Taïwan |
|---|---|---|
| taxi | *出租车* | *计程车* jìchéngchē |
| métro | *地铁* | *捷运* jiéyùn |
| pomme de terre | *土豆* tǔdòu | *马铃薯* mǎlíngshǔ |

## Gagner du temps
*那个…, 就是…* (jiùshì), *然后…* (ránhòu), *怎么说呢…* (zěnme shuō ne)`,
  romanisation: {"的":"de","没事儿，别担心。":"méi shìr, bié dānxīn","没事，别担心。":"méi shì, bié dānxīn","没关系，别担心。":"méi guānxi, bié dānxīn"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 那个… » en début de phrase", options: ["euh…", "là-bas", "non"], reponse: "euh…" },
    { type: "paires", paires: [["那个", "euh… / le truc"], ["咱们", "nous (toi et moi)"], ["没事儿", "c'est rien / pas grave"], ["挺…的", "plutôt / assez"], ["干嘛", "quoi faire / pourquoi"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "咱们", options: ["nous, toi compris", "nous sans toi", "vous"], reponse: "nous, toi compris" },
    { type: "ordre", question: "Euh… je voudrais demander quelque chose.", mots: ["那个，", "我", "想", "问一下。"], reponses: ["那个， 我 想 问一下。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Au Sud, « 是 » sonne comme", options: ["sì", "chì", "rì"], reponse: "sì" },
    { type: "dictee", audio: "没事儿，别担心。", traduction: "Ce n'est rien, ne t'inquiète pas.", reponses: ["没事儿，别担心。"] },
    { type: "trous", question: "这家店挺便宜___。", indice: "(fin de 挺…)", reponses: ["的"] },
    { type: "ecoute", audio: "这家店挺便宜的。", traduction: "Ce magasin est plutôt bon marché.", options: ["这家店挺便宜的。", "你在干嘛呢？", "吃什么都行，随便。"], reponse: "这家店挺便宜的。" },
    { type: "traduction", sens: "fr-en", question: "Ce n'est rien, ne t'inquiète pas.", reponses: ["没事儿，别担心。 / 没事，别担心。 / 没关系，别担心。"] },
    { type: "ordre", question: "N'importe quoi me va, comme tu veux.", mots: ["吃什么", "都行，", "随便。"], reponses: ["吃什么 都行， 随便。"] },
    { type: "dictee", audio: "你在干嘛呢？", traduction: "Tu fais quoi ?", reponses: ["你在干嘛呢？"] },
  ],
});
