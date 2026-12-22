// Le vocabulaire de cette leçon reste aussi dans les leçons de vocabulaire (voir outils/vocab.py).
Cours.lecon("laotien", {
  id: "c1-u05-l01",
  titre: "Proverbes et sagesse",
  objectifs: ["Comprendre des proverbes courants", "Les placer au bon moment", "Sentir leur rythme"],
  vocabulaire: [
    { id: "lo.su-phaa-sit", en: "ສຸພາສິດ", rom: "sú-pháa-sít", fr: "proverbe" },
    { id: "lo.kham-saawn", en: "ຄຳສອນ", rom: "khám-sǎawn", fr: "enseignement / leçon de morale" },
    { id: "lo.phuu-thao", en: "ຜູ້ເຖົ້າ", rom: "phȕu-thȁo", fr: "les anciens" },
    { id: "lo.phuuk", en: "ຜູກ", rom: "phȕuk", fr: "attacher" },
    { id: "lo.mot-2", en: "ມົດ", rom: "mot", fr: "fourmi" },
    { id: "lo.piap-thiap", en: "ປຽບທຽບ", rom: "pȉap-thîap", fr: "comparer" },
    { id: "lo.ot-thon", en: "ອົດທົນ", rom: "ót-thón", fr: "patient / endurer" },
    { id: "lo.khwaam-pha-nyaa-nyaam", en: "ຄວາມພະຍາຍາມ", rom: "khwáam-pha-nyáa-nyáam", fr: "effort" },
    { id: "lo.pan-nyaa", en: "ປັນຍາ", rom: "pàn-nyáa", fr: "intelligence / sagesse" },
    { id: "lo.thao", en: "ເທົ່າ", rom: "thao", fr: "égal / autant que" },
    { id: "lo.saawn", en: "ສອນ", rom: "sǎawn", fr: "enseigner" },
    { id: "lo.taa-liu", en: "ຕາຫຼິ່ວ", rom: "tàa-liu", fr: "borgne / qui cligne d'un œil" },
  ],
  romanisation: {"ສິບປາກເວົ້າບໍ່ເທົ່າຕາເຫັນ": "síp pȁak vâo baaw thao tàa hěn", "ສິບ": "síp", "ປາກ": "pȁak", "ເວົ້າ": "vâo", "ບໍ່": "baaw", "ເທົ່າ": "thao", "ຕາ": "tàa", "ເຫັນ": "hěn", "ສິບ ປາກ ເວົ້າ ບໍ່ ເທົ່າ ຕາ ເຫັນ": "síp pȁak vâo baaw thao tàa hěn", "ນ້ຳຂຶ້ນປາກິນມົດ ນ້ຳລົງມົດກິນປາ": "nâm khȕen pàa kìn mot nâm lóng mot kìn pàa", "ນ້ຳ": "nâm", "ຂຶ້ນ": "khȕen", "ປາ": "pàa", "ກິນ": "kìn", "ມົດ": "mot", "ລົງ": "lóng", "ນ້ຳ ຂຶ້ນ ປາ ກິນ ມົດ ນ້ຳ ລົງ ມົດ ກິນ ປາ": "nâm khȕen pàa kìn mot nâm lóng mot kìn pàa", "ຮັກງົວໃຫ້ຜູກ ຮັກລູກໃຫ້ຕີ": "hak ngúa hȁi phȕuk hak lûuk hȁi tìi", "ຮັກ": "hak", "ງົວ": "ngúa", "ໃຫ້": "hȁi", "ຜູກ": "phȕuk", "ລູກ": "lûuk", "ຕີ": "tìi", "ຮັກ ງົວ ໃຫ້ ຜູກ ຮັກ ລູກ ໃຫ້ ຕີ": "hak ngúa hȁi phȕuk hak lûuk hȁi tìi", "ເຂົ້າເມືອງຕາຫຼິ່ວໃຫ້ຫຼິ່ວຕາຕາມ": "khȁo múeang tàa-liu hȁi liu tàa tàam", "ເຂົ້າ": "khȁo", "ເມືອງ": "múeang", "ຕາຫຼິ່ວ": "tàa-liu", "ຫຼິ່ວ": "liu", "ຕາມ": "tàam", "ເຂົ້າ ເມືອງ ຕາຫຼິ່ວ ໃຫ້ ຫຼິ່ວ ຕາ ຕາມ": "khȁo múeang tàa-liu hȁi liu tàa tàam"},
  grammaire: `## Quatre proverbes, quatre situations
| Proverbe | Quand le dire |
|---|---|
| *ສິບປາກເວົ້າບໍ່ເທົ່າຕາເຫັນ* (síp pȁak vâo baaw thao tàa hěn) | pour inviter quelqu'un à venir voir par lui-même |
| *ນ້ຳຂຶ້ນປາກິນມົດ ນ້ຳລົງມົດກິນປາ* (nâm khȕen pàa kìn mot nâm lóng mot kìn pàa) | quand quelqu'un abuse de sa force |
| *ເຂົ້າເມືອງຕາຫຼິ່ວໃຫ້ຫຼິ່ວຕາຕາມ* (khȁo múeang tàa-liu hȁi liu tàa tàam) | pour conseiller de s'adapter |
| *ຮັກງົວໃຫ້ຜູກ ຮັກລູກໃຫ້ຕີ* (hak ngúa hȁi phȕuk hak lûuk hȁi tìi) | une vision ancienne de l'éducation, discutée aujourd'hui |

Leur texte varie un peu d'une région et d'une personne à l'autre.

## Pourquoi ils sonnent si bien
Deux moitiés de même longueur, avec un mot repris de l'une à l'autre : *ຮັກງົວ … ຮັກລູກ …* (hak ngúa hak lûuk). Ce balancement aide à les retenir, comme une comptine.

## Les introduire
*ຜູ້ເຖົ້າເພິ່ນວ່າ …* (phȕu-thȁo phoen vaa) — les anciens disent que… *ດັ່ງສຸພາສິດລາວວ່າ …* (dang sú-pháa-sít láao vaa) — comme dit le proverbe laotien…`,
  exercices: [
    { type: "paires", paires: [["ຜູກ", "attacher"], ["ປຽບທຽບ", "comparer"], ["ສອນ", "enseigner"], ["ມົດ", "fourmi"]] },
    { type: "qcm", consigne: "Quel proverbe dit que la chance tourne ?", question: "la chance tourne", options: ["ນ້ຳຂຶ້ນປາກິນມົດ ນ້ຳລົງມົດກິນປາ", "ສິບປາກເວົ້າບໍ່ເທົ່າຕາເຫັນ", "ຮັກງົວໃຫ້ຜູກ ຮັກລູກໃຫ້ຕີ"], reponse: "ນ້ຳຂຶ້ນປາກິນມົດ ນ້ຳລົງມົດກິນປາ", explication: "Le fort d'aujourd'hui sera le faible de demain." },
    { type: "traduction", sens: "en-fr", question: "ສິບປາກເວົ້າບໍ່ເທົ່າຕາເຫັນ", reponses: ["Dix bouches qui parlent ne valent pas un œil qui voit. / Voir une fois vaut mieux que dix récits."] },
    { type: "ecoute", audio: "ນ້ຳຂຶ້ນປາກິນມົດ ນ້ຳລົງມົດກິນປາ", traduction: "Quand l'eau monte, les poissons mangent les fourmis ; quand l'eau baisse, les fourmis mangent les poissons.", options: ["ນ້ຳຂຶ້ນປາກິນມົດ ນ້ຳລົງມົດກິນປາ", "ສິບປາກເວົ້າບໍ່ເທົ່າຕາເຫັນ", "ຮັກງົວໃຫ້ຜູກ ຮັກລູກໃຫ້ຕີ"], reponse: "ນ້ຳຂຶ້ນປາກິນມົດ ນ້ຳລົງມົດກິນປາ" },
    { type: "ordre", question: "Si tu aimes ton bœuf, attache-le ; si tu aimes ton enfant, corrige-le.", mots: ["ຮັກ", "ງົວ", "ໃຫ້", "ຜູກ", "ຮັກ", "ລູກ", "ໃຫ້", "ຕີ"], reponses: ["ຮັກ ງົວ ໃຫ້ ຜູກ ຮັກ ລູກ ໃຫ້ ຕີ"] },
    { type: "paires", paires: [["ປັນຍາ", "intelligence"], ["ເທົ່າ", "égal"], ["ຄຳສອນ", "enseignement"], ["ສຸພາສິດ", "proverbe"]] },
    { type: "traduction", sens: "en-fr", question: "ເຂົ້າເມືອງຕາຫຼິ່ວໃຫ້ຫຼິ່ວຕາຕາມ", reponses: ["Au pays des borgnes, ferme un œil. / Si tu entres au pays des borgnes, ferme un œil toi aussi. / À Rome, fais comme les Romains."] },
    { type: "ordre", question: "Dix bouches qui parlent ne valent pas un œil qui voit.", mots: ["ສິບ", "ປາກ", "ເວົ້າ", "ບໍ່", "ເທົ່າ", "ຕາ", "ເຫັນ"], reponses: ["ສິບ ປາກ ເວົ້າ ບໍ່ ເທົ່າ ຕາ ເຫັນ"] },
    { type: "traduction", sens: "fr-en", question: "Quand l'eau monte, les poissons mangent les fourmis ; quand l'eau baisse, les fourmis mangent les poissons.", reponses: ["ນ້ຳຂຶ້ນປາກິນມົດ ນ້ຳລົງມົດກິນປາ"] },
    { type: "dictee", audio: "ຮັກງົວໃຫ້ຜູກ ຮັກລູກໃຫ້ຕີ", traduction: "Si tu aimes ton bœuf, attache-le ; si tu aimes ton enfant, corrige-le.", reponses: ["ຮັກງົວໃຫ້ຜູກ ຮັກລູກໃຫ້ຕີ"] },
    { type: "trous", question: "ນ້ຳຂຶ້ນປາກິນ___ນ້ຳລົງມົດກິນປາ (Quand l'eau monte, les poissons mangent les fourmis ; quand l'eau baisse, les fourmis mangent les poissons.)", indice: "fourmi", reponses: ["ມົດ"] },
    { type: "traduction", sens: "fr-en", question: "Au pays des borgnes, ferme un œil.", reponses: ["ເຂົ້າເມືອງຕາຫຼິ່ວໃຫ້ຫຼິ່ວຕາຕາມ"] },
  ],
});
