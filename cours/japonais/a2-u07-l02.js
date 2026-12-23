Cours.lecon("japonais", {
  id: "a2-u07-l02",
  titre: "つもり, よてい, ようと おもう : les projets",
  objectifs: ["Exprimer une intention", "Dire ce qui est prévu", "Dire ce qu'on pense faire"],
  vocabulaire: [
    { id: "ja.tsumori", en: "つもり", rom: "tsumori", fr: "intention", exemple: { en: "らいねん りゅうがくする つもりです。", rom: "rainen ryūgaku suru tsumori desu.", fr: "J'ai l'intention d'étudier à l'étranger l'an prochain." } },
    { id: "ja.yo-to-omou", en: "〜ようと おもう", rom: "yō to omou", fr: "penser faire", exemple: { en: "あたらしい しごとを さがそうと おもいます。", rom: "atarashii shigoto o sagasō to omoimasu.", fr: "Je pense chercher un nouveau travail." } },
    { id: "ja.yotei-desu", en: "〜よていです", rom: "yotei desu", fr: "il est prévu de", exemple: { en: "ひこうきは さんじに つく よていです。", rom: "hikōki wa sanji ni tsuku yotei desu.", fr: "L'avion doit arriver à trois heures." } },
    { id: "ja.kimeru", en: "きめる", rom: "kimeru", fr: "décider", exemple: { en: "まだ なにも きめていません。", rom: "mada nani mo kimete imasen.", fr: "Je n'ai encore rien décidé." } },
    { id: "ja.hikkosu", en: "ひっこす", rom: "hikkosu", fr: "déménager", exemple: { en: "らいげつ ひっこす つもりです。", rom: "raigetsu hikkosu tsumori desu.", fr: "J'ai l'intention de déménager le mois prochain." } },
    { id: "ja.tsuzukeru", en: "つづける", rom: "tsuzukeru", fr: "continuer", exemple: { en: "にほんごを つづけようと おもいます。", rom: "nihongo o tsuzukeyō to omoimasu.", fr: "Je pense continuer le japonais." } },
  ],
  grammaire: `## Trois degrés
| Forme | Idée |
|---|---|
| *いこう**と おもいます*** | j'y pense, l'idée vient d'arriver |
| *いく **つもりです*** | c'est mon intention, bien décidée |
| *いく **よていです*** | c'est prévu, organisé |

## Former 〜(よ)う
| Groupe | Règle | Exemple |
|---|---|---|
| 1 | son **u → ō** | *い**く** → い**こう***, *の**む** → の**もう*** |
| 2 | *る → **よう*** | *たべ**よう*** |
| 3 | | *する → **しよう***, *くる → **こよう*** |

Seule, cette forme propose, entre amis : *いこう！* (ikō) — On y va !

## Ne pas avoir l'intention
- *いか**ない つもり**です。* (ikanai tsumori desu) — J'ai l'intention de ne pas y aller.
- *いく **つもりは ありません**。* (iku tsumori wa arimasen) — Je n'ai aucune intention d'y aller. (ferme)`,
  romanisation: {"つもり":"tsumori","いこう":"ikō","いくう":"ikū","いきよう":"ikiyō","いく よていです":"iku yotei desu","いこうと おもいます":"ikō to omoimasu","いきたいです":"ikitai desu","よう":"yō","ひっこす つもりです。":"hikkosu tsumori desu.","わたしは ひっこす つもりです。":"watashi wa hikkosu tsumori desu."},
  exercices: [
    { type: "trous", question: "らいねん いく ___です。", indice: "intention", reponses: ["つもり"] },
    { type: "paires", paires: [["つもり", "intention"], ["〜ようと おもう", "penser faire"], ["〜よていです", "il est prévu de"], ["きめる", "décider"], ["ひっこす", "déménager"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "forme en 〜う de « いく »", options: ["いこう", "いくう", "いきよう"], reponse: "いこう" },
    { type: "ordre", question: "J'ai l'intention d'étudier à l'étranger l'an prochain.", mots: ["らいねん", "りゅうがくする", "つもりです。"], reponses: ["らいねん りゅうがくする つもりです。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "C'est organisé, inscrit au programme :", options: ["いく よていです", "いこうと おもいます", "いきたいです"], reponse: "いく よていです" },
    { type: "dictee", audio: "あたらしい しごとを さがそうと おもいます。", traduction: "Je pense chercher un nouveau travail.", reponses: ["あたらしい しごとを さがそうと おもいます。"] },
    { type: "trous", question: "にほんごを つづけ___と おもいます。", indice: "(penser faire)", reponses: ["よう"] },
    { type: "ecoute", audio: "ひこうきは さんじに つく よていです。", traduction: "L'avion doit arriver à trois heures.", options: ["ひこうきは さんじに つく よていです。", "まだ なにも きめていません。", "らいげつ ひっこす つもりです。"], reponse: "ひこうきは さんじに つく よていです。" },
    { type: "traduction", sens: "fr-en", question: "J'ai l'intention de déménager.", reponses: ["ひっこす つもりです。 / 引っ越すつもりです / わたしは ひっこす つもりです。"] },
    { type: "ordre", question: "Je pense continuer le japonais.", mots: ["にほんごを", "つづけようと", "おもいます。"], reponses: ["にほんごを つづけようと おもいます。"] },
    { type: "dictee", audio: "らいげつ ひっこす つもりです。", traduction: "J'ai l'intention de déménager le mois prochain.", reponses: ["らいげつ ひっこす つもりです。"] },
  ],
});
