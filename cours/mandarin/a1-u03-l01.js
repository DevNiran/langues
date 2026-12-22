Cours.lecon("mandarin", {
  id: "a1-u03-l01",
  titre: "我是… : être",
  objectifs: ["Se présenter", "Employer 是", "Nier avec 不是"],
  vocabulaire: [
    { id: "zh.wo", en: "我", rom: "wǒ", fr: "je / moi", exemple: { en: "我是法国人。", rom: "wǒ shì Fǎguórén.", fr: "Je suis français(e)." } },
    { id: "zh.ni", en: "你", rom: "nǐ", fr: "tu / toi", note: "Poli : 您 (nín).", exemple: { en: "你是老师吗？", rom: "nǐ shì lǎoshī ma?", fr: "Es-tu professeur ?" } },
    { id: "zh.ta", en: "他 / 她", rom: "tā / tā", fr: "il / elle", note: "Même son, deux caractères.", exemple: { en: "她是我的朋友。", rom: "tā shì wǒ de péngyou.", fr: "C'est mon amie." } },
    { id: "zh.xuesheng", en: "学生", rom: "xuésheng", fr: "étudiant(e) / élève", exemple: { en: "我们都是学生。", rom: "wǒmen dōu shì xuésheng.", fr: "Nous sommes tous étudiants." } },
    { id: "zh.jiao", en: "叫", rom: "jiào", fr: "s'appeler", exemple: { en: "我叫马克。", rom: "wǒ jiào Mǎkè.", fr: "Je m'appelle Marc." } },
    { id: "zh.de", en: "的", rom: "de", fr: "(possession)", exemple: { en: "这是我的书。", rom: "zhè shì wǒ de shū.", fr: "C'est mon livre." } },
  ],
  grammaire: `## Un verbe qui ne change jamais
| | |
|---|---|
| *我**是*** | je suis |
| *你**是*** | tu es |
| *他 / 她**是*** | il / elle est |
| *我们**是*** (wǒmen) | nous sommes |

Pluriel des pronoms : + *们* : *你们, 他们*.

## 是 relie deux **noms**
*我是学生。* Mais pas un adjectif : « je suis grand » = *我**很**高* (wǒ hěn gāo).

## Négation : 不是
*不* se dit bù, mais **bú** devant un 4e ton : *我**不是**老师。* (wǒ bú shì lǎoshī)

## Se présenter
| Question | Réponse |
|---|---|
| *你叫什么名字？* (nǐ jiào shénme míngzi) | *我**叫**马克。* |
| *您贵姓？* (nín guì xìng) | *我**姓**王。* (wǒ xìng Wáng) nom de famille |

En Chine, le **nom** vient avant le prénom : *王小明*.`,
  romanisation: {"是":"shì","不":"bú","的":"de","我叫马克。":"wǒ jiào Mǎkè","我的名字叫马克。":"wǒ de míngzi jiào Mǎkè","我很高。":"wǒ hěn gāo","我是高。":"wǒ shì gāo","我高是。":"wǒ gāo shì"},
  exercices: [
    { type: "trous", question: "我___学生。", indice: "suis", reponses: ["是"] },
    { type: "paires", paires: [["我", "je / moi"], ["你", "tu / toi"], ["他 / 她", "il / elle"], ["学生", "étudiant(e) / élève"], ["叫", "s'appeler"]] },
    { type: "trous", question: "我___是老师。", indice: "ne… pas", reponses: ["不"] },
    { type: "ordre", question: "C'est mon amie.", mots: ["她是", "我的", "朋友。"], reponses: ["她是 我的 朋友。"] },
    { type: "trous", question: "这是我___书。", indice: "(possession)", reponses: ["的"] },
    { type: "dictee", audio: "我们都是学生。", traduction: "Nous sommes tous étudiants.", reponses: ["我们都是学生。"] },
    { type: "traduction", sens: "fr-en", question: "Je m'appelle Marc.", reponses: ["我叫马克。 / 我的名字叫马克。"] },
    { type: "ecoute", audio: "这是我的书。", traduction: "C'est mon livre.", options: ["这是我的书。", "我是法国人。", "你是老师吗？"], reponse: "这是我的书。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je suis grand. »", options: ["我很高。", "我是高。", "我高是。"], reponse: "我很高。" },
    { type: "ordre", question: "Es-tu professeur ?", mots: ["你是", "老师吗？"], reponses: ["你是 老师吗？"] },
    { type: "dictee", audio: "我是法国人。", traduction: "Je suis français(e).", reponses: ["我是法国人。"] },
  ],
});
