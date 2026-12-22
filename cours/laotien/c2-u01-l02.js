// Le vocabulaire de cette leçon reste aussi dans les leçons de vocabulaire (voir outils/vocab.py).
Cours.lecon("laotien", {
  id: "c2-u01-l02",
  titre: "Lire un article entier",
  objectifs: ["Lire un texte long sans aide", "Repérer thèse, exemples et conclusion", "Deviner un mot inconnu"],
  vocabulaire: [
    { id: "lo.bot-khwaam", en: "ບົດຄວາມ", rom: "bót-khwáam", fr: "article / texte" },
    { id: "lo.nuea-nai", en: "ເນື້ອໃນ", rom: "nûea-nái", fr: "contenu" },
    { id: "lo.phuu-khian", en: "ຜູ້ຂຽນ", rom: "phȕu-khǐan", fr: "auteur" },
    { id: "lo.pa-den", en: "ປະເດັນ", rom: "pá-dèn", fr: "point / question" },
    { id: "lo.vi-khaw", en: "ວິເຄາະ", rom: "vi-khaw", fr: "analyser" },
    { id: "lo.sa-thaawn", en: "ສະທ້ອນ", rom: "sá-thâawn", fr: "refléter" },
    { id: "lo.ee-ka-lak", en: "ເອກະລັກ", rom: "èe-ká-lak", fr: "identité / caractère propre" },
    { id: "lo.maaw-la-dok", en: "ມໍລະດົກ", rom: "máaw-la-dók", fr: "patrimoine / héritage" },
    { id: "lo.a-nu-lak", en: "ອະນຸລັກ", rom: "á-nu-lak", fr: "conserver" },
    { id: "lo.suun-sia", en: "ສູນເສຍ", rom: "sǔun-sǐa", fr: "perdre (définitivement)" },
    { id: "lo.khon-lun-mai", en: "ຄົນລຸ້ນໃໝ່", rom: "khón-lûn-mai", fr: "la nouvelle génération" },
    { id: "lo.mii-khun-khaa", en: "ມີຄຸນຄ່າ", rom: "míi khún-khaa", fr: "précieux" },
  ],
  romanisation: {"ພາສາສະທ້ອນເອກະລັກຂອງຊາດ": "pháa-sǎa sá-thâawn èe-ká-lak khǎawng sâat", "ພາສາ": "pháa-sǎa", "ສະທ້ອນ": "sá-thâawn", "ເອກະລັກ": "èe-ká-lak", "ຂອງ": "khǎawng", "ຊາດ": "sâat", "ພາສາ ສະທ້ອນ ເອກະລັກ ຂອງ ຊາດ": "pháa-sǎa sá-thâawn èe-ká-lak khǎawng sâat", "ຄົນລຸ້ນໃໝ່ຕ້ອງອະນຸລັກມໍລະດົກທາງວັດທະນະທຳ": "khón-lûn-mai tâawng á-nu-lak máaw-la-dók tháang vat-tha-na-thám", "ຄົນລຸ້ນໃໝ່": "khón-lûn-mai", "ຕ້ອງ": "tâawng", "ອະນຸລັກ": "á-nu-lak", "ມໍລະດົກ": "máaw-la-dók", "ທາງ": "tháang", "ວັດທະນະທຳ": "vat-tha-na-thám", "ຄົນລຸ້ນໃໝ່ ຕ້ອງ ອະນຸລັກ ມໍລະດົກ ທາງ ວັດທະນະທຳ": "khón-lûn-mai tâawng á-nu-lak máaw-la-dók tháang vat-tha-na-thám", "ຜູ້ຂຽນວິເຄາະບັນຫານີ້ຢ່າງເລິກເຊິ່ງ": "phȕu-khǐan vi-khaw bàn-hǎa nîi yaang loek-soeng", "ຜູ້ຂຽນ": "phȕu-khǐan", "ວິເຄາະ": "vi-khaw", "ບັນຫາ": "bàn-hǎa", "ນີ້": "nîi", "ຢ່າງ": "yaang", "ເລິກເຊິ່ງ": "loek-soeng", "ຜູ້ຂຽນ ວິເຄາະ ບັນຫາ ນີ້ ຢ່າງ ເລິກເຊິ່ງ": "phȕu-khǐan vi-khaw bàn-hǎa nîi yaang loek-soeng", "ຖ້າພວກເຮົາບໍ່ຮັກສາມັນຈະສູນເສຍໄປ": "thȁa phûak-háo baaw hak-sǎa mán já sǔun-sǐa pài", "ຖ້າ": "thȁa", "ພວກເຮົາ": "phûak-háo", "ບໍ່": "baaw", "ຮັກສາ": "hak-sǎa", "ມັນ": "mán", "ຈະ": "já", "ສູນເສຍ": "sǔun-sǐa", "ໄປ": "pài", "ຖ້າ ພວກເຮົາ ບໍ່ ຮັກສາ ມັນ ຈະ ສູນເສຍ ໄປ": "thȁa phûak-háo baaw hak-sǎa mán já sǔun-sǐa pài", "ການຕ່ຳຫູກ": "kàan-tam-hȕuk"},
  grammaire: `## Le texte
*ການຕ່ຳຫູກເປັນມໍລະດົກທີ່ມີຄຸນຄ່າຂອງລາວ. ແຕ່ກ່ອນແມ່ສອນລູກສາວຕ່ຳຫູກຕັ້ງແຕ່ຍັງນ້ອຍ. ລາຍຂອງສິ້ນແຕ່ລະຜືນບອກໄດ້ວ່າຜູ້ນຸ່ງມາຈາກແຂວງໃດ.* (kàan-tam-hȕuk pèn máaw-la-dók thii míi khún-khaa khǎawng láao. taae-kaawn maae sǎawn lûuk-sǎao tam-hȕuk tâng-taae nyáng nâawy. láai khǎawng sȉn taae-la phǔuen bȁawk dâi vaa phȕu nung máa jȁak khwǎaeng dài.)

*ທຸກມື້ນີ້ຄົນລຸ້ນໃໝ່ທີ່ຮຽນຕ່ຳຫູກມີໜ້ອຍລົງເພາະໃຊ້ເວລາດົນແລະລາຍໄດ້ໜ້ອຍ. ນອກຈາກນັ້ນຜ້າຈາກໂຮງງານກໍຖືກກວ່າ.* (thuk mûue-nîi khón-lûn-mai thii hían tam-hȕuk míi nȁawy lóng phaw sâi vée-láa dòn lae láai-dâi nȁawy. nâawk-jȁak-nân phȁa jȁak hóong-ngáan kàaw thȕuek kwaa.)

*ເຖິງຢ່າງໃດກໍຕາມນັກທ່ອງທ່ຽວຫຼາຍຄົນມັກຜ້າໄໝລາວ. ຖ້າພວກເຮົາສະໜັບສະໜູນຊ່າງຕ່ຳຫູກມໍລະດົກນີ້ຈະບໍ່ສູນເສຍໄປ.* (thǒeng-yaang-dài-kàaw-tàam nak-thaawng-thiau lǎai khón mak phȁa-mǎi láao. thȁa phûak-háo sá-náp-sá-nǔun saang-tam-hȕuk máaw-la-dók nîi já baaw sǔun-sǐa pài.)

## La traduction
Le tissage est un patrimoine précieux du Laos. Autrefois, les mères apprenaient à tisser à leurs filles dès l'enfance. Le motif de chaque sinh permettait de dire de quelle province venait celle qui le portait.

Aujourd'hui, la nouvelle génération apprend moins à tisser, car cela prend du temps et rapporte peu. De plus, les tissus d'usine sont moins chers.

Cependant, beaucoup de touristes aiment la soie laotienne. Si nous soutenons les tisserandes, ce patrimoine ne sera pas perdu.

## La méthode
- Lisez une première fois **sans vous arrêter**.
- Cherchez les charnières : *ແຕ່ກ່ອນ* (taae-kaawn), *ທຸກມື້ນີ້* (thuk mûue-nîi), *ນອກຈາກນັ້ນ* (nâawk-jȁak-nân), *ເຖິງຢ່າງໃດກໍຕາມ* (thǒeng-yaang-dài-kàaw-tàam).
- Découpez les mots longs : *ຊ່າງຕ່ຳຫູກ* (saang-tam-hȕuk) = *ຊ່າງ* (saang) artisan + *ຕ່ຳຫູກ* (tam-hȕuk) tisser.`,
  exercices: [
    { type: "paires", paires: [["ມີຄຸນຄ່າ", "précieux"], ["ເນື້ອໃນ", "contenu"], ["ປະເດັນ", "point"], ["ອະນຸລັກ", "conserver"]] },
    { type: "qcm", consigne: "D'après le texte de la fiche, pourquoi moins de jeunes apprennent-ils à tisser ?", question: "ການຕ່ຳຫູກ", options: ["cela prend du temps et rapporte peu", "c'est interdit", "il n'y a plus de soie"], reponse: "cela prend du temps et rapporte peu", explication: "ໃຊ້ເວລາດົນແລະລາຍໄດ້ໜ້ອຍ." },
    { type: "traduction", sens: "en-fr", question: "ພາສາສະທ້ອນເອກະລັກຂອງຊາດ", reponses: ["La langue reflète l'identité de la nation. / La langue reflète l'identité d'une nation."] },
    { type: "ecoute", audio: "ຄົນລຸ້ນໃໝ່ຕ້ອງອະນຸລັກມໍລະດົກທາງວັດທະນະທຳ", traduction: "La nouvelle génération doit conserver le patrimoine culturel.", options: ["ຄົນລຸ້ນໃໝ່ຕ້ອງອະນຸລັກມໍລະດົກທາງວັດທະນະທຳ", "ພາສາສະທ້ອນເອກະລັກຂອງຊາດ", "ຜູ້ຂຽນວິເຄາະບັນຫານີ້ຢ່າງເລິກເຊິ່ງ"], reponse: "ຄົນລຸ້ນໃໝ່ຕ້ອງອະນຸລັກມໍລະດົກທາງວັດທະນະທຳ" },
    { type: "ordre", question: "L'auteur analyse ce problème en profondeur.", mots: ["ຜູ້ຂຽນ", "ວິເຄາະ", "ບັນຫາ", "ນີ້", "ຢ່າງ", "ເລິກເຊິ່ງ"], reponses: ["ຜູ້ຂຽນ ວິເຄາະ ບັນຫາ ນີ້ ຢ່າງ ເລິກເຊິ່ງ"] },
    { type: "paires", paires: [["ຄົນລຸ້ນໃໝ່", "la nouvelle génération"], ["ວິເຄາະ", "analyser"], ["ສູນເສຍ", "perdre (définitivement)"], ["ເອກະລັກ", "identité"]] },
    { type: "traduction", sens: "en-fr", question: "ຖ້າພວກເຮົາບໍ່ຮັກສາມັນຈະສູນເສຍໄປ", reponses: ["Si nous ne le préservons pas, il sera perdu. / Si nous ne la préservons pas, elle disparaîtra. / Si nous n'en prenons pas soin, il disparaîtra."] },
    { type: "ordre", question: "La langue reflète l'identité de la nation.", mots: ["ພາສາ", "ສະທ້ອນ", "ເອກະລັກ", "ຂອງ", "ຊາດ"], reponses: ["ພາສາ ສະທ້ອນ ເອກະລັກ ຂອງ ຊາດ"] },
    { type: "traduction", sens: "fr-en", question: "La nouvelle génération doit conserver le patrimoine culturel.", reponses: ["ຄົນລຸ້ນໃໝ່ຕ້ອງອະນຸລັກມໍລະດົກທາງວັດທະນະທຳ"] },
    { type: "dictee", audio: "ຜູ້ຂຽນວິເຄາະບັນຫານີ້ຢ່າງເລິກເຊິ່ງ", traduction: "L'auteur analyse ce problème en profondeur.", reponses: ["ຜູ້ຂຽນວິເຄາະບັນຫານີ້ຢ່າງເລິກເຊິ່ງ"] },
    { type: "trous", question: "ຖ້າພວກເຮົາບໍ່ຮັກສາມັນຈະ___ໄປ (Si nous ne le préservons pas, il sera perdu.)", indice: "perdre (définitivement)", reponses: ["ສູນເສຍ"] },
    { type: "traduction", sens: "fr-en", question: "Si nous ne le préservons pas, il sera perdu.", reponses: ["ຖ້າພວກເຮົາບໍ່ຮັກສາມັນຈະສູນເສຍໄປ"] },
  ],
});
