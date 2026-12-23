Cours.lecon("japonais", {
  id: "c2-u03-l01",
  titre: "L'accent de hauteur",
  objectifs: ["Entendre l'accent de hauteur", "Distinguer des paires", "Connaître les deux règles de Tokyo"],
  vocabulaire: [
    { id: "ja.hashi-c2-u03-l01", en: "橋", rom: "hashi", fr: "pont", note: "bas-HAUT, puis chute.", exemple: { en: "橋を渡る。", rom: "hashi o wataru.", fr: "Je traverse le pont." } },
    { id: "ja.hashi-c2-u03-l01b", en: "箸", rom: "hashi", fr: "baguettes (à manger)", note: "HAUT-bas.", exemple: { en: "箸を使う。", rom: "hashi o tsukau.", fr: "J'utilise des baguettes." } },
    { id: "ja.ame", en: "雨", rom: "ame", fr: "pluie", note: "HAUT-bas.", exemple: { en: "雨が降る。", rom: "ame ga furu.", fr: "Il pleut." } },
    { id: "ja.ame-c2-u03-l01", en: "飴", rom: "ame", fr: "bonbon", note: "bas-HAUT, sans chute.", exemple: { en: "飴をなめる。", rom: "ame o nameru.", fr: "Je suce un bonbon." } },
    { id: "ja.hatsuon", en: "発音", rom: "hatsuon", fr: "prononciation", exemple: { en: "正しい発音を身につける。", rom: "tadashii hatsuon o mi ni tsukeru.", fr: "On acquiert une prononciation correcte." } },
    { id: "ja.mane", en: "真似", rom: "mane", fr: "imitation", exemple: { en: "先生の真似をしてください。", rom: "sensei no mane o shite kudasai.", fr: "Imitez le professeur, s'il vous plaît." } },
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

## Travailler son accent
1. Écoutez la phrase entière, pas le mot seul.
2. Répétez **en même temps** que l'enregistrement (*シャドーイング*, shadowing).
3. Fredonnez la mélodie sans les mots, puis remettez les mots.

## Est-ce grave ?
Non : le contexte lève presque toujours le doute. Mais une bonne mélodie rend l'écoute bien plus facile pour les autres.`,
  romanisation: {"橋":"hashi","雨が降る。":"ame ga furu.","雨が降っている。":"ame ga futte iru."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À Tokyo, HAUT-bas « hashi »", options: ["baguettes", "pont", "bord"], reponse: "baguettes" },
    { type: "paires", paires: [["橋", "pont"], ["箸", "baguettes (à manger)"], ["雨", "pluie"], ["飴", "bonbon"], ["発音", "prononciation"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À Tokyo, bas-HAUT « ame » sans chute", options: ["bonbon", "pluie", "mer"], reponse: "bonbon" },
    { type: "ordre", question: "Je traverse le pont.", mots: ["橋", "を", "渡る。"], reponses: ["橋 を 渡る。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Une fois la voix descendue dans un mot", options: ["elle ne remonte plus", "elle remonte toujours", "elle s'arrête"], reponse: "elle ne remonte plus" },
    { type: "dictee", audio: "箸を使う。", traduction: "J'utilise des baguettes.", reponses: ["箸を使う。"] },
    { type: "trous", question: "___を渡る。", indice: "pont", reponses: ["橋 / はし"] },
    { type: "ecoute", audio: "雨が降る。", traduction: "Il pleut.", options: ["雨が降る。", "飴をなめる。", "正しい発音を身につける。"], reponse: "雨が降る。" },
    { type: "traduction", sens: "fr-en", question: "Il pleut. (style neutre)", reponses: ["雨が降る。 / 雨が降っている。 / あめが ふる"] },
    { type: "ordre", question: "Imitez le professeur, s'il vous plaît.", mots: ["先生", "の", "真似", "を", "して", "ください。"], reponses: ["先生 の 真似 を して ください。"] },
    { type: "dictee", audio: "正しい発音を身につける。", traduction: "On acquiert une prononciation correcte.", reponses: ["正しい発音を身につける。"] },
  ],
});
