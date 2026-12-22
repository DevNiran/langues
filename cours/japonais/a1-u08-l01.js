Cours.lecon("japonais", {
  id: "a1-u08-l01",
  titre: "Nanji desu ka ?",
  objectifs: ["Demander l'heure", "Dire l'heure", "Parler de ses horaires"],
  vocabulaire: [
    { id: "ja.nanji", en: "なんじ", rom: "nanji", fr: "quelle heure", exemple: { en: "いま なんじですか。", rom: "ima nanji desu ka.", fr: "Quelle heure est-il ?" } },
    { id: "ja.ima", en: "いま", rom: "ima", fr: "maintenant", exemple: { en: "いま さんじです。", rom: "ima sanji desu.", fr: "Il est trois heures." } },
    { id: "ja.han", en: "はん", rom: "han", fr: "et demie", exemple: { en: "しちじはんに おきます。", rom: "shichijihan ni okimasu.", fr: "Je me lève à sept heures et demie." } },
    { id: "ja.gozen", en: "ごぜん", rom: "gozen", fr: "du matin", exemple: { en: "ごぜん くじに はじまります。", rom: "gozen kuji ni hajimarimasu.", fr: "Ça commence à neuf heures du matin." } },
    { id: "ja.gogo", en: "ごご", rom: "gogo", fr: "de l'après-midi", exemple: { en: "ごご ごじに おわります。", rom: "gogo goji ni owarimasu.", fr: "Ça finit à cinq heures de l'après-midi." } },
    { id: "ja.made", en: "まで", rom: "made", fr: "jusqu'à", exemple: { en: "くじから ごじまで はたらきます。", rom: "kuji kara goji made hatarakimasu.", fr: "Je travaille de neuf heures à cinq heures." } },
  ],
  grammaire: `## Nombre + じ
| | | |
|---|---|---|
| 1 h *いちじ* | 2 h *にじ* | 3 h *さんじ* |
| 4 h ***よじ*** yoji | 5 h *ごじ* | 6 h *ろくじ* |
| 7 h ***しちじ*** shichiji | 8 h *はちじ* | 9 h ***くじ*** kuji |
| 10 h *じゅうじ* | 11 h *じゅういちじ* | 12 h *じゅうにじ* |

Trois exceptions : 4, 7 et 9.

## Les minutes : ふん ou ぷん
| | |
|---|---|
| 5 | *ごふん* gofun |
| 10 | *じゅっぷん* juppun |
| 15 | *じゅうごふん* jūgofun |
| 30 | *さんじゅっぷん* ou *はん* han |

## Matin et après-midi : avant l'heure
***ごご** さんじ* (gogo sanji) — 15 h`,
  romanisation: {"よじ":"yoji","よんじ":"yonji","しじ":"shiji","くじ":"kuji","きゅうじ":"kyūji","ろくじ":"rokuji","いま なんじですか。":"ima nanji desu ka","なんじですか。":"nanji desu ka","さんじです。":"sanji desu","いま さんじです。":"ima sanji desu","まで":"made"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "4 h", options: ["よじ", "よんじ", "しじ"], reponse: "よじ" },
    { type: "paires", paires: [["なんじ", "quelle heure"], ["いま", "maintenant"], ["はん", "et demie"], ["ごぜん", "du matin"], ["ごご", "de l'après-midi"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "9 h", options: ["くじ", "きゅうじ", "ろくじ"], reponse: "くじ" },
    { type: "ordre", question: "Ça commence à neuf heures du matin.", mots: ["ごぜん", "くじに", "はじまります。"], reponses: ["ごぜん くじに はじまります。"] },
    { type: "traduction", sens: "fr-en", question: "Quelle heure est-il ?", reponses: ["いま なんじですか。 / 今何時ですか / なんじですか。 / 何時ですか"] },
    { type: "dictee", audio: "ごご ごじに おわります。", traduction: "Ça finit à cinq heures de l'après-midi.", reponses: ["ごご ごじに おわります。"] },
    { type: "traduction", sens: "fr-en", question: "Il est trois heures.", reponses: ["さんじです。 / 三時です / 3時です / いま さんじです。"] },
    { type: "ecoute", audio: "くじから ごじまで はたらきます。", traduction: "Je travaille de neuf heures à cinq heures.", options: ["くじから ごじまで はたらきます。", "いま なんじですか。", "いま さんじです。"], reponse: "くじから ごじまで はたらきます。" },
    { type: "trous", question: "くじから ごじ___ はたらきます。", indice: "jusqu'à", reponses: ["まで"] },
    { type: "ordre", question: "Il est trois heures.", mots: ["いま", "さんじです。"], reponses: ["いま さんじです。"] },
    { type: "dictee", audio: "いま なんじですか。", traduction: "Quelle heure est-il ?", reponses: ["いま なんじですか。"] },
  ],
});
