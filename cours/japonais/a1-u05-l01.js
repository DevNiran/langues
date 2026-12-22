Cours.lecon("japonais", {
  id: "a1-u05-l01",
  titre: "Les nombres de 1 à 100",
  objectifs: ["Compter de 1 à 10", "Compter jusqu'à 100", "Donner un numéro"],
  vocabulaire: [
    { id: "ja.ichi", en: "いち", rom: "ichi", fr: "un", exemple: { en: "いち、 に、 さん！", rom: "ichi, ni, san!", fr: "Un, deux, trois !" } },
    { id: "ja.yon", en: "よん", rom: "yon", fr: "quatre", note: "Aussi : し (shi).", exemple: { en: "でんわばんごうに よんが あります。", rom: "denwa bangō ni yon ga arimasu.", fr: "Il y a un quatre dans le numéro de téléphone." } },
    { id: "ja.nana", en: "なな", rom: "nana", fr: "sept", note: "Aussi : しち (shichi).", exemple: { en: "なな たす さんは じゅうです。", rom: "nana tasu san wa jū desu.", fr: "Sept plus trois font dix." } },
    { id: "ja.ju", en: "じゅう", rom: "jū", fr: "dix", exemple: { en: "じゅうまで かぞえます。", rom: "jū made kazoemasu.", fr: "Je compte jusqu'à dix." } },
    { id: "ja.hyaku", en: "ひゃく", rom: "hyaku", fr: "cent", exemple: { en: "ひゃくまで いえますか。", rom: "hyaku made iemasu ka.", fr: "Savez-vous compter jusqu'à cent ?" } },
    { id: "ja.denwa-bango", en: "でんわばんごう", rom: "denwa bangō", fr: "numéro de téléphone", exemple: { en: "でんわばんごうは なんばんですか。", rom: "denwa bangō wa nanban desu ka.", fr: "Quel est votre numéro de téléphone ?" } },
  ],
  grammaire: `## De 0 à 10
| | | |
|---|---|---|
| 0 *ゼロ* zero | 1 *いち* ichi | 2 *に* ni |
| 3 *さん* san | 4 *よん* yon | 5 *ご* go |
| 6 *ろく* roku | 7 *なな* nana | 8 *はち* hachi |
| 9 *きゅう* kyū | 10 *じゅう* jū | |

## Après 10 : un jeu de construction
| Nombre | Idée | Japonais |
|---|---|---|
| 11 | 10 + 1 | *じゅういち* (jūichi) |
| 20 | 2 × 10 | *にじゅう* (nijū) |
| 45 | 4 × 10 + 5 | *よんじゅうご* (yonjūgo) |
| 99 | 9 × 10 + 9 | *きゅうじゅうきゅう* (kyūjūkyū) |

Pas de « soixante-dix » : 70 = *ななじゅう* !

## Pourquoi deux lectures ?
*し* (4) se prononce comme « mort » : on préfère *よん*.`,
  romanisation: {"にじゅう":"nijū","じゅうに":"jūni","にひゃく":"nihyaku","じゅうさん":"jūsan","よんじゅうご":"yonjūgo","ななじゅう":"nanajū","じゅう":"jū"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "20", options: ["にじゅう", "じゅうに", "にひゃく"], reponse: "にじゅう" },
    { type: "paires", paires: [["いち", "un"], ["よん", "quatre"], ["なな", "sept"], ["じゅう", "dix"], ["ひゃく", "cent"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "12", options: ["じゅうに", "にじゅう", "じゅうさん"], reponse: "じゅうに" },
    { type: "ordre", question: "Un, deux, trois !", mots: ["いち、", "に、", "さん！"], reponses: ["いち、 に、 さん！"] },
    { type: "traduction", sens: "fr-en", question: "45", reponses: ["よんじゅうご"] },
    { type: "dictee", audio: "でんわばんごうに よんが あります。", traduction: "Il y a un quatre dans le numéro de téléphone.", reponses: ["でんわばんごうに よんが あります。"] },
    { type: "traduction", sens: "fr-en", question: "70", reponses: ["ななじゅう"] },
    { type: "ecoute", audio: "なな たす さんは じゅうです。", traduction: "Sept plus trois font dix.", options: ["なな たす さんは じゅうです。", "じゅうまで かぞえます。", "ひゃくまで いえますか。"], reponse: "なな たす さんは じゅうです。" },
    { type: "trous", question: "なな たす さんは ___です。", indice: "10", reponses: ["じゅう"] },
    { type: "ordre", question: "Savez-vous compter jusqu'à cent ?", mots: ["ひゃくまで", "いえますか。"], reponses: ["ひゃくまで いえますか。"] },
    { type: "dictee", audio: "じゅうまで かぞえます。", traduction: "Je compte jusqu'à dix.", reponses: ["じゅうまで かぞえます。"] },
  ],
});
