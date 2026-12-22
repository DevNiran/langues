// Le vocabulaire de cette leçon reste aussi dans les leçons de vocabulaire (voir outils/vocab.py).
Cours.lecon("laotien", {
  id: "a2-u07-l01",
  titre: "Se loger",
  objectifs: ["Chercher un logement", "Décrire une maison", "Signaler une panne"],
  vocabulaire: [
    { id: "lo.sao", en: "ເຊົ່າ", rom: "sao", fr: "louer" },
    { id: "lo.khaa-sao", en: "ຄ່າເຊົ່າ", rom: "khaa sao", fr: "loyer" },
    { id: "lo.jao-khaawng", en: "ເຈົ້າຂອງ", rom: "jâo-khǎawng", fr: "propriétaire" },
    { id: "lo.san-2", en: "ຊັ້ນ", rom: "sân", fr: "étage / classe" },
    { id: "lo.khueang-huean", en: "ເຄື່ອງເຮືອນ", rom: "khueang húean", fr: "meubles" },
    { id: "lo.khaa-fai", en: "ຄ່າໄຟ", rom: "khaa fái", fr: "facture d'électricité" },
    { id: "lo.haawng-naawn", en: "ຫ້ອງນອນ", rom: "hȁawng-náawn", fr: "chambre à coucher" },
    { id: "lo.haawng-khua", en: "ຫ້ອງຄົວ", rom: "hȁawng-khúa", fr: "cuisine (pièce)" },
    { id: "lo.sa-aat", en: "ສະອາດ", rom: "sá-ȁat", fr: "propre" },
    { id: "lo.ngiap", en: "ງຽບ", rom: "ngîap", fr: "silencieux" },
    { id: "lo.hua-2", en: "ຮົ່ວ", rom: "hua", fr: "fuir (eau) / clôture" },
    { id: "lo.paaeng", en: "ແປງ", rom: "pàaeng", fr: "réparer" },
  ],
  romanisation: {"ຂ້ອຍຊອກຫາເຮືອນເຊົ່າ": "khȁawy sâawk-hǎa húean sao", "ຂ້ອຍ": "khȁawy", "ຊອກຫາ": "sâawk-hǎa", "ເຮືອນ": "húean", "ເຊົ່າ": "sao", "ຂ້ອຍ ຊອກຫາ ເຮືອນ ເຊົ່າ": "khȁawy sâawk-hǎa húean sao", "ຄ່າເຊົ່າເດືອນລະເທົ່າໃດ": "khaa sao dùean la thao-dài", "ຄ່າ": "khaa", "ເດືອນ": "dùean", "ລະ": "la", "ເທົ່າໃດ": "thao-dài", "ຄ່າ ເຊົ່າ ເດືອນ ລະ ເທົ່າໃດ": "khaa sao dùean la thao-dài", "ເຮືອນນີ້ມີສອງຫ້ອງນອນ": "húean nîi míi sǎawng hȁawng-náawn", "ນີ້": "nîi", "ມີ": "míi", "ສອງ": "sǎawng", "ຫ້ອງນອນ": "hȁawng-náawn", "ເຮືອນ ນີ້ ມີ ສອງ ຫ້ອງນອນ": "húean nîi míi sǎawng hȁawng-náawn", "ນ້ຳຮົ່ວ ຊ່ວຍແປງໃຫ້ແດ່": "nâm hua suay pàaeng hȁi daae", "ນ້ຳ": "nâm", "ຮົ່ວ": "hua", "ຊ່ວຍ": "suay", "ແປງ": "pàaeng", "ໃຫ້": "hȁi", "ແດ່": "daae", "ນ້ຳ ຮົ່ວ ຊ່ວຍ ແປງ ໃຫ້ ແດ່": "nâm hua suay pàaeng hȁi daae", "ບ່ອນນີ້ງຽບແລະສະອາດ": "baawn nîi ngîap lae sá-ȁat", "ບ່ອນ": "baawn", "ງຽບ": "ngîap", "ແລະ": "lae", "ສະອາດ": "sá-ȁat", "ບ່ອນ ນີ້ ງຽບ ແລະ ສະອາດ": "baawn nîi ngîap lae sá-ȁat", "ສອງລ້ານກີບເດືອນລະ": "sǎawng lâan kȉip dùean la"},
  grammaire: `## Par mois, par personne : ລະ
Deux ordres sont possibles :
- *ເດືອນລະສອງລ້ານກີບ* (dùean la sǎawng lâan kȉip) — deux millions de kips par mois
- *ຄົນລະສອງໝື່ນ* (khón la sǎawng muuen) — 20 000 chacun

## Les pièces : ຫ້ອງ
| Laotien | Français |
|---|---|
| *ຫ້ອງນອນ* (hȁawng-náawn) | chambre |
| *ຫ້ອງນ້ຳ* (hȁawng-nâm) | salle de bains |
| *ຫ້ອງຄົວ* (hȁawng-khúa) | cuisine |
| *ຫ້ອງຮັບແຂກ* (hȁawng-hap-khȁaek) | salon |

## Chez les gens
On **retire ses chaussures** avant d'entrer. On vous offrira de l'eau : acceptez, même une gorgée.`,
  exercices: [
    { type: "paires", paires: [["ແປງ", "réparer"], ["ຊັ້ນ", "étage"], ["ຮົ່ວ", "fuir (eau)"], ["ເຊົ່າ", "louer"]] },
    { type: "qcm", consigne: "« ເດືອນລະ » veut dire…", question: "ສອງລ້ານກີບເດືອນລະ", options: ["par mois", "le mois dernier", "un mois sur deux"], reponse: "par mois", explication: "ລະ = par : ມື້ລະ par jour, ປີລະ par an." },
    { type: "traduction", sens: "en-fr", question: "ຂ້ອຍຊອກຫາເຮືອນເຊົ່າ", reponses: ["Je cherche une maison à louer. / Je cherche un logement à louer."] },
    { type: "ecoute", audio: "ຄ່າເຊົ່າເດືອນລະເທົ່າໃດ", traduction: "Combien est le loyer par mois ?", options: ["ຄ່າເຊົ່າເດືອນລະເທົ່າໃດ", "ຂ້ອຍຊອກຫາເຮືອນເຊົ່າ", "ນ້ຳຮົ່ວ ຊ່ວຍແປງໃຫ້ແດ່"], reponse: "ຄ່າເຊົ່າເດືອນລະເທົ່າໃດ" },
    { type: "ordre", question: "Cette maison a deux chambres.", mots: ["ເຮືອນ", "ນີ້", "ມີ", "ສອງ", "ຫ້ອງນອນ"], reponses: ["ເຮືອນ ນີ້ ມີ ສອງ ຫ້ອງນອນ"] },
    { type: "paires", paires: [["ຫ້ອງນອນ", "chambre à coucher"], ["ຄ່າໄຟ", "facture d'électricité"], ["ເຄື່ອງເຮືອນ", "meubles"], ["ຄ່າເຊົ່າ", "loyer"]] },
    { type: "traduction", sens: "en-fr", question: "ນ້ຳຮົ່ວ ຊ່ວຍແປງໃຫ້ແດ່", reponses: ["Il y a une fuite d'eau, pouvez-vous réparer ? / L'eau fuit, réparez s'il vous plaît. / Il y a une fuite, réparez s'il vous plaît."] },
    { type: "ordre", question: "Je cherche une maison à louer.", mots: ["ຂ້ອຍ", "ຊອກຫາ", "ເຮືອນ", "ເຊົ່າ"], reponses: ["ຂ້ອຍ ຊອກຫາ ເຮືອນ ເຊົ່າ"] },
    { type: "traduction", sens: "fr-en", question: "Combien est le loyer par mois ?", reponses: ["ຄ່າເຊົ່າເດືອນລະເທົ່າໃດ"] },
    { type: "dictee", audio: "ເຮືອນນີ້ມີສອງຫ້ອງນອນ", traduction: "Cette maison a deux chambres.", reponses: ["ເຮືອນນີ້ມີສອງຫ້ອງນອນ"] },
    { type: "trous", question: "ນ້ຳ___ຊ່ວຍແປງໃຫ້ແດ່ (Il y a une fuite d'eau, pouvez-vous réparer ?)", indice: "fuir (eau)", reponses: ["ຮົ່ວ"] },
    { type: "traduction", sens: "fr-en", question: "Il y a une fuite d'eau, pouvez-vous réparer ?", reponses: ["ນ້ຳຮົ່ວ ຊ່ວຍແປງໃຫ້ແດ່"] },
    { type: "ecoute", audio: "ບ່ອນນີ້ງຽບແລະສະອາດ", traduction: "Cet endroit est calme et propre.", options: ["ບ່ອນນີ້ງຽບແລະສະອາດ", "ເຮືອນນີ້ມີສອງຫ້ອງນອນ", "ຂ້ອຍຊອກຫາເຮືອນເຊົ່າ"], reponse: "ບ່ອນນີ້ງຽບແລະສະອາດ" },
    { type: "traduction", sens: "fr-en", question: "Cet endroit est calme et propre.", reponses: ["ບ່ອນນີ້ງຽບແລະສະອາດ"] },
  ],
});
