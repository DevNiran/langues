// Parcours de laotien.
// Les identifiants (id) ne doivent JAMAIS changer une fois publiés : la progression y est rattachée.
(function () {
const L = (id, titre, fichier) => (fichier ? { id, titre, fichier: id + ".js" } : { id, titre });

Cours.parcours("laotien", {
  toutOuvert: true, // toutes les leçons écrites sont accessibles, dans n'importe quel ordre
  niveaux: [
    {
      id: "A1", titre: "Débutant",
      unites: [
        { id: "a1-u00", titre: "0. Lire et écrire le laotien", description: "À faire en premier : les 27 consonnes, les voyelles, les tons, comment lire une syllabe, tracer et taper.", lecons: [
          L("a1-u00-l01", "L'alphabet laotien complet", true),
        ] },
        { id: "a1-u01", titre: "1. Saluer et se présenter", description: "Bonjour, merci, dire son nom et d'où on vient.", lecons: [
          L("a1-u01-l01", "Sabaidii : saluer", true),
          L("a1-u01-l02", "Se présenter", true),
        ] },
        { id: "a1-u02", titre: "2. Lire les tons", description: "Les six tons et comment les trouver.", lecons: [
          L("a1-u02-l01", "Lire les tons", true),
        ] },
        { id: "a1-u03", titre: "3. Être et poser des questions", description: "ແມ່ນ, ເປັນ, ຢູ່, et les mots interrogatifs.", lecons: [
          L("a1-u03-l01", "Être : ແມ່ນ, ເປັນ, ຢູ່", true),
          L("a1-u03-l02", "Les questions", true),
        ] },
        { id: "a1-u04", titre: "4. Les nombres", description: "Compter, dire son âge, comprendre un prix.", lecons: [
          L("a1-u04-l01", "De 1 à 100", true),
          L("a1-u04-l02", "Les kips et les classificateurs", true),
        ] },
        { id: "a1-u05", titre: "5. La famille", description: "Présenter ses proches, s'adresser aux gens.", lecons: [
          L("a1-u05-l01", "Ma famille", true),
        ] },
        { id: "a1-u06", titre: "6. Agir et dire quand", description: "Des verbes sans conjugaison : ແລ້ວ, ກຳລັງ, ຈະ.", lecons: [
          L("a1-u06-l01", "Les verbes du quotidien", true),
          L("a1-u06-l02", "Passé, présent, futur", true),
        ] },
        { id: "a1-u07", titre: "7. L'heure et les jours", description: "L'heure, les jours, les mois.", lecons: [
          L("a1-u07-l01", "Quelle heure est-il ?", true),
          L("a1-u07-l02", "Les jours et les dates", true),
        ] },
        { id: "a1-u08", titre: "8. Commander et acheter", description: "Au restaurant et au marché.", lecons: [
          L("a1-u08-l01", "Au restaurant", true),
          L("a1-u08-l02", "Au marché", true),
        ] },
        { id: "a1-u09", titre: "9. Se déplacer", description: "Gauche, droite, tout droit.", lecons: [
          L("a1-u09-l01", "Demander son chemin", true),
        ] },
        { id: "a1-u10", titre: "10. Décrire et comparer", description: "Les adjectifs, ກວ່າ, ທີ່ສຸດ.", lecons: [
          L("a1-u10-l01", "Les adjectifs", true),
        ] },
      ],
    },
    {
      id: "A2", titre: "Élémentaire",
      unites: [
        { id: "a2-u01", titre: "1. Raconter", description: "ເຄີຍ, ໄດ້, ແລ້ວ.", lecons: [
          L("a2-u01-l01", "Raconter : ເຄີຍ, ໄດ້, ແລ້ວ", true),
        ] },
        { id: "a2-u02", titre: "2. Vouloir, pouvoir, devoir", description: "ຢາກ, ໄດ້, ຕ້ອງ, ຄວນ.", lecons: [
          L("a2-u02-l01", "Vouloir, pouvoir, devoir", true),
        ] },
        { id: "a2-u03", titre: "3. Les verbes en série", description: "ໄປ, ມາ, ໃຫ້.", lecons: [
          L("a2-u03-l01", "Enchaîner les verbes", true),
        ] },
        { id: "a2-u04", titre: "4. Relier les idées", description: "ເພາະ, ແຕ່, ຖ້າ.", lecons: [
          L("a2-u04-l01", "Relier les idées", true),
        ] },
        { id: "a2-u05", titre: "5. Le ton de la phrase", description: "ແດ່, ເດີ, ເນາະ, ເທາະ.", lecons: [
          L("a2-u05-l01", "Les petits mots de la conversation", true),
        ] },
        { id: "a2-u06", titre: "6. Au Laos", description: "Voyage et santé.", lecons: [
          L("a2-u06-l01", "En voyage", true),
          L("a2-u06-l02", "Chez le médecin", true),
        ] },
      ],
    },
    {
      id: "B1", titre: "Intermédiaire",
      unites: [
        { id: "b1-u01", titre: "1. Passif et causatif", description: "ຖືກ, ໃຫ້, ເຮັດໃຫ້.", lecons: [
          L("b1-u01-l01", "Subir et faire faire : ຖືກ, ໃຫ້, ເຮັດໃຫ້", true),
        ] },
        { id: "b1-u02", titre: "2. Les relatives", description: "ທີ່, ເຊິ່ງ, ການ, ຄວາມ.", lecons: [
          L("b1-u02-l01", "Les relatives : ທີ່ et ເຊິ່ງ", true),
        ] },
        { id: "b1-u03", titre: "3. Donner son avis", description: "ຄິດວ່າ, ອາດຈະ.", lecons: [
          L("b1-u03-l01", "Donner son avis", true),
        ] },
        { id: "b1-u04", titre: "4. Laotien et thaï", description: "Ressemblances, différences et faux amis.", lecons: [
          L("b1-u04-l01", "Laotien et thaï : les différences utiles", true),
        ] },
      ],
    },
    {
      id: "B2", titre: "Intermédiaire avancé",
      unites: [
        { id: "b2-u01", titre: "1. Presse et écrit", description: "La langue des journaux.", lecons: [
          L("b2-u01-l01", "Presse et écrit", true),
        ] },
        { id: "b2-u02", titre: "2. Mots savants", description: "Origine pali et sanskrite.", lecons: [
          L("b2-u02-l01", "Les mots savants", true),
        ] },
      ],
    },
    {
      id: "C1", titre: "Avancé",
      unites: [
        { id: "c1-u01", titre: "1. Les registres", description: "Courant, soutenu, langue des moines.", lecons: [
          L("c1-u01-l01", "Les registres", true),
        ] },
        { id: "c1-u02", titre: "2. Expressions", description: "Le cœur, ໃຈ, dans tous ses états.", lecons: [
          L("c1-u02-l01", "Expressions et images", true),
        ] },
      ],
    },
    {
      id: "C2", titre: "Maîtrise",
      unites: [
        { id: "c2-u01", titre: "1. Littérature", description: "Contes, épopée et chant.", lecons: [
          L("c2-u01-l01", "Lire et écouter la littérature", true),
        ] },
      ],
    },
    // <vocab> Généré par outils/vocab.py : tous les mots du dictionnaire, en leçons libres.
    {
      id: "VOC", titre: "Vocabulaire", replie: true,
      unites: [
        { id: "voc-u01", titre: "1. Salutations et expressions", description: "14 mots, 1 leçon. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u01-l01", titre: "ຍິນດີຕ້ອນຮັບ, ຝັນດີ, ສຸກສັນວັນເກີດ…", fichier: "vocab-01.js", libre: true },
        ] },
        { id: "voc-u02", titre: "2. Pronoms", description: "9 mots, 1 leçon. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u02-l01", titre: "ພວກເຮົາ, ເຮົາ, ພວກເຈົ້າ…", fichier: "vocab-02.js", libre: true },
        ] },
        { id: "voc-u03", titre: "3. Questions", description: "6 mots, 1 leçon. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u03-l01", titre: "ອັນໃດ, ຈັກຄົນ, ດົນປານໃດ…", fichier: "vocab-03.js", libre: true },
        ] },
        { id: "voc-u04", titre: "4. Nombres", description: "24 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u04-l01", titre: "ສູນ, ສິບເອັດ, ສິບສອງ…", fichier: "vocab-04.js", libre: true },
          { id: "voc-u04-l02", titre: "ສາມສິບ, ສີ່ສິບ, ຫ້າສິບ…", fichier: "vocab-04.js", libre: true },
        ] },
        { id: "voc-u05", titre: "5. Le temps", description: "38 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u05-l01", titre: "ວັນ, ເຊົ້ານີ້, ແລງນີ້…", fichier: "vocab-05.js", libre: true },
          { id: "voc-u05-l02", titre: "ກຸມພາ, ມີນາ, ເມສາ…", fichier: "vocab-05.js", libre: true },
          { id: "voc-u05-l03", titre: "ລະດູຝົນ, ລະດູແລ້ງ, ລະດູໜາວ…", fichier: "vocab-05.js", libre: true },
        ] },
        { id: "voc-u06", titre: "6. Personnes et famille", description: "27 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u06-l01", titre: "ຜູ້ຊາຍ, ຜູ້ຍິງ, ເດັກນ້ອຍ…", fichier: "vocab-06.js", libre: true },
          { id: "voc-u06-l02", titre: "ນ້າ, ພໍ່ແມ່, ພີ່ນ້ອງ…", fichier: "vocab-06.js", libre: true },
        ] },
        { id: "voc-u07", titre: "7. Corps et santé", description: "30 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u07-l01", titre: "ຮ່າງກາຍ, ຫູ, ດັງ…", fichier: "vocab-07.js", libre: true },
          { id: "voc-u07-l02", titre: "ຜິວໜັງ, ກະດູກ, ເລືອດ…", fichier: "vocab-07.js", libre: true },
        ] },
        { id: "voc-u08", titre: "8. Nourriture et boissons", description: "49 mots, 4 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u08-l01", titre: "ອາຫານເຊົ້າ, ອາຫານທ່ຽງ, ອາຫານແລງ…", fichier: "vocab-08.js", libre: true },
          { id: "voc-u08-l02", titre: "ຖົ່ວ, ມັນຝະລັ່ງ, ໝາກເລັ່ນ…", fichier: "vocab-08.js", libre: true },
          { id: "voc-u08-l03", titre: "ໝາກນາວ, ໝາກຫຸ່ງ, ໝາກໂປມ…", fichier: "vocab-08.js", libre: true },
          { id: "voc-u08-l04", titre: "ນ້ຳໝາກໄມ້, ນ້ຳກ້ອນ, ເຫຼົ້າ…", fichier: "vocab-08.js", libre: true },
        ] },
        { id: "voc-u09", titre: "9. Cuisine et table", description: "21 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u09-l01", titre: "ຈານ, ຖ້ວຍ, ຈອກ…", fichier: "vocab-09.js", libre: true },
          { id: "voc-u09-l02", titre: "ແຕງກິນ, ຕົ້ມ, ຂົ້ວ…", fichier: "vocab-09.js", libre: true },
        ] },
        { id: "voc-u10", titre: "10. Maison", description: "28 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u10-l01", titre: "ປະຕູ, ປ່ອງຢ້ຽມ, ຫຼັງຄາ…", fichier: "vocab-10.js", libre: true },
          { id: "voc-u10-l02", titre: "ຕູ້ເຢັນ, ພັດລົມ, ໄຟຟ້າ…", fichier: "vocab-10.js", libre: true },
        ] },
        { id: "voc-u11", titre: "11. Vêtements", description: "18 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u11-l01", titre: "ເຄື່ອງນຸ່ງ, ໂສ້ງ, ກະໂປ່ງ…", fichier: "vocab-11.js", libre: true },
          { id: "voc-u11-l02", titre: "ໂມງມື, ແຫວນ, ສາຍຄໍ…", fichier: "vocab-11.js", libre: true },
        ] },
        { id: "voc-u12", titre: "12. Couleurs", description: "12 mots, 1 leçon. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u12-l01", titre: "ສີແດງ, ສີຂາວ, ສີດຳ…", fichier: "vocab-12.js", libre: true },
        ] },
        { id: "voc-u13", titre: "13. La ville et les lieux", description: "26 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u13-l01", titre: "ເມືອງ, ນະຄອນຫຼວງ, ຖະໜົນ…", fichier: "vocab-13.js", libre: true },
          { id: "voc-u13-l02", titre: "ຫໍພິພິທະພັນ, ທາດຫຼວງ, ປະຕູໄຊ…", fichier: "vocab-13.js", libre: true },
        ] },
        { id: "voc-u14", titre: "14. Voyage et transports", description: "24 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u14-l01", titre: "ຍົນ, ລົດຈັກ, ລົດຖີບ…", fichier: "vocab-14.js", libre: true },
          { id: "voc-u14-l02", titre: "ຂັບລົດ, ຫຼົງທາງ, ແລກເງິນ…", fichier: "vocab-14.js", libre: true },
        ] },
        { id: "voc-u15", titre: "15. Nature et animaux", description: "40 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u15-l01", titre: "ຕາເວັນ, ດາວ, ຟ້າ…", fichier: "vocab-15.js", libre: true },
          { id: "voc-u15-l02", titre: "ຫີນ, ຊາຍ, ທົ່ງນາ…", fichier: "vocab-15.js", libre: true },
          { id: "voc-u15-l03", titre: "ລີງ, ເສືອ, ກົບ…", fichier: "vocab-15.js", libre: true },
        ] },
        { id: "voc-u16", titre: "16. École et travail", description: "31 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u16-l01", titre: "ຫ້ອງຮຽນ, ບົດຮຽນ, ສອບເສັງ…", fichier: "vocab-16.js", libre: true },
          { id: "voc-u16-l02", titre: "ຄຳຖາມ, ຄຳຕອບ, ວຽກ…", fichier: "vocab-16.js", libre: true },
          { id: "voc-u16-l03", titre: "ຊ່າງຕັດຜົມ, ແມ່ຄ້າ, ທະນາຍຄວາມ…", fichier: "vocab-16.js", libre: true },
        ] },
        { id: "voc-u17", titre: "17. Loisirs et culture", description: "22 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u17-l01", titre: "ກິລາ, ເຕະບານ, ດົນຕີ…", fichier: "vocab-17.js", libre: true },
          { id: "voc-u17-l02", titre: "ບຸນ, ບາສີ, ພະພຸດທະຮູບ…", fichier: "vocab-17.js", libre: true },
        ] },
        { id: "voc-u18", titre: "18. Verbes", description: "71 mots, 5 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u18-l01", titre: "ຢືນ, ວາງ, ຖື…", fichier: "vocab-18.js", libre: true },
          { id: "voc-u18-l02", titre: "ປູກ, ລ້ຽງ, ຂ້າ…", fichier: "vocab-18.js", libre: true },
          { id: "voc-u18-l03", titre: "ເກັບ, ໃຊ້, ເລືອກ…", fichier: "vocab-18.js", libre: true },
          { id: "voc-u18-l04", titre: "ອະທິບາຍ, ແປ, ສອນ…", fichier: "vocab-18.js", libre: true },
          { id: "voc-u18-l05", titre: "ໃຫ້ອະໄພ, ສັນຍາ, ຂີ້ຕົວະ…", fichier: "vocab-18.js", libre: true },
        ] },
        { id: "voc-u19", titre: "19. Adjectifs", description: "46 mots, 4 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u19-l01", titre: "ຍາວ, ສັ້ນ, ເຕ້ຍ…", fichier: "vocab-19.js", libre: true },
          { id: "voc-u19-l02", titre: "ໄວ, ແຂງ, ອ່ອນ…", fichier: "vocab-19.js", libre: true },
          { id: "voc-u19-l03", titre: "ດັງຫຼາຍ, ງຽບ, ຮັ່ງ…", fichier: "vocab-19.js", libre: true },
          { id: "voc-u19-l04", titre: "ໂງ່, ເກັ່ງ, ສຸພາບ…", fichier: "vocab-19.js", libre: true },
        ] },
        { id: "voc-u20", titre: "20. Émotions", description: "14 mots, 1 leçon. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u20-l01", titre: "ມີຄວາມສຸກ, ໃຈຮ້າຍ, ຕື່ນເຕັ້ນ…", fichier: "vocab-20.js", libre: true },
        ] },
        { id: "voc-u21", titre: "21. Mots outils", description: "38 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u21-l01", titre: "ໃນ, ນອກ, ເທິງ…", fichier: "vocab-21.js", libre: true },
          { id: "voc-u21-l02", titre: "ຫຼາຍ, ໜ້ອຍ, ໂພດ…", fichier: "vocab-21.js", libre: true },
          { id: "voc-u21-l03", titre: "ຕົວຢ່າງ, ແທ້, ແທ້ບໍ່…", fichier: "vocab-21.js", libre: true },
        ] },
        { id: "voc-u22", titre: "22. Achats", description: "19 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u22-l01", titre: "ຮ້ານຂາຍເຄື່ອງ, ລູກຄ້າ, ເງິນສົດ…", fichier: "vocab-22.js", libre: true },
          { id: "voc-u22-l02", titre: "ຟຣີ, ໂດລາ, ເອີໂຣ…", fichier: "vocab-22.js", libre: true },
        ] },
        { id: "voc-u23", titre: "23. Société et monde", description: "33 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u23-l01", titre: "ຊີວິດ, ສັງຄົມ, ກົດໝາຍ…", fichier: "vocab-23.js", libre: true },
          { id: "voc-u23-l02", titre: "ການຄ້າ, ກະສິກຳ, ອຸດສາຫະກຳ…", fichier: "vocab-23.js", libre: true },
          { id: "voc-u23-l03", titre: "ຄວາມຊົງຈຳ, ຄວາມຕາຍ, ຜົນ…", fichier: "vocab-23.js", libre: true },
        ] },
        { id: "voc-u24", titre: "24. Langage familier", description: "11 mots, 1 leçon. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u24-l01", titre: "ມ່ວນຫຼາຍ, ໂອ້ຍ, ໄປໃສມາ…", fichier: "vocab-24.js", libre: true },
        ] },
      ],
    },
    // </vocab>
  ],
});
})();
