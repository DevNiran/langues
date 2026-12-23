Cours.lecon("japonais", {
  id: "b1-u08-l01",
  titre: "ておく, てしまう, てみる",
  objectifs: ["Préparer à l'avance avec ておく", "Dire le regret ou l'achèvement", "Essayer avec てみる"],
  vocabulaire: [
    { id: "ja.katte-oku", en: "買っておく", rom: "katte oku", fr: "acheter à l'avance", exemple: { en: "飲み物を買っておきました。", rom: "nomimono o katte okimashita.", fr: "J'ai acheté les boissons à l'avance." } },
    { id: "ja.wasurete-shimau", en: "忘れてしまう", rom: "wasurete shimau", fr: "oublier (hélas)", exemple: { en: "傘を忘れてしまいました。", rom: "kasa o wasurete shimaimashita.", fr: "J'ai malheureusement oublié mon parapluie." } },
    { id: "ja.tabete-miru", en: "食べてみる", rom: "tabete miru", fr: "goûter, essayer de manger", exemple: { en: "納豆を食べてみました。", rom: "nattō o tabete mimashita.", fr: "J'ai essayé de manger du natto." } },
    { id: "ja.aite-iru", en: "開いている", rom: "aite iru", fr: "être ouvert", exemple: { en: "窓が開いています。", rom: "mado ga aite imasu.", fr: "La fenêtre est ouverte." } },
    { id: "ja.kaite-aru", en: "書いてある", rom: "kaite aru", fr: "être écrit (par quelqu'un)", exemple: { en: "名前が書いてあります。", rom: "namae ga kaite arimasu.", fr: "Le nom est écrit dessus." } },
    { id: "ja.fuete-kuru", en: "増えてくる", rom: "fuete kuru", fr: "augmenter peu à peu", exemple: { en: "観光客が増えてきました。", rom: "kankōkyaku ga fuete kimashita.", fr: "Les touristes sont de plus en plus nombreux." } },
  ],
  grammaire: `## Un verbe en て + un petit verbe
| Forme | Sens |
|---|---|
| *〜て**おく*** | faire à l'avance, laisser en l'état |
| *〜て**しまう*** | finir complètement, ou regret |
| *〜て**みる*** | essayer, faire pour voir |
| *〜て**くる*** | jusqu'à maintenant, ou aller faire et revenir |
| *〜て**いく*** | à partir de maintenant, ou en s'éloignant |
| *〜て**ある*** | état préparé par quelqu'un |

## ている ou てある ?
- *ドアが**開いています**。* (doa ga aite imasu) — La porte est ouverte. (constat)
- *ドアが**開けてあります**。* (doa ga akete arimasu) — La porte a été ouverte (exprès).

## Les paires intransitif / transitif
| が + intransitif | を + transitif |
|---|---|
| *開く* (aku) s'ouvrir | *開ける* (akeru) ouvrir |
| *閉まる* (shimaru) | *閉める* (shimeru) |
| *始まる* (hajimaru) | *始める* (hajimeru) |
| *止まる* (tomaru) | *止める* (tomeru) |
| *消える* (kieru) s'éteindre | *消す* (kesu) éteindre |
| *落ちる* (ochiru) tomber | *落とす* (otosu) faire tomber |

## À l'oral, tout se contracte
*〜ておく → 〜**とく*** ; *〜てしまう → 〜**ちゃう*** ; *〜でしまう → 〜**じゃう*** : *忘れ**ちゃった**!* (wasurechatta)`,
  romanisation: {"しまいました":"shimaimashita","みて":"mite","ドアが開けてあります。":"doa ga akete arimasu.","ドアを開いています。":"doa o aite imasu.","ドアが開けています。":"doa ga akete imasu.","忘れてしまった":"wasurete shimatta","忘れておいた":"wasurete oita","忘れてみた":"wasurete mita","飲み物を買っておきました。":"nomimono o katte okimashita.","飲み物を買っておいた。":"nomimono o katte oita."},
  exercices: [
    { type: "trous", question: "傘を忘れて___。", indice: "hélas (poli, passé)", reponses: ["しまいました"] },
    { type: "paires", paires: [["買っておく", "acheter à l'avance"], ["忘れてしまう", "oublier (hélas)"], ["食べてみる", "goûter, essayer de manger"], ["開いている", "être ouvert"], ["書いてある", "être écrit (par quelqu'un)"]] },
    { type: "trous", question: "一度食べて___ください。", indice: "essayez", reponses: ["みて"] },
    { type: "ordre", question: "J'ai acheté les boissons à l'avance.", mots: ["飲み物", "を", "買って", "おきました。"], reponses: ["飲み物 を 買って おきました。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« La porte a été laissée ouverte exprès. »", options: ["ドアが開けてあります。", "ドアを開いています。", "ドアが開けています。"], reponse: "ドアが開けてあります。" },
    { type: "dictee", audio: "傘を忘れてしまいました。", traduction: "J'ai malheureusement oublié mon parapluie.", reponses: ["傘を忘れてしまいました。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "忘れちゃった vient de", options: ["忘れてしまった", "忘れておいた", "忘れてみた"], reponse: "忘れてしまった" },
    { type: "ecoute", audio: "納豆を食べてみました。", traduction: "J'ai essayé de manger du natto.", options: ["納豆を食べてみました。", "窓が開いています。", "名前が書いてあります。"], reponse: "納豆を食べてみました。" },
    { type: "traduction", sens: "fr-en", question: "J'ai acheté les boissons à l'avance.", reponses: ["飲み物を買っておきました。 / 飲み物を買っておいた。"] },
    { type: "ordre", question: "Les touristes sont de plus en plus nombreux.", mots: ["観光客", "が", "増えて", "きました。"], reponses: ["観光客 が 増えて きました。"] },
    { type: "dictee", audio: "名前が書いてあります。", traduction: "Le nom est écrit dessus.", reponses: ["名前が書いてあります。"] },
  ],
});
