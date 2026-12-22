Cours.lecon("japonais", {
  id: "b2-u02-l01",
  titre: "La langue écrite : である",
  objectifs: ["Reconnaître le style である", "Comprendre les connecteurs écrits", "Lire un texte d'opinion"],
  vocabulaire: [
    { id: "ja.de-aru", en: "である", rom: "de aru", fr: "être (écrit)", exemple: { en: "これは重要な問題である。", rom: "kore wa jūyō na mondai de aru.", fr: "C'est un problème important." } },
    { id: "ja.ni-mo-kakawarazu", en: "にもかかわらず", rom: "ni mo kakawarazu", fr: "malgré", exemple: { en: "雨にもかかわらず、人が多かった。", rom: "ame ni mo kakawarazu, hito ga ōkatta.", fr: "Malgré la pluie, il y avait du monde." } },
    { id: "ja.mono-no", en: "ものの", rom: "mono no", fr: "bien que", exemple: { en: "買ったものの、使っていない。", rom: "katta mono no, tsukatte inai.", fr: "Bien que je l'aie acheté, je ne m'en sers pas." } },
    { id: "ja.shitagatte", en: "したがって", rom: "shitagatte", fr: "par conséquent", exemple: { en: "したがって、計画を変更する。", rom: "shitagatte, keikaku o henkō suru.", fr: "Par conséquent, nous modifions le plan." } },
    { id: "ja.ni-oite", en: "において", rom: "ni oite", fr: "dans / lors de (écrit)", exemple: { en: "会議において決定された。", rom: "kaigi ni oite kettei sareta.", fr: "Cela a été décidé lors de la réunion." } },
    { id: "ja.ni-tsuite", en: "について", rom: "ni tsuite", fr: "au sujet de", exemple: { en: "環境について論じる。", rom: "kankyō ni tsuite ronjiru.", fr: "On traite de l'environnement." } },
  ],
  grammaire: `## Trois styles, à ne pas mélanger
| Style | Fin | Où |
|---|---|---|
| です・ます | *重要**です*** | conversation, courriels |
| だ | *重要**だ*** | presse, journal intime |
| である | *重要**である*** | essais, rapports |

## Équivalents
| Oral | Écrit |
|---|---|
| *でも* | *しかし, だが* |
| *だから* | *したがって, ゆえに* |
| *〜で* (lieu) | *〜において* |
| *とても* | *非常に* (hijō ni), *極めて* (kiwamete) |
| *〜て、* | radical seul : *雨が降**り**、風が吹いた。* |

## Concession
| | |
|---|---|
| *〜にもかかわらず* | malgré (fait établi) |
| *〜ものの* | certes…, mais |
| *〜とはいえ* (to wa ie) | cela dit |

## Prudence de l'auteur
*〜と考えられる* (kangaerareru) on peut penser que ; *〜のではないだろうか* n'est-ce pas plutôt… ?`,
  romanisation: {"重要である":"jūyō de aru","重要ですよ":"jūyō desu yo","重要じゃん":"jūyō jan","したがって":"shitagatte","でも":"demo","ものの":"mono no","もかかわらず":"mo kakawarazu","これは重要な問題である。":"kore wa jūyō na mondai de aru","重要な問題である。":"jūyō na mondai de aru"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Style d'un essai", options: ["重要である", "重要ですよ", "重要じゃん"], reponse: "重要である" },
    { type: "paires", paires: [["である", "être (écrit)"], ["にもかかわらず", "malgré"], ["ものの", "bien que"], ["したがって", "par conséquent"], ["において", "dans / lors de (écrit)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "équivalent écrit de « だから »", options: ["したがって", "でも", "ものの"], reponse: "したがって" },
    { type: "ordre", question: "C'est un problème important.", mots: ["これは", "重要な", "問題である。"], reponses: ["これは 重要な 問題である。"] },
    { type: "trous", question: "雨に___、人が多かった。", indice: "malgré", reponses: ["もかかわらず"] },
    { type: "dictee", audio: "雨にもかかわらず、人が多かった。", traduction: "Malgré la pluie, il y avait du monde.", reponses: ["雨にもかかわらず、人が多かった。"] },
    { type: "trous", question: "買った___、使っていない。", indice: "bien que", reponses: ["ものの"] },
    { type: "ecoute", audio: "買ったものの、使っていない。", traduction: "Bien que je l'aie acheté, je ne m'en sers pas.", options: ["買ったものの、使っていない。", "したがって、計画を変更する。", "会議において決定された。"], reponse: "買ったものの、使っていない。" },
    { type: "traduction", sens: "fr-en", question: "C'est un problème important. (style écrit)", reponses: ["これは重要な問題である。 / 重要な問題である。"] },
    { type: "ordre", question: "On traite de l'environnement.", mots: ["環境に", "ついて", "論じる。"], reponses: ["環境に ついて 論じる。"] },
    { type: "dictee", audio: "会議において決定された。", traduction: "Cela a été décidé lors de la réunion.", reponses: ["会議において決定された。"] },
  ],
});
