Cours.lecon("mandarin", {
  id: "a2-u02-l02",
  titre: "Compléments de direction",
  objectifs: ["Exprimer une direction", "Choisir 来 ou 去", "Placer le lieu"],
  vocabulaire: [
    { id: "zh.jinlai", en: "进来", rom: "jìnlái", fr: "entrer (vers moi)", exemple: { en: "请进来，坐吧。", rom: "qǐng jìnlái, zuò ba.", fr: "Entrez, asseyez-vous." } },
    { id: "zh.chuqu", en: "出去", rom: "chūqù", fr: "sortir (en s'éloignant)", exemple: { en: "他出去了。", rom: "tā chūqù le.", fr: "Il est sorti." } },
    { id: "zh.huilai", en: "回来", rom: "huílái", fr: "revenir", exemple: { en: "妈妈几点回来？", rom: "māma jǐ diǎn huílái?", fr: "À quelle heure maman revient-elle ?" } },
    { id: "zh.shangqu", en: "上去", rom: "shàngqù", fr: "monter (en s'éloignant)", exemple: { en: "我们坐电梯上去。", rom: "wǒmen zuò diàntī shàngqù.", fr: "Montons par l'ascenseur." } },
    { id: "zh.dailai", en: "带来", rom: "dàilái", fr: "apporter", exemple: { en: "我带来了一瓶酒。", rom: "wǒ dàilái le yì píng jiǔ.", fr: "J'ai apporté une bouteille de vin." } },
    { id: "zh.zhan-qilai", en: "站起来", rom: "zhàn qǐlái", fr: "se lever", exemple: { en: "大家都站起来了。", rom: "dàjiā dōu zhàn qǐlái le.", fr: "Tout le monde s'est levé." } },
  ],
  grammaire: `## Le point de vue compte
| | *来* : vers **moi** | *去* : loin de moi |
|---|---|---|
| *进* entrer | *进来* | *进去* |
| *出* sortir | *出来* | *出去* |
| *上* monter | *上来* | *上去* |
| *下* descendre | *下来* | *下去* |
| *回* revenir | *回来* | *回去* |
| *过* passer | *过来* | *过去* |

*过来！* (guòlái) — Viens par ici !

## Avec un autre verbe
*跑**进来*** (pǎo jìnlái) entrer en courant, *拿**出来*** (ná chūlái) sortir (un objet), *走**回去*** rentrer à pied

## Le lieu se glisse avant 来 / 去
*他回**北京**去了。* (tā huí Běijīng qù le) — Il est rentré à Pékin.

## Sens figurés
| | |
|---|---|
| *想**起来*** | se rappeler |
| *看**起来*** | avoir l'air |
| *说**下去*** | continuer à parler |
| *听**出来*** | reconnaître à l'oreille |`,
  romanisation: {"请进来！":"qǐng jìnlái","请进去！":"qǐng jìnqù","请出去！":"qǐng chūqù","去":"qù","你几点回来？":"nǐ jǐ diǎn huílái","他回北京去了。":"tā huí Běijīng qù le","他回去北京了来。":"tā huíqù Běijīng le lái","他北京回去。":"tā Běijīng huíqù"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous êtes dedans : « Entrez ! »", options: ["请进来！", "请进去！", "请出去！"], reponse: "请进来！" },
    { type: "paires", paires: [["进来", "entrer (vers moi)"], ["出去", "sortir (en s'éloignant)"], ["回来", "revenir"], ["上去", "monter (en s'éloignant)"], ["带来", "apporter"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 想起来 »", options: ["se rappeler", "se lever", "vouloir monter"], reponse: "se rappeler" },
    { type: "ordre", question: "À quelle heure maman revient-elle ?", mots: ["妈妈", "几点", "回来？"], reponses: ["妈妈 几点 回来？"] },
    { type: "trous", question: "他出___了。(il n'est plus là)", indice: "(en s'éloignant)", reponses: ["去"] },
    { type: "dictee", audio: "我们坐电梯上去。", traduction: "Montons par l'ascenseur.", reponses: ["我们坐电梯上去。"] },
    { type: "traduction", sens: "fr-en", question: "À quelle heure reviens-tu ?", reponses: ["你几点回来？"] },
    { type: "ecoute", audio: "我带来了一瓶酒。", traduction: "J'ai apporté une bouteille de vin.", options: ["我带来了一瓶酒。", "大家都站起来了。", "请进来，坐吧。"], reponse: "我带来了一瓶酒。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il est rentré à Pékin. »", options: ["他回北京去了。", "他回去北京了来。", "他北京回去。"], reponse: "他回北京去了。" },
    { type: "ordre", question: "Entrez, asseyez-vous.", mots: ["请进来，", "坐吧。"], reponses: ["请进来， 坐吧。"] },
    { type: "dictee", audio: "大家都站起来了。", traduction: "Tout le monde s'est levé.", reponses: ["大家都站起来了。"] },
  ],
});
