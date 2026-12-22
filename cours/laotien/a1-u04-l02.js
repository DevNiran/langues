Cours.lecon("laotien", {
  id: "a1-u04-l02",
  titre: "Les kips et les classificateurs",
  objectifs: ["Comprendre et demander un prix", "Compter des objets avec le bon classificateur", "Lire les grands nombres"],
  vocabulaire: [
    { id: "lo.kiip", en: "ກີບ", rom: "kȉip", fr: "kip (monnaie du Laos)" },
    { id: "lo.phan", en: "ພັນ", rom: "phán", fr: "mille" },
    { id: "lo.muuen", en: "ໝື່ນ", rom: "muuen", fr: "dix mille", note: "Le laotien a un mot spécial pour 10 000." },
    { id: "lo.saaen", en: "ແສນ", rom: "sǎaen", fr: "cent mille" },
    { id: "lo.laan", en: "ລ້ານ", rom: "lâan", fr: "million" },
    { id: "lo.ngoen", en: "ເງິນ", rom: "ngóen", fr: "argent" },
    { id: "lo.khon", en: "ຄົນ", rom: "khón", fr: "personne ; classificateur des personnes" },
    { id: "lo.too", en: "ໂຕ", rom: "tòo", fr: "corps ; classificateur des animaux", note: "S'écrit aussi ຕົວ (tùa)." },
    { id: "lo.khan", en: "ຄັນ", rom: "khán", fr: "classificateur des véhicules" },
    { id: "lo.an", en: "ອັນ", rom: "àn", fr: "classificateur des petits objets", note: "En cas de doute, c'est le plus passe-partout." },
    { id: "lo.kaaeo", en: "ແກ້ວ", rom: "kâaeo", fr: "verre / bouteille" },
    { id: "lo.laa-khaa", en: "ລາຄາ", rom: "láa-kháa", fr: "prix" },
  ],
  romanisation: {"ອັນນີ້ລາຄາເທົ່າໃດ": "àn-nîi láa-kháa thao-dài", "ອັນນີ້": "àn-nîi", "ລາຄາ": "láa-kháa", "ເທົ່າໃດ": "thao-dài", "ອັນນີ້ ລາຄາ ເທົ່າໃດ": "àn-nîi láa-kháa thao-dài", "ສອງໝື່ນກີບ": "sǎawng muuen kȉip", "ສອງ": "sǎawng", "ໝື່ນ": "muuen", "ກີບ": "kȉip", "ສອງ ໝື່ນ ກີບ": "sǎawng muuen kȉip", "ໝາສອງໂຕ": "mǎa sǎawng tòo", "ໝາ": "mǎa", "ໂຕ": "tòo", "ໝາ ສອງ ໂຕ": "mǎa sǎawng tòo", "ລູກສາມຄົນ": "lûuk sǎam khón", "ລູກ": "lûuk", "ສາມ": "sǎam", "ຄົນ": "khón", "ລູກ ສາມ ຄົນ": "lûuk sǎam khón", "ນ້ຳສອງແກ້ວ": "nâm sǎawng kâaeo", "ນ້ຳ": "nâm", "ແກ້ວ": "kâaeo", "ນ້ຳ ສອງ ແກ້ວ": "nâm sǎawng kâaeo", "ຫ້າໝື່ນ": "hȁa muuen", "ຄັນ": "khán"},
  grammaire: `## Compter des choses
L'ordre est : **nom + nombre + classificateur**. Avec « un », le nombre passe volontiers à la fin : *ຄົນໜຶ່ງ* (khón nueng), une personne.

| Classificateur | Pour | Exemple |
|---|---|---|
| *ຄົນ* (khón) | personnes | *ໝູ່ສອງຄົນ* (muu sǎawng khón) — deux amis |
| *ໂຕ* (tòo) | animaux | *ແມວສາມໂຕ* (máaeo sǎam tòo) — trois chats |
| *ຄັນ* (khán) | véhicules | *ລົດສອງຄັນ* (lot sǎawng khán) — deux voitures |
| *ຫົວ* (hǔa) | livres | *ປຶ້ມສີ່ຫົວ* (pûem sii hǔa) — quatre livres |
| *ອັນ* (àn) | petits objets | *ອັນນີ້* (àn-nîi) — celui-ci |

C'est comme en français « deux **tranches** de pain », mais pour tous les noms.

## Les grands nombres
Les prix se comptent vite en dizaines de milliers :
- *ພັນ* (phán) 1 000
- *ໝື່ນ* (muuen) 10 000 : *ສາມໝື່ນ* (sǎam muuen) 30 000
- *ແສນ* (sǎaen) 100 000 : *ສອງແສນ* (sǎawng sǎaen) 200 000
- *ລ້ານ* (lâan) 1 000 000

## Demander le prix
*ລາຄາເທົ່າໃດ* (láa-kháa thao-dài) ou simplement *ເທົ່າໃດ* (thao-dài) — combien ?`,
  exercices: [
    { type: "paires", paires: [["ແກ້ວ", "verre"], ["ຄັນ", "classificateur des véhicules"], ["ເງິນ", "argent"], ["ກີບ", "kip (monnaie du Laos)"]] },
    { type: "qcm", consigne: "Combien fait « ຫ້າໝື່ນ » ?", question: "ຫ້າໝື່ນ", options: ["50 000", "5 000", "500 000"], reponse: "50 000", explication: "ໝື່ນ = 10 000, donc 5 × 10 000." },
    { type: "traduction", sens: "en-fr", question: "ອັນນີ້ລາຄາເທົ່າໃດ", reponses: ["Combien ça coûte ? / Combien coûte ceci ? / C'est combien ? / Combien coûte celui-ci ?"] },
    { type: "ecoute", audio: "ສອງໝື່ນກີບ", traduction: "vingt mille kips", options: ["ສອງໝື່ນກີບ", "ລູກສາມຄົນ", "ໝາສອງໂຕ"], reponse: "ສອງໝື່ນກີບ" },
    { type: "ordre", question: "deux chiens", mots: ["ໝາ", "ສອງ", "ໂຕ"], reponses: ["ໝາ ສອງ ໂຕ"] },
    { type: "paires", paires: [["ພັນ", "mille"], ["ລາຄາ", "prix"], ["ແສນ", "cent mille"], ["ລ້ານ", "million"]] },
    { type: "traduction", sens: "en-fr", question: "ລູກສາມຄົນ", reponses: ["trois enfants"] },
    { type: "ordre", question: "Combien ça coûte ?", mots: ["ອັນນີ້", "ລາຄາ", "ເທົ່າໃດ"], reponses: ["ອັນນີ້ ລາຄາ ເທົ່າໃດ"] },
    { type: "qcm", consigne: "Quel classificateur pour des chats ?", question: "trois chats : ແມວສາມ…", options: ["ໂຕ", "ຄົນ", "ຄັນ"], reponse: "ໂຕ", explication: "Les animaux se comptent avec ໂຕ." },
    { type: "traduction", sens: "fr-en", question: "vingt mille kips", reponses: ["ສອງໝື່ນກີບ"] },
    { type: "dictee", audio: "ໝາສອງໂຕ", traduction: "deux chiens", reponses: ["ໝາສອງໂຕ"] },
    { type: "trous", question: "ອັນນີ້___ເທົ່າໃດ (Combien ça coûte ?)", indice: "prix", reponses: ["ລາຄາ"] },
    { type: "traduction", sens: "fr-en", question: "trois enfants", reponses: ["ລູກສາມຄົນ"] },
    { type: "ecoute", audio: "ນ້ຳສອງແກ້ວ", traduction: "deux bouteilles d'eau", options: ["ນ້ຳສອງແກ້ວ", "ສອງໝື່ນກີບ", "ໝາສອງໂຕ"], reponse: "ນ້ຳສອງແກ້ວ" },
    { type: "traduction", sens: "fr-en", question: "deux bouteilles d'eau", reponses: ["ນ້ຳສອງແກ້ວ"] },
  ],
});
