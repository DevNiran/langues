Cours.lecon("japonais", {
  id: "c2-u03-l01",
  titre: "L'accent de hauteur et les dialectes",
  objectifs: ["Entendre l'accent de hauteur", "Distinguer des paires", "Situer les dialectes"],
  vocabulaire: [
    { id: "ja.hashi-c2-u03-l01", en: "橋", rom: "hashi", fr: "pont", note: "bas-HAUT, puis chute.", exemple: { en: "橋を渡る。", rom: "hashi o wataru.", fr: "Je traverse le pont." } },
    { id: "ja.hashi-c2-u03-l01b", en: "箸", rom: "hashi", fr: "baguettes (à manger)", note: "HAUT-bas.", exemple: { en: "箸を使う。", rom: "hashi o tsukau.", fr: "J'utilise des baguettes." } },
    { id: "ja.ame", en: "雨", rom: "ame", fr: "pluie", note: "HAUT-bas.", exemple: { en: "雨が降る。", rom: "ame ga furu.", fr: "Il pleut." } },
    { id: "ja.ame-c2-u03-l01", en: "飴", rom: "ame", fr: "bonbon", note: "bas-HAUT, sans chute.", exemple: { en: "飴をなめる。", rom: "ame o nameru.", fr: "Je suce un bonbon." } },
    { id: "ja.hogen", en: "方言", rom: "hōgen", fr: "dialecte", exemple: { en: "方言は地域によって違う。", rom: "hōgen wa chiiki ni yotte chigau.", fr: "Les dialectes varient selon les régions." } },
    { id: "ja.hyojungo", en: "標準語", rom: "hyōjungo", fr: "langue standard", exemple: { en: "ニュースは標準語で話す。", rom: "nyūsu wa hyōjungo de hanasu.", fr: "Les informations sont en langue standard." } },
  ],
  grammaire: `## Ni fort ni long : plus haut
Le japonais oppose des sons **hauts** et **bas**. Ce qui compte : **où la voix redescend**.

| Mot (Tokyo) | Mélodie | Avec が |
|---|---|---|
| *箸* baguettes | **HA**shi | **HA**shi ga |
| *橋* pont | ha**SHI** | ha**SHI** ga (chute sur ga) |
| *端* bord | ha**SHI** | ha**SHI GA** (pas de chute) |

## Deux règles à Tokyo
1. la 1re et la 2e more ont **toujours** une hauteur différente
2. une fois la voix descendue, elle ne remonte **plus** dans le mot

## À Osaka, c'est presque l'inverse
Un Osakaïte et un Tokyoïte peuvent échanger pont et baguettes. Le contexte sauve tout le monde.

## Tour des dialectes
| Région | Trait |
|---|---|
| Tōhoku (nord) | *〜べ*, sons étouffés |
| Nagoya | *〜だがや* |
| Kansai | *〜や, 〜へん* |
| Hiroshima | *〜じゃ, 〜けん* |
| Fukuoka | *〜と？, 〜ばい* : *何しとうと？* |
| Okinawa | langues ryūkyū, distinctes du japonais |`,
  romanisation: {"橋":"hashi","方言は地域によって違う。":"hōgen wa chiiki ni yotte chigau","方言は地域によって違います。":"hōgen wa chiiki ni yotte chigaimasu"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À Tokyo, HAUT-bas « hashi »", options: ["baguettes", "pont", "bord"], reponse: "baguettes" },
    { type: "paires", paires: [["橋", "pont"], ["箸", "baguettes (à manger)"], ["雨", "pluie"], ["飴", "bonbon"], ["方言", "dialecte"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À Tokyo, bas-HAUT « ame » sans chute", options: ["bonbon", "pluie", "mer"], reponse: "bonbon" },
    { type: "ordre", question: "Les dialectes varient selon les régions.", mots: ["方言は", "地域に", "よって", "違う。"], reponses: ["方言は 地域に よって 違う。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Une fois la voix descendue dans un mot", options: ["elle ne remonte plus", "elle remonte toujours", "elle s'arrête"], reponse: "elle ne remonte plus" },
    { type: "dictee", audio: "ニュースは標準語で話す。", traduction: "Les informations sont en langue standard.", reponses: ["ニュースは標準語で話す。"] },
    { type: "trous", question: "___を渡る。", indice: "pont", reponses: ["橋 / はし"] },
    { type: "ecoute", audio: "橋を渡る。", traduction: "Je traverse le pont.", options: ["橋を渡る。", "箸を使う。", "雨が降る。"], reponse: "橋を渡る。" },
    { type: "traduction", sens: "fr-en", question: "Les dialectes varient selon les régions.", reponses: ["方言は地域によって違う。 / 方言は地域によって違います。"] },
    { type: "ordre", question: "Il pleut.", mots: ["雨が", "降る。"], reponses: ["雨が 降る。"] },
    { type: "dictee", audio: "箸を使う。", traduction: "J'utilise des baguettes.", reponses: ["箸を使う。"] },
  ],
});
