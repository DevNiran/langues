Cours.lecon("mandarin", {
  id: "a2-u08-l07",
  titre: "地, 的, 得 : trois « de »",
  objectifs: ["Dire de quelle manière avec 地", "Distinguer trois mots prononcés de", "Redoubler un adjectif"],
  vocabulaire: [
    { id: "zh.de-a2-u08-l07", en: "地", rom: "de", fr: "(forme l'adverbe)", exemple: { en: "他高兴地笑了。", rom: "tā gāoxìng de xiào le.", fr: "Il a souri joyeusement." } },
    { id: "zh.manman-de", en: "慢慢地", rom: "mànmàn de", fr: "lentement", exemple: { en: "她慢慢地走过来。", rom: "tā mànmàn de zǒu guòlái.", fr: "Elle s'approche lentement." } },
    { id: "zh.renzhen", en: "认真", rom: "rènzhēn", fr: "sérieux / avec sérieux", exemple: { en: "学生们认真地听课。", rom: "xuéshengmen rènzhēn de tīngkè.", fr: "Les élèves écoutent avec sérieux." } },
    { id: "zh.haohaor", en: "好好儿", rom: "hǎohāor", fr: "bien / comme il faut", exemple: { en: "你要好好儿休息。", rom: "nǐ yào hǎohāor xiūxi.", fr: "Tu dois bien te reposer." } },
    { id: "zh.turan", en: "突然", rom: "tūrán", fr: "soudain", exemple: { en: "突然下雨了。", rom: "tūrán xiàyǔ le.", fr: "Soudain, il s'est mis à pleuvoir." } },
    { id: "zh.dagai", en: "大概", rom: "dàgài", fr: "environ / probablement", exemple: { en: "大概要一个小时。", rom: "dàgài yào yí ge xiǎoshí.", fr: "Il faut environ une heure." } },
  ],
  grammaire: `## Trois caractères, un seul son
| | Place | Rôle |
|---|---|---|
| *的* | avant un **nom** | *我**的**书* mon livre |
| *地* | avant un **verbe** | *高兴**地**说* dire joyeusement |
| *得* | après un **verbe** | *说**得**好* bien parler |

Astuce : **的** + nom, **地** + verbe, verbe + **得**.

## Quand 地 disparaît
- adjectif d'une syllabe : *快走！* (kuài zǒu) — Marche vite !
- vrais adverbes : *突然, 大概, 已经, 常常*

## Redoubler pour décrire
| Adjectif | Redoublé |
|---|---|
| *慢* | *慢慢（地）* mànmàn |
| *高兴* | *高高兴兴（地）* gāogāoxìngxìng |
| *干净* | *干干净净* gāngānjìngjìng |

Deux syllabes : AABB. Et on n'ajoute plus *很* devant.

## 地, l'autre lecture
Seul, *地* se lit **dì** : la terre, le sol — *地铁* (dìtiě) métro.`,
  romanisation: {"地":"de","得":"de","的":"de","高高兴兴":"gāogāoxìngxìng","高兴高兴":"gāoxìng gāoxìng","高兴兴":"gāoxìngxìng","你要好好儿休息。":"nǐ yào hǎohāor xiūxi.","你要好好休息。":"nǐ yào hǎohǎo xiūxi.","你得好好休息。":"nǐ děi hǎohǎo xiūxi."},
  exercices: [
    { type: "trous", question: "他高兴___笑了。", indice: "(manière)", reponses: ["地"] },
    { type: "paires", paires: [["地", "(forme l'adverbe)"], ["慢慢地", "lentement"], ["认真", "sérieux / avec sérieux"], ["好好儿", "bien / comme il faut"], ["突然", "soudain"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "他说___很好。", options: ["得", "地", "的"], reponse: "得" },
    { type: "ordre", question: "Il a souri joyeusement.", mots: ["他", "高兴", "地", "笑", "了。"], reponses: ["他 高兴 地 笑 了。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "高兴, redoublé", options: ["高高兴兴", "高兴高兴", "高兴兴"], reponse: "高高兴兴" },
    { type: "dictee", audio: "她慢慢地走过来。", traduction: "Elle s'approche lentement.", reponses: ["她慢慢地走过来。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "地铁 se lit", options: ["dìtiě", "detiě", "tiědì"], reponse: "dìtiě" },
    { type: "ecoute", audio: "学生们认真地听课。", traduction: "Les élèves écoutent avec sérieux.", options: ["学生们认真地听课。", "你要好好儿休息。", "突然下雨了。"], reponse: "学生们认真地听课。" },
    { type: "traduction", sens: "fr-en", question: "Tu dois bien te reposer.", reponses: ["你要好好儿休息。 / 你要好好休息。 / 你得好好休息。"] },
    { type: "ordre", question: "Il faut environ une heure.", mots: ["大概", "要", "一", "个", "小时。"], reponses: ["大概 要 一 个 小时。"] },
    { type: "dictee", audio: "突然下雨了。", traduction: "Soudain, il s'est mis à pleuvoir.", reponses: ["突然下雨了。"] },
  ],
});
