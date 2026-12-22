Cours.lecon("japonais", {
  id: "a2-u01-l02",
  titre: "ない, た, なかった",
  objectifs: ["Nier en forme neutre", "Raconter en forme neutre", "Nier au passé"],
  vocabulaire: [
    { id: "ja.tabenai", en: "たべない", rom: "tabenai", fr: "ne pas manger", exemple: { en: "あさごはんは たべない。", rom: "asagohan wa tabenai.", fr: "Je ne prends pas de petit-déjeuner." } },
    { id: "ja.wakaranai", en: "わからない", rom: "wakaranai", fr: "ne pas comprendre / savoir", exemple: { en: "ごめん、 わからない。", rom: "gomen, wakaranai.", fr: "Désolé, je ne sais pas." } },
    { id: "ja.itta", en: "いった", rom: "itta", fr: "suis allé (neutre)", exemple: { en: "きのう うみに いった。", rom: "kinō umi ni itta.", fr: "Hier, je suis allé à la mer." } },
    { id: "ja.mita", en: "みた", rom: "mita", fr: "ai vu (neutre)", exemple: { en: "あの えいが、 もう みた？", rom: "ano eiga, mō mita?", fr: "Tu as déjà vu ce film ?" } },
    { id: "ja.shinakatta", en: "しなかった", rom: "shinakatta", fr: "n'ai pas fait", exemple: { en: "しゅくだいを しなかった。", rom: "shukudai o shinakatta.", fr: "Je n'ai pas fait mes devoirs." } },
    { id: "ja.daremo", en: "だれも", rom: "daremo", fr: "personne (+ négation)", exemple: { en: "だれも こなかった。", rom: "daremo konakatta.", fr: "Personne n'est venu." } },
  ],
  grammaire: `## Négatif : ない
| Groupe | Règle | Exemple |
|---|---|---|
| 2 | *る → **ない*** | *たべ**ない*** |
| 1 | son **u → a** + ない | *のむ → の**まない***, *いく → い**かない*** |
| 1 en う | *う → **わない*** | *かう → か**わない*** |
| 3 | | *する → **しない***, *くる → **こない*** |

*ある* → ***ない*** tout court.

## Passé : comme la forme て
Remplacez **て → た**, **で → だ** :
*たべて → たべ**た***, *のんで → のん**だ***, *いって → いっ**た***

## Passé négatif : ない → なかった
*たべ**なかった**, いか**なかった***

## Adjectifs et noms
| | い | な, nom |
|---|---|---|
| présent | *たかい* | *しずか**だ*** |
| négatif | *たかくない* | *しずか**じゃない*** |
| passé | *たかかった* | *しずか**だった*** |`,
  romanisation: {"のまない":"nomanai","のみない":"nominai","のむない":"nomunai","こない":"konai","くない":"kunai","きない":"kinai","いった":"itta","わからない。":"wakaranai","だれも こなかった。":"daremo konakatta"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "négatif de « のむ »", options: ["のまない", "のみない", "のむない"], reponse: "のまない" },
    { type: "paires", paires: [["たべない", "ne pas manger"], ["わからない", "ne pas comprendre / savoir"], ["いった", "suis allé (neutre)"], ["みた", "ai vu (neutre)"], ["しなかった", "n'ai pas fait"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "négatif de « くる »", options: ["こない", "くない", "きない"], reponse: "こない" },
    { type: "ordre", question: "Hier, je suis allé à la mer.", mots: ["きのう", "うみに", "いった。"], reponses: ["きのう うみに いった。"] },
    { type: "trous", question: "きのう うみに ___。(いく)", indice: "suis allé", reponses: ["いった / 行った"] },
    { type: "dictee", audio: "あの えいが、 もう みた？", traduction: "Tu as déjà vu ce film ?", reponses: ["あの えいが、 もう みた？"] },
    { type: "traduction", sens: "fr-en", question: "Je ne sais pas. (familier)", reponses: ["わからない。 / 分からない"] },
    { type: "ecoute", audio: "あさごはんは たべない。", traduction: "Je ne prends pas de petit-déjeuner.", options: ["あさごはんは たべない。", "ごめん、 わからない。", "しゅくだいを しなかった。"], reponse: "あさごはんは たべない。" },
    { type: "traduction", sens: "fr-en", question: "Personne n'est venu. (neutre)", reponses: ["だれも こなかった。 / 誰も来なかった"] },
    { type: "ordre", question: "Je n'ai pas fait mes devoirs.", mots: ["しゅくだいを", "しなかった。"], reponses: ["しゅくだいを しなかった。"] },
    { type: "dictee", audio: "ごめん、 わからない。", traduction: "Désolé, je ne sais pas.", reponses: ["ごめん、 わからない。"] },
  ],
});
