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
          L("a2-u03-l02", "Compter tout : les classificateurs", true),
        ] },
        { id: "a2-u04", titre: "4. Relier les idées", description: "ເພາະ, ແຕ່, ຖ້າ.", lecons: [
          L("a2-u04-l01", "Relier les idées", true),
          L("a2-u04-l02", "Quand, avant, depuis, jusqu'à", true),
        ] },
        { id: "a2-u05", titre: "5. Le ton de la phrase", description: "ແດ່, ເດີ, ເນາະ, ເທາະ.", lecons: [
          L("a2-u05-l01", "Les petits mots de la conversation", true),
          L("a2-u05-l02", "Au téléphone et par message", true),
        ] },
        { id: "a2-u06", titre: "6. Au Laos", description: "Voyage et santé.", lecons: [
          L("a2-u06-l01", "En voyage", true),
          L("a2-u06-l02", "Chez le médecin", true),
        ] },
        { id: "a2-u07", titre: "7. Vivre et travailler", description: "Se loger, travailler.", lecons: [
          L("a2-u07-l01", "Se loger", true),
          L("a2-u07-l02", "Au travail", true),
        ] },
        { id: "a2-u08", titre: "8. Quantités", description: "Tout, rien, chacun, la plupart.", lecons: [
          L("a2-u08-l01", "Tout, chaque, rien, personne", true),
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
          L("b1-u03-l02", "Argumenter et nuancer", true),
        ] },
        { id: "b1-u04", titre: "4. Laotien et thaï", description: "Ressemblances, différences et faux amis.", lecons: [
          L("b1-u04-l01", "Laotien et thaï : les différences utiles", true),
        ] },
        { id: "b1-u05", titre: "5. Supposer et rapporter", description: "Hypothèses, regrets, paroles rapportées.", lecons: [
          L("b1-u05-l01", "Suppositions et regrets", true),
          L("b1-u05-l02", "Rapporter des paroles", true),
        ] },
        { id: "b1-u06", titre: "6. Préciser l'action", description: "Résultat et manière.", lecons: [
          L("b1-u06-l01", "Aller au bout de l'action", true),
          L("b1-u06-l02", "Dire comment : la manière", true),
        ] },
        { id: "b1-u07", titre: "7. Se raconter", description: "Sa vie, les fêtes et les traditions.", lecons: [
          L("b1-u07-l01", "Raconter sa vie", true),
          L("b1-u07-l02", "Fêtes et traditions", true),
        ] },
        { id: "b1-u08", titre: "8. Régler un problème", description: "Réclamer, déclarer, trouver une solution.", lecons: [
          L("b1-u08-l01", "Régler un problème", true),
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
        { id: "b2-u03", titre: "3. Débattre et comprendre la société", description: "Points de vue, école, travail.", lecons: [
          L("b2-u03-l01", "Débattre", true),
          L("b2-u03-l02", "École, travail, société", true),
        ] },
        { id: "b2-u04", titre: "4. Nature et économie", description: "Environnement, chiffres et prix.", lecons: [
          L("b2-u04-l01", "Nature et environnement", true),
          L("b2-u04-l02", "Économie et chiffres", true),
        ] },
        { id: "b2-u05", titre: "5. Démarches et langue parlée", description: "Papiers officiels, puis laotien parlé vite.", lecons: [
          L("b2-u05-l01", "Papiers et démarches", true),
          L("b2-u05-l02", "Le laotien de tous les jours, parlé vite", true),
        ] },
      ],
    },
    {
      id: "C1", titre: "Avancé",
      unites: [
        { id: "c1-u01", titre: "1. Les registres", description: "Courant, soutenu, langue des moines.", lecons: [
          L("c1-u01-l01", "Les registres", true),
          L("c1-u01-l02", "Écrire : du message à la lettre officielle", true),
        ] },
        { id: "c1-u02", titre: "2. Expressions", description: "Le cœur, ໃຈ, dans tous ses états.", lecons: [
          L("c1-u02-l01", "Expressions et images", true),
        ] },
        { id: "c1-u03", titre: "3. Parler en public et institutions", description: "Discours et vie politique.", lecons: [
          L("c1-u03-l01", "Prendre la parole en public", true),
          L("c1-u03-l02", "Institutions et politique", true),
        ] },
        { id: "c1-u04", titre: "4. Croyances et précision", description: "Bouddhisme, mot juste.", lecons: [
          L("c1-u04-l01", "Bouddhisme et croyances", true),
          L("c1-u04-l02", "Choisir le mot juste", true),
        ] },
        { id: "c1-u05", titre: "5. Proverbes", description: "La sagesse populaire.", lecons: [
          L("c1-u05-l01", "Proverbes et sagesse", true),
        ] },
      ],
    },
    {
      id: "C2", titre: "Maîtrise",
      unites: [
        { id: "c2-u01", titre: "1. Littérature", description: "Contes, épopée et chant.", lecons: [
          L("c2-u01-l01", "Lire et écouter la littérature", true),
          L("c2-u01-l02", "Lire un article entier", true),
        ] },
        { id: "c2-u02", titre: "2. Droit et poésie", description: "Contrats, images et chansons.", lecons: [
          L("c2-u02-l01", "Contrats et textes de loi", true),
          L("c2-u02-l02", "Images, poésie et chansons", true),
        ] },
        { id: "c2-u03", titre: "3. Penser en laotien", description: "Dire l'idée plutôt que les mots, puis le bilan.", lecons: [
          L("c2-u03-l01", "Penser en laotien", true),
          L("c2-u03-l02", "Bilan : tout mettre ensemble", true),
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
        { id: "voc-u25", titre: "25. Mots outils de l'écrit", description: "112 mots, 8 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u25-l01", titre: "ວ່າ, ສາມາດ, ຢ່າງ…", fichier: "vocab-25.js", libre: true },
          { id: "voc-u25-l02", titre: "ພາຍໃນ, ຄື, ສ່ວນ…", fichier: "vocab-25.js", libre: true },
          { id: "voc-u25-l03", titre: "ເທົ່ານັ້ນ, ເອງ, ສະນັ້ນ…", fichier: "vocab-25.js", libre: true },
          { id: "voc-u25-l04", titre: "ຫຼັງຈາກນັ້ນ, ຂ້ອນຂ້າງ, ຍິ່ງ…", fichier: "vocab-25.js", libre: true },
          { id: "voc-u25-l05", titre: "ກະທັນຫັນ, ດົນນານ, ຊຶ່ງ…", fichier: "vocab-25.js", libre: true },
          { id: "voc-u25-l06", titre: "ແຕ່ວ່າ, ວ່າດ້ວຍ, ໂດຍຜ່ານ…", fichier: "vocab-25.js", libre: true },
          { id: "voc-u25-l07", titre: "ຈົ່ງ, ປະຈຳ, ປະຈຳປີ…", fichier: "vocab-25.js", libre: true },
          { id: "voc-u25-l08", titre: "ບາງຢ່າງ, ຕໍ່ໜ້າ, ຕົ້ນຕໍ…", fichier: "vocab-25.js", libre: true },
        ] },
        { id: "voc-u26", titre: "26. Verbes 3", description: "105 mots, 7 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u26-l01", titre: "ຈັດ, ສະແດງ, ນຳໃຊ້…", fichier: "vocab-26.js", libre: true },
          { id: "voc-u26-l02", titre: "ປະກາດ, ຮຽກຮ້ອງ, ສະໜອງ…", fichier: "vocab-26.js", libre: true },
          { id: "voc-u26-l03", titre: "ຂະຫຍາຍ, ແລກປ່ຽນ, ຈັດການ…", fichier: "vocab-26.js", libre: true },
          { id: "voc-u26-l04", titre: "ຮັບຮູ້, ແຕກ, ຫັກ…", fichier: "vocab-26.js", libre: true },
          { id: "voc-u26-l05", titre: "ຕັດສິນ, ສັງເກດ, ຟື້ນຟູ…", fichier: "vocab-26.js", libre: true },
          { id: "voc-u26-l06", titre: "ຫົດ, ແລ່, ຈົ່ມ…", fichier: "vocab-26.js", libre: true },
          { id: "voc-u26-l07", titre: "ໂອນ, ຖອນ, ກູ້ຢືມ…", fichier: "vocab-26.js", libre: true },
        ] },
        { id: "voc-u27", titre: "27. Idées et notions", description: "72 mots, 5 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u27-l01", titre: "ສິ່ງ, ເລື່ອງ, ແບບ…", fichier: "vocab-27.js", libre: true },
          { id: "voc-u27-l02", titre: "ຄວາມສາມາດ, ມູນຄ່າ, ຄຸນຄ່າ…", fichier: "vocab-27.js", libre: true },
          { id: "voc-u27-l03", titre: "ປະສິດທິພາບ, ລາຍລະອຽດ, ຄວາມຮູ້…", fichier: "vocab-27.js", libre: true },
          { id: "voc-u27-l04", titre: "ຄວາມພະຍາຍາມ, ຄວາມເຂົ້າໃຈ, ຄວາມຮັບຜິດຊອບ…", fichier: "vocab-27.js", libre: true },
          { id: "voc-u27-l05", titre: "ຄວາມຜິດ, ຄວາມລັບ, ຄວາມກ້າວໜ້າ…", fichier: "vocab-27.js", libre: true },
        ] },
        { id: "voc-u28", titre: "28. Personnes et rôles", description: "56 mots, 4 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u28-l01", titre: "ຜູ້, ນາງ, ທ້າວ…", fichier: "vocab-28.js", libre: true },
          { id: "voc-u28-l02", titre: "ຜູ້ຈັດການ, ຜູ້ອຳນວຍການ, ເລຂາ…", fichier: "vocab-28.js", libre: true },
          { id: "voc-u28-l03", titre: "ຍາມ, ຊ່າງໄຟ, ຊ່າງແປງລົດ…", fichier: "vocab-28.js", libre: true },
          { id: "voc-u28-l04", titre: "ຍິງສາວ, ເຈົ້າບ່າວ, ເຈົ້າສາວ…", fichier: "vocab-28.js", libre: true },
        ] },
        { id: "voc-u29", titre: "29. Santé et médecine", description: "53 mots, 4 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u29-l01", titre: "ໂຣກ, ອາການ, ເຊື້ອພະຍາດ…", fichier: "vocab-29.js", libre: true },
          { id: "voc-u29-l02", titre: "ໄຂ້ຍຸງ, ໄຂ້ເລືອດອອກ, ເບົາຫວານ…", fichier: "vocab-29.js", libre: true },
          { id: "voc-u29-l03", titre: "ຄາງກະໄຕ, ຄາງ, ແກ້ມ…", fichier: "vocab-29.js", libre: true },
          { id: "voc-u29-l04", titre: "ບວມ, ໝົດສະຕິ, ອ່ອນເພຍ…", fichier: "vocab-29.js", libre: true },
        ] },
        { id: "voc-u30", titre: "30. À table", description: "67 mots, 5 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u30-l01", titre: "ເຂົ້າປຽກ, ເຂົ້າຂົ້ວ, ເຂົ້າປຽກເສັ້ນ…", fichier: "vocab-30.js", libre: true },
          { id: "voc-u30-l02", titre: "ຂ່າ, ຂີງ, ໃບຂີ້ຫູດ…", fichier: "vocab-30.js", libre: true },
          { id: "voc-u30-l03", titre: "ໄຂ່ຈືນ, ໄຂ່ດາວ, ໄຂ່ຕົ້ມ…", fichier: "vocab-30.js", libre: true },
          { id: "voc-u30-l04", titre: "ລິ້ນຈີ່, ໝາກສີດາ, ອະງຸ່ນ…", fichier: "vocab-30.js", libre: true },
          { id: "voc-u30-l05", titre: "ຈືດ, ຝາດ, ຫອມ…", fichier: "vocab-30.js", libre: true },
        ] },
        { id: "voc-u31", titre: "31. Maison et objets", description: "52 mots, 4 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u31-l01", titre: "ອຸປະກອນ, ເຄື່ອງມື, ເຄື່ອງໃຊ້…", fichier: "vocab-31.js", libre: true },
          { id: "voc-u31-l02", titre: "ກະຕ່າ, ກ່ອງ, ຂວດ…", fichier: "vocab-31.js", libre: true },
          { id: "voc-u31-l03", titre: "ປັກສຽບ, ກະດານ, ກະຈົກ…", fichier: "vocab-31.js", libre: true },
          { id: "voc-u31-l04", titre: "ເຕົາລີດ, ລີດຜ້າ, ແປງຖູແຂ້ວ…", fichier: "vocab-31.js", libre: true },
        ] },
        { id: "voc-u32", titre: "32. Ville, transports, téléphone", description: "52 mots, 4 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u32-l01", titre: "ຖະໜົນໃຫຍ່, ຮ່ອມ, ວົງວຽນ…", fichier: "vocab-32.js", libre: true },
          { id: "voc-u32-l02", titre: "ໝວກກັນກະທົບ, ຢາງລົດ, ຢາງແຕກ…", fichier: "vocab-32.js", libre: true },
          { id: "voc-u32-l03", titre: "ຮ້ານຕັດຜົມ, ໂຮງຮູບເງົາ, ສະໜາມກິລາ…", fichier: "vocab-32.js", libre: true },
          { id: "voc-u32-l04", titre: "ໜ້າຈໍ, ສາຍສາກ, ສາກໄຟ…", fichier: "vocab-32.js", libre: true },
        ] },
        { id: "voc-u33", titre: "33. Nature, temps, animaux", description: "68 mots, 5 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u33-l01", titre: "ໂລກຮ້ອນ, ອຸນຫະພູມ, ອົງສາ…", fichier: "vocab-33.js", libre: true },
          { id: "voc-u33-l02", titre: "ຖ້ຳ, ຫ້ວຍ, ທະເລສາບ…", fichier: "vocab-33.js", libre: true },
          { id: "voc-u33-l03", titre: "ແກ່ນ, ໜາມ, ໄມ້ສັກ…", fichier: "vocab-33.js", libre: true },
          { id: "voc-u33-l04", titre: "ນົກເຂົາ, ນົກເຄົ້າ, ກາ…", fichier: "vocab-33.js", libre: true },
          { id: "voc-u33-l05", titre: "ແມງວັນ, ແມງກະເບື້ອ, ແມງສາບ…", fichier: "vocab-33.js", libre: true },
        ] },
        { id: "voc-u34", titre: "34. Études et savoir", description: "42 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u34-l01", titre: "ວິຊາ, ວິຊາຄະນິດສາດ, ເຄມີ…", fichier: "vocab-34.js", libre: true },
          { id: "voc-u34-l02", titre: "ສະກົດ, ບົດຝຶກຫັດ, ວຽກບ້ານ…", fichier: "vocab-34.js", libre: true },
          { id: "voc-u34-l03", titre: "ໄມ້ບັນທັດ, ແຕ້ມ, ຄັດລອກ…", fichier: "vocab-34.js", libre: true },
        ] },
        { id: "voc-u35", titre: "35. Argent et travail", description: "43 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u35-l01", titre: "ງານ, ວຽກງານ, ໜ້າວຽກ…", fichier: "vocab-35.js", libre: true },
          { id: "voc-u35-l02", titre: "ທຶນ, ລົງທຶນ, ຂາດທຶນ…", fichier: "vocab-35.js", libre: true },
          { id: "voc-u35-l03", titre: "ສາງ, ຂົນສົ່ງ, ການບໍລິການ…", fichier: "vocab-35.js", libre: true },
        ] },
        { id: "voc-u36", titre: "36. Actualité et État", description: "50 mots, 4 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u36-l01", titre: "ສະຫະລັດ, ແຫ່ງຊາດ, ສາກົນ…", fichier: "vocab-36.js", libre: true },
          { id: "voc-u36-l02", titre: "ລະເບີດ, ລະເບີດບໍ່ທັນແຕກ, ຄວາມສະຫງົບ…", fichier: "vocab-36.js", libre: true },
          { id: "voc-u36-l03", titre: "ອາຊຽນ, ປະເທດເພື່ອນບ້ານ, ປະຊາກອນ…", fichier: "vocab-36.js", libre: true },
          { id: "voc-u36-l04", titre: "ຈັບກຸມ, ນັກໂທດ, ຍຸຕິທຳ…", fichier: "vocab-36.js", libre: true },
        ] },
        { id: "voc-u37", titre: "37. Pays et lieux du Laos", description: "38 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u37-l01", titre: "ຫຼວງພະບາງ, ວັງວຽງ, ສະຫວັນນະເຂດ…", fichier: "vocab-37.js", libre: true },
          { id: "voc-u37-l02", titre: "ບໍລິຄຳໄຊ, ສາລະວັນ, ເຊກອງ…", fichier: "vocab-37.js", libre: true },
          { id: "voc-u37-l03", titre: "ອີຕາລີ, ສະເປນ, ລັດເຊຍ…", fichier: "vocab-37.js", libre: true },
        ] },
        { id: "voc-u38", titre: "38. Adjectifs, qualités et défauts", description: "62 mots, 5 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u38-l01", titre: "ສະດວກ, ສະດວກສະບາຍ, ຊັດເຈນ…", fichier: "vocab-38.js", libre: true },
          { id: "voc-u38-l02", titre: "ສັບສົນ, ຮຸນແຮງ, ຮ້າຍແຮງ…", fichier: "vocab-38.js", libre: true },
          { id: "voc-u38-l03", titre: "ນິຍົມ, ສວຍງາມ, ໜ້າຮັກ…", fichier: "vocab-38.js", libre: true },
          { id: "voc-u38-l04", titre: "ມື່ນ, ໜຽວ, ຂຸ່ນ…", fichier: "vocab-38.js", libre: true },
          { id: "voc-u38-l05", titre: "ເບີກບານ, ຕະຫຼົກ, ອົບອຸ່ນ…", fichier: "vocab-38.js", libre: true },
        ] },
        { id: "voc-u39", titre: "39. Émotions et relations", description: "37 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u39-l01", titre: "ຄວາມສຸກ, ຄວາມທຸກ, ຄວາມໂກດ…", fichier: "vocab-39.js", libre: true },
          { id: "voc-u39-l02", titre: "ອົກຫັກ, ຕົກຫຼຸມຮັກ, ເລີກກັນ…", fichier: "vocab-39.js", libre: true },
          { id: "voc-u39-l03", titre: "ນິນທາ, ເຍາະເຍີ້ຍ, ເຄົາລົບ…", fichier: "vocab-39.js", libre: true },
        ] },
        { id: "voc-u40", titre: "40. Sport, arts, loisirs", description: "36 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u40-l01", titre: "ບານເຕະ, ບານບ້ວງ, ບານສົ່ງ…", fichier: "vocab-40.js", libre: true },
          { id: "voc-u40-l02", titre: "ເສຍໄຊ, ຫຼຽນຄຳ, ກີຕ້າ…", fichier: "vocab-40.js", libre: true },
          { id: "voc-u40-l03", titre: "ລະຄອນ, ນະວະນິຍາຍ, ກາຕູນ…", fichier: "vocab-40.js", libre: true },
        ] },
        { id: "voc-u41", titre: "41. Quantités, temps, repères", description: "47 mots, 4 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u41-l01", titre: "ຊຸມປີ, ທົດສະວັດ, ເຄິ່ງປີ…", fichier: "vocab-41.js", libre: true },
          { id: "voc-u41-l02", titre: "ທ່ຽງຄືນ, ຕອນກາງເວັນ, ຮຸ່ງເຊົ້າ…", fichier: "vocab-41.js", libre: true },
          { id: "voc-u41-l03", titre: "ໜ້ອຍກວ່າ, ເກີນໄປ, ເທົ່າກັນ…", fichier: "vocab-41.js", libre: true },
          { id: "voc-u41-l04", titre: "ທາງໜ້າ, ທາງຫຼັງ, ທາງນອກ…", fichier: "vocab-41.js", libre: true },
        ] },
        { id: "voc-u42", titre: "42. Verbes de l'actualité et du travail", description: "65 mots, 5 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u42-l01", titre: "ຮັບປະກັນ, ກວດກາ, ຮັກສາ…", fichier: "vocab-42.js", libre: true },
          { id: "voc-u42-l02", titre: "ປະຕິບັດຕາມ, ເຜີຍແຜ່, ປົກປ້ອງ…", fichier: "vocab-42.js", libre: true },
          { id: "voc-u42-l03", titre: "ກວດສອບ, ຊີ້ນຳ, ເນັ້ນ…", fichier: "vocab-42.js", libre: true },
          { id: "voc-u42-l04", titre: "ທ້າທາຍ, ລົບ, ບວກ…", fichier: "vocab-42.js", libre: true },
          { id: "voc-u42-l05", titre: "ຄາດຄະເນ, ຄັດເລືອກ, ຍົກລະດັບ…", fichier: "vocab-42.js", libre: true },
        ] },
        { id: "voc-u43", titre: "43. Noms de l'actualité et du travail", description: "86 mots, 6 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u43-l01", titre: "ການຈັດຕັ້ງ, ພາກສ່ວນ, ພາກພື້ນ…", fichier: "vocab-43.js", libre: true },
          { id: "voc-u43-l02", titre: "ການສື່ສານ, ການກໍ່ສ້າງ, ການປົກຄອງ…", fichier: "vocab-43.js", libre: true },
          { id: "voc-u43-l03", titre: "ລາຍຊື່, ເນື້ອຫາ, ເນື້ອໃນ…", fichier: "vocab-43.js", libre: true },
          { id: "voc-u43-l04", titre: "ອັນດັບ, ຊະນິດ, ຍຸກ…", fichier: "vocab-43.js", libre: true },
          { id: "voc-u43-l05", titre: "ຜິວ, ຄວາມຮູ້ສຶກ, ຄວາມຍາກຈົນ…", fichier: "vocab-43.js", libre: true },
          { id: "voc-u43-l06", titre: "ເອກະຊົນ, ເຕັກໂນໂລຢີ, ເຕັກນິກ…", fichier: "vocab-43.js", libre: true },
        ] },
        { id: "voc-u44", titre: "44. Mots de liaison", description: "69 mots, 5 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u44-l01", titre: "ກໍ່, ເລີຍ, ຄັ້ງນີ້…", fichier: "vocab-44.js", libre: true },
          { id: "voc-u44-l02", titre: "ໃນຖານະ, ເຊັ່ນກັນ, ຂະນະທີ່…", fichier: "vocab-44.js", libre: true },
          { id: "voc-u44-l03", titre: "ຢ່າງເຕັມທີ່, ໃນເວລາດຽວກັນ, ຈົນກວ່າ…", fichier: "vocab-44.js", libre: true },
          { id: "voc-u44-l04", titre: "ຖ້າວ່າ, ຕະຫຼອດໄປ, ໂດຍທົ່ວໄປແລ້ວ…", fichier: "vocab-44.js", libre: true },
          { id: "voc-u44-l05", titre: "ໃນໄລຍະນີ້, ເຊິ່ງກັນແລະກັນ, ລຸນຫຼັງ…", fichier: "vocab-44.js", libre: true },
        ] },
        { id: "voc-u45", titre: "45. Temps, quantités, mesures", description: "63 mots, 5 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u45-l01", titre: "ທີ, ວານນີ້, ບໍ່ດົນ…", fichier: "vocab-45.js", libre: true },
          { id: "voc-u45-l02", titre: "ສັບປະດາ, ທຸກເວລາ, ເດືອນມີນາ…", fichier: "vocab-45.js", libre: true },
          { id: "voc-u45-l03", titre: "ງວດ, ເທື່ອທຳອິດ, ປີກາຍນີ້…", fichier: "vocab-45.js", libre: true },
          { id: "voc-u45-l04", titre: "ເດືອນນີ້, ມື້ໜຶ່ງ, ສອງຄັ້ງ…", fichier: "vocab-45.js", libre: true },
          { id: "voc-u45-l05", titre: "ໄມ, ນ້ອຍກວ່າ, ໂຕເລກ…", fichier: "vocab-45.js", libre: true },
        ] },
        { id: "voc-u46", titre: "46. Métiers, famille et société", description: "54 mots, 4 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u46-l01", titre: "ນັກ, ສາວ, ເດັກ…", fichier: "vocab-46.js", libre: true },
          { id: "voc-u46-l02", titre: "ຜູ້ອ່ານ, ຜູ້ອື່ນ, ເຍົາວະຊົນ…", fichier: "vocab-46.js", libre: true },
          { id: "voc-u46-l03", titre: "ຜູ້ພິພາກສາ, ຜົວເມຍ, ຄູສອນ…", fichier: "vocab-46.js", libre: true },
          { id: "voc-u46-l04", titre: "ຜູ້ອອກແບບ, ເຊື້ອສາຍ, ຄົວເຮືອນ…", fichier: "vocab-46.js", libre: true },
        ] },
        { id: "voc-u47", titre: "47. Corps, maladies et soins", description: "41 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u47-l01", titre: "ຕົວ, ຕົນ, ວິດ…", fichier: "vocab-47.js", libre: true },
          { id: "voc-u47-l02", titre: "ໃບໜ້າ, ນິ້ວ, ບິດ…", fichier: "vocab-47.js", libre: true },
          { id: "voc-u47-l03", titre: "ສະຕິ, ບາດເຈັບ, ບັນເທົາ…", fichier: "vocab-47.js", libre: true },
        ] },
        { id: "voc-u48", titre: "48. Nature, plantes et animaux", description: "56 mots, 4 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u48-l01", titre: "ຈັນ, ທາດ, ໂລຫະ…", fichier: "vocab-48.js", libre: true },
          { id: "voc-u48-l02", titre: "ຝຸ່ນ, ແລນ, ຟອງ…", fichier: "vocab-48.js", libre: true },
          { id: "voc-u48-l03", titre: "ຂຸມ, ແຮ່, ແຜ່ນດິນ…", fichier: "vocab-48.js", libre: true },
          { id: "voc-u48-l04", titre: "ສຸວັນ, ແສງແດດ, ເກັດ…", fichier: "vocab-48.js", libre: true },
        ] },
        { id: "voc-u49", titre: "49. Objets, outils et matières", description: "52 mots, 4 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u49-l01", titre: "ເຄື່ອງ, ພາບ, ຈໍ…", fichier: "vocab-49.js", libre: true },
          { id: "voc-u49-l02", titre: "ພາຫະນະ, ຂັນ, ໂສ້…", fichier: "vocab-49.js", libre: true },
          { id: "voc-u49-l03", titre: "ເສື້ອຜ້າ, ຄົວ, ຍານ…", fichier: "vocab-49.js", libre: true },
          { id: "voc-u49-l04", titre: "ລູກປືນ, ຄີມ, ເຮືອນຄົວ…", fichier: "vocab-49.js", libre: true },
        ] },
        { id: "voc-u50", titre: "50. Cuisine, plats et ingrédients", description: "25 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u50-l01", titre: "ໂຄ, ໝາກ, ເຄື່ອງດື່ມ…", fichier: "vocab-50.js", libre: true },
          { id: "voc-u50-l02", titre: "ກິນເຂົ້າ, ບໍລິໂພກ, ດອງ…", fichier: "vocab-50.js", libre: true },
        ] },
        { id: "voc-u51", titre: "51. Gestes et actions", description: "120 mots, 8 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u51-l01", titre: "ຍິງ, ເຂົ້າໄປ, ຮັດ…", fichier: "vocab-51.js", libre: true },
          { id: "voc-u51-l02", titre: "ຖ່າຍ, ໄລ່, ທັບ…", fichier: "vocab-51.js", libre: true },
          { id: "voc-u51-l03", titre: "ລິນ, ຢ້ຽມ, ລອດ…", fichier: "vocab-51.js", libre: true },
          { id: "voc-u51-l04", titre: "ຊັດ, ຊິງ, ເຄື່ອນ…", fichier: "vocab-51.js", libre: true },
          { id: "voc-u51-l05", titre: "ດູດ, ຝັງ, ລີ້…", fichier: "vocab-51.js", libre: true },
          { id: "voc-u51-l06", titre: "ຈູດ, ທົນ, ຖອຍ…", fichier: "vocab-51.js", libre: true },
          { id: "voc-u51-l07", titre: "ຄືນມາ, ໂຄ້ງ, ລຽນ…", fichier: "vocab-51.js", libre: true },
          { id: "voc-u51-l08", titre: "ປິ່ນ, ປຸກ, ຂັງ…", fichier: "vocab-51.js", libre: true },
        ] },
        { id: "voc-u52", titre: "52. Verbes d'idées et de parole", description: "77 mots, 6 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u52-l01", titre: "ຈຳ, ຮູ້ວ່າ, ເວົ້າວ່າ…", fichier: "vocab-52.js", libre: true },
          { id: "voc-u52-l02", titre: "ທ່ອງ, ເວົ້າເຖິງ, ຄືບໜ້າ…", fichier: "vocab-52.js", libre: true },
          { id: "voc-u52-l03", titre: "ປະທັບໃຈ, ຮ້ອງຂໍ, ຄັດ…", fichier: "vocab-52.js", libre: true },
          { id: "voc-u52-l04", titre: "ສອບຖາມ, ເວັ້ນ, ສະແດງຄວາມຂອບໃຈ…", fichier: "vocab-52.js", libre: true },
          { id: "voc-u52-l05", titre: "ແປວ່າ, ຕ້ອງຕິ, ບັນຍາຍ…", fichier: "vocab-52.js", libre: true },
          { id: "voc-u52-l06", titre: "ປາດຖະໜາ, ບອກໃຫ້, ສອບ…", fichier: "vocab-52.js", libre: true },
        ] },
        { id: "voc-u53", titre: "53. Verbes du travail et de la société", description: "177 mots, 12 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u53-l01", titre: "ປະ, ວ່າການ, ມາເປັນ…", fichier: "vocab-53.js", libre: true },
          { id: "voc-u53-l02", titre: "ຄ້າ, ແນໃສ່, ເຮັດໃຫ້ເກີດ…", fichier: "vocab-53.js", libre: true },
          { id: "voc-u53-l03", titre: "ນັດ, ຄົ້ນພົບ, ເປັນປະທານ…", fichier: "vocab-53.js", libre: true },
          { id: "voc-u53-l04", titre: "ບຳລຸງ, ປ່ອຍໃຫ້, ໂຮມ…", fichier: "vocab-53.js", libre: true },
          { id: "voc-u53-l05", titre: "ກຽມພ້ອມ, ລະດົມ, ເຂົ້າກັນ…", fichier: "vocab-53.js", libre: true },
          { id: "voc-u53-l06", titre: "ປະສານ, ຍົກໃຫ້, ຖືກຈັບ…", fichier: "vocab-53.js", libre: true },
          { id: "voc-u53-l07", titre: "ປ້ອງກັນປະເທດ, ຍື່ນ, ຖ່າຍທອດ…", fichier: "vocab-53.js", libre: true },
          { id: "voc-u53-l08", titre: "ຝາກເງິນ, ຢຸດການ, ຊື້ຂາຍ…", fichier: "vocab-53.js", libre: true },
          { id: "voc-u53-l09", titre: "ກັກ, ຮັກສາຄວາມປອດໄພ, ລົງມື…", fichier: "vocab-53.js", libre: true },
          { id: "voc-u53-l10", titre: "ປະຕິຮູບ, ໄວ້ວາງໃຈ, ບູຊາ…", fichier: "vocab-53.js", libre: true },
          { id: "voc-u53-l11", titre: "ຈຳຄຸກ, ບັນລຸຜົນ, ຊ່ວຍກັນ…", fichier: "vocab-53.js", libre: true },
          { id: "voc-u53-l12", titre: "ຊ່ວຍເຮັດ, ສົ່ງສິນຄ້າ, ເກັບກ່ຽວ…", fichier: "vocab-53.js", libre: true },
        ] },
        { id: "voc-u54", titre: "54. État, loi et justice", description: "83 mots, 6 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u54-l01", titre: "ລັດ, ຮອງ, ການນຳ…", fichier: "vocab-54.js", libre: true },
          { id: "voc-u54-l02", titre: "ກອງບັນຊາການ, ການຕ່າງປະເທດ, ສາທາລະນະລັດ…", fichier: "vocab-54.js", libre: true },
          { id: "voc-u54-l03", titre: "ດ້ານການເມືອງ, ຮອງນາຍົກລັດຖະມົນຕີ, ນາຍົກ…", fichier: "vocab-54.js", libre: true },
          { id: "voc-u54-l04", titre: "ພະນະທ່ານ, ສຶກສາທິການ, ໄອຍະການ…", fichier: "vocab-54.js", libre: true },
          { id: "voc-u54-l05", titre: "ກະສັດ, ຈັງຫວັດ, ຣາຊະອານາຈັກ…", fichier: "vocab-54.js", libre: true },
          { id: "voc-u54-l06", titre: "ພິທີການ, ຄຳຕັດສິນ, ຄະນະລັດຖະບານ…", fichier: "vocab-54.js", libre: true },
        ] },
        { id: "voc-u55", titre: "55. Commerce, argent et entreprise", description: "25 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u55-l01", titre: "ບໍລິການ, ຄ່າ, ມູນ…", fichier: "vocab-55.js", libre: true },
          { id: "voc-u55-l02", titre: "ມູນນິທິ, ຕົ້ນທຶນ, ເຊັກ…", fichier: "vocab-55.js", libre: true },
        ] },
        { id: "voc-u56", titre: "56. Science, technique et informatique", description: "33 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u56-l01", titre: "ສະຖິຕິ, ວົງຈອນ, ວິຊາສະເພາະ…", fichier: "vocab-56.js", libre: true },
          { id: "voc-u56-l02", titre: "ອະນຸພາກ, ຈະຫຼວດ, ດັດຊະນີ…", fichier: "vocab-56.js", libre: true },
          { id: "voc-u56-l03", titre: "ການປັບປຸງ, ການປະຕິບັດ, ການຂົນສົ່ງ…", fichier: "vocab-56.js", libre: true },
        ] },
        { id: "voc-u57", titre: "57. Études, langue et écriture", description: "23 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u57-l01", titre: "ສຶກສາ, ການສະແດງ, ແນວທາງ…", fichier: "vocab-57.js", libre: true },
          { id: "voc-u57-l02", titre: "ກະທູ້, ແມ່ບົດ, ຂໍ້ສັງເກດ…", fichier: "vocab-57.js", libre: true },
        ] },
        { id: "voc-u58", titre: "58. Arts, médias et sport", description: "8 mots, 1 leçon. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u58-l01", titre: "ກີລາ, ໂຄສົກ, ບັນນາທິການ…", fichier: "vocab-58.js", libre: true },
        ] },
        { id: "voc-u59", titre: "59. Religion et traditions", description: "25 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u59-l01", titre: "ພະ, ສະຫວັນ, ຈິດ…", fichier: "vocab-59.js", libre: true },
          { id: "voc-u59-l02", titre: "ມານ, ເທວະດາ, ສະມາທິ…", fichier: "vocab-59.js", libre: true },
        ] },
        { id: "voc-u60", titre: "60. Villes, lieux et transports", description: "45 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u60-l01", titre: "ພາກ, ວາ, ໃຕ້…", fichier: "vocab-60.js", libre: true },
          { id: "voc-u60-l02", titre: "ຖ້ຽວ, ພື້ນເມືອງ, ບ້ານນາ…", fichier: "vocab-60.js", libre: true },
          { id: "voc-u60-l03", titre: "ປາຍທາງ, ຄຸ້ມ, ບ່ອນເຮັດວຽກ…", fichier: "vocab-60.js", libre: true },
        ] },
        { id: "voc-u61", titre: "61. Qualités et défauts", description: "69 mots, 5 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u61-l01", titre: "ຈິງ, ສຸດ, ຈົນ…", fichier: "vocab-61.js", libre: true },
          { id: "voc-u61-l02", titre: "ບໍ່ຖືກ, ຈະແຈ້ງ, ໝັ້ນ…", fichier: "vocab-61.js", libre: true },
          { id: "voc-u61-l03", titre: "ທຸກຍາກ, ດັ້ງເດີມ, ປະເສີດ…", fichier: "vocab-61.js", libre: true },
          { id: "voc-u61-l04", titre: "ຄົງທີ່, ຊັ້ນສູງ, ຂຽວ…", fichier: "vocab-61.js", libre: true },
          { id: "voc-u61-l05", titre: "ໝັ່ນ, ເຂັ້ມ, ວິສາມັນ…", fichier: "vocab-61.js", libre: true },
        ] },
        { id: "voc-u62", titre: "62. Sentiments et caractère", description: "23 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u62-l01", titre: "ຄວາມເຂັ້ມແຂງ, ຄວາມເສຍຫາຍ, ຄວາມຈຳເປັນ…", fichier: "vocab-62.js", libre: true },
          { id: "voc-u62-l02", titre: "ເຄາະຮ້າຍ, ຍິນດີ, ເພີດເພີນ…", fichier: "vocab-62.js", libre: true },
        ] },
        { id: "voc-u63", titre: "63. Expressions utiles", description: "41 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u63-l01", titre: "ບໍ່ມີ, ບໍ່ໄດ້, ຍັງມີ…", fichier: "vocab-63.js", libre: true },
          { id: "voc-u63-l02", titre: "ບໍ່ແມ່ນ, ດີທີ່ສຸດ, ກໍ່ໄດ້…", fichier: "vocab-63.js", libre: true },
          { id: "voc-u63-l03", titre: "ແນວນີ້, ແນວນັ້ນ, ໂຕນີ້…", fichier: "vocab-63.js", libre: true },
        ] },
        { id: "voc-u64", titre: "64. Guerre, sécurité, urgences", description: "12 mots, 1 leçon. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u64-l01", titre: "ໂທດ, ໄຟໄໝ້, ຮ່ອງຮອຍ…", fichier: "vocab-64.js", libre: true },
        ] },
        { id: "voc-u65", titre: "65. Mots de liaison : niveau 2", description: "59 mots, 4 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u65-l01", titre: "ເຖິງຈະ, ແມ້ແຕ່, ສົມມຸດວ່າ…", fichier: "vocab-65.js", libre: true },
          { id: "voc-u65-l02", titre: "ແລ້ວຈຶ່ງ, ໂດຍຕະຫຼອດ, ເກືອບບໍ່…", fichier: "vocab-65.js", libre: true },
          { id: "voc-u65-l03", titre: "ສ່ວນວ່າ, ກໍ່ເລີຍ, ຊຶ່ງໃນນັ້ນ…", fichier: "vocab-65.js", libre: true },
          { id: "voc-u65-l04", titre: "ເປັນເຫດໃຫ້, ນັບແຕ່ນັ້ນມາ, ໂດຍຕົງ…", fichier: "vocab-65.js", libre: true },
        ] },
        { id: "voc-u66", titre: "66. Temps, quantités, mesures : niveau 2", description: "61 mots, 5 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u66-l01", titre: "ເດືອນທີ່ຜ່ານມາ, ທ່ຽງ, ຄັ້ງຫຼ້າສຸດ…", fichier: "vocab-66.js", libre: true },
          { id: "voc-u66-l02", titre: "ລາຍວັນ, ຕອນທຳອິດ, ຄ່ຳຄືນ…", fichier: "vocab-66.js", libre: true },
          { id: "voc-u66-l03", titre: "ບາງເວລາ, ສອງສາມຊົ່ວໂມງ, ເທົ່ານີ້…", fichier: "vocab-66.js", libre: true },
          { id: "voc-u66-l04", titre: "ເມື່ອນັ້ນ, ທຸກເທື່ອ, ທຸກປີ…", fichier: "vocab-66.js", libre: true },
          { id: "voc-u66-l05", titre: "ນ້ອຍທີ່ສຸດ, ຄືບ, ຊັ່ງ…", fichier: "vocab-66.js", libre: true },
        ] },
        { id: "voc-u67", titre: "67. Métiers, famille et société : niveau 2", description: "90 mots, 6 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u67-l01", titre: "ນານາຊາດ, ລູກນ້ອຍ, ປະທານຮ່ວມ…", fichier: "vocab-67.js", libre: true },
          { id: "voc-u67-l02", titre: "ນາງເອກ, ສາດສະດາຈານ, ຜູ້ມີອຳນາດ…", fichier: "vocab-67.js", libre: true },
          { id: "voc-u67-l03", titre: "ຊາວຕ່າງປະເທດ, ຊົນຊາດ, ຜູ້ຮັບຜິດຊອບ…", fichier: "vocab-67.js", libre: true },
          { id: "voc-u67-l04", titre: "ນັກມວຍ, ນັກສືບ, ຜູ້ຕ້ອງຫາ…", fichier: "vocab-67.js", libre: true },
          { id: "voc-u67-l05", titre: "ຜູ້ປະຕິບັດ, ເຈົ້າຍິງ, ຊູ້…", fichier: "vocab-67.js", libre: true },
          { id: "voc-u67-l06", titre: "ລູກສິດ, ລູກນ້ອງ, ຜູ້ດູແລ…", fichier: "vocab-67.js", libre: true },
        ] },
        { id: "voc-u68", titre: "68. Corps, maladies et soins : niveau 2", description: "60 mots, 4 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u68-l01", titre: "ເນື້ອໜັງ, ກັນຊາ, ຍ່ຽວ…", fichier: "vocab-68.js", libre: true },
          { id: "voc-u68-l02", titre: "ດາກ, ກະດູກສັນຫຼັງ, ເສັ້ນປະສາດ…", fichier: "vocab-68.js", libre: true },
          { id: "voc-u68-l03", titre: "ເຂົ່າ, ໄຂ້ຫວັດ, ໄຂ້ຫວັດໃຫຍ່…", fichier: "vocab-68.js", libre: true },
          { id: "voc-u68-l04", titre: "ເຈັບເປັນ, ມືນເມົາ, ນອນບໍ່ຫຼັບ…", fichier: "vocab-68.js", libre: true },
        ] },
        { id: "voc-u69", titre: "69. Nature, plantes et animaux : niveau 2", description: "65 mots, 5 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u69-l01", titre: "ມະຫາສະໝຸດ, ຝ້າຍ, ພະຈັນ…", fichier: "vocab-69.js", libre: true },
          { id: "voc-u69-l02", titre: "ແສງອາທິດ, ດວງອາທິດ, ຟານ…", fichier: "vocab-69.js", libre: true },
          { id: "voc-u69-l03", titre: "ສາຍນ້ຳ, ນາກ, ຮ່ອມພູ…", fichier: "vocab-69.js", libre: true },
          { id: "voc-u69-l04", titre: "ກຸຫຼາບ, ດວງດາວ, ແສງໄຟ…", fichier: "vocab-69.js", libre: true },
          { id: "voc-u69-l05", titre: "ລິ່ນ, ບົວທອງ, ແສງຈັນ…", fichier: "vocab-69.js", libre: true },
        ] },
        { id: "voc-u70", titre: "70. Objets, outils et matières : niveau 2", description: "69 mots, 5 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u70-l01", titre: "ຕັງ, ຮົ້ວ, ໄພ້…", fichier: "vocab-70.js", libre: true },
          { id: "voc-u70-l02", titre: "ຕຽງນອນ, ຄຸ, ຮູບຖ່າຍ…", fichier: "vocab-70.js", libre: true },
          { id: "voc-u70-l03", titre: "ຖາດ, ຕຸ້ມຫູ, ທະນູ…", fichier: "vocab-70.js", libre: true },
          { id: "voc-u70-l04", titre: "ທ່ອນໄມ້, ຄ້ອງ, ເຄື່ອງຊັກຜ້າ…", fichier: "vocab-70.js", libre: true },
          { id: "voc-u70-l05", titre: "ສາຍໄຟຟ້າ, ຟິວ, ເຂົ້າຂອງ…", fichier: "vocab-70.js", libre: true },
        ] },
        { id: "voc-u71", titre: "71. Cuisine, plats et ingrédients : niveau 2", description: "40 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u71-l01", titre: "ຮຳ, ເຂົ້ານາ, ຜັກທຽມ…", fichier: "vocab-71.js", libre: true },
          { id: "voc-u71-l02", titre: "ເຂົ້າສາລີ, ມີ້, ເນີຍແຂງ…", fichier: "vocab-71.js", libre: true },
          { id: "voc-u71-l03", titre: "ກິນໝາກ, ຖອກ, ແຕ່ງກິນ…", fichier: "vocab-71.js", libre: true },
        ] },
        { id: "voc-u72", titre: "72. Gestes et actions : niveau 2", description: "112 mots, 8 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u72-l01", titre: "ຂອດ, ເຂົ້າໃກ້, ໄສ…", fichier: "vocab-72.js", libre: true },
          { id: "voc-u72-l02", titre: "ສູນຫາຍ, ພາໄປ, ເດັດ…", fichier: "vocab-72.js", libre: true },
          { id: "voc-u72-l03", titre: "ບຸກເຂົ້າໄປ, ຜັນ, ກະໂດດ…", fichier: "vocab-72.js", libre: true },
          { id: "voc-u72-l04", titre: "ຢິບ, ລ່ອງເຮືອ, ແລ່ນໄປ…", fichier: "vocab-72.js", libre: true },
          { id: "voc-u72-l05", titre: "ກວາດ, ໜີຈາກ, ແຝງ…", fichier: "vocab-72.js", libre: true },
          { id: "voc-u72-l06", titre: "ຊື້ຂອງ, ມືນ, ຕັດອອກ…", fichier: "vocab-72.js", libre: true },
          { id: "voc-u72-l07", titre: "ເດີນຕາມ, ຢາດ, ຢັ້ງ…", fichier: "vocab-72.js", libre: true },
          { id: "voc-u72-l08", titre: "ເຕັ້ນລຳ, ຕັ້ງໄວ້, ວົນ…", fichier: "vocab-72.js", libre: true },
        ] },
        { id: "voc-u73", titre: "73. Verbes d'idées et de parole : niveau 2", description: "84 mots, 6 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u73-l01", titre: "ຊອບ, ນິຍາມ, ເຊື່ອໝັ້ນ…", fichier: "vocab-73.js", libre: true },
          { id: "voc-u73-l02", titre: "ເຕືອນໃຫ້, ໂຕ້ແຍ້ງ, ສົນທະນາກັນ…", fichier: "vocab-73.js", libre: true },
          { id: "voc-u73-l03", titre: "ຂູ່, ຄາດໄວ້, ລັງເລ…", fichier: "vocab-73.js", libre: true },
          { id: "voc-u73-l04", titre: "ຖົກຖຽງ, ຕິຊົມ, ໄດ້ຮັບຂ່າວ…", fichier: "vocab-73.js", libre: true },
          { id: "voc-u73-l05", titre: "ລະນຶກ, ຕັກເຕືອນ, ຍິນຍອມ…", fichier: "vocab-73.js", libre: true },
          { id: "voc-u73-l06", titre: "ລັງເລໃຈ, ພູດ, ເວົ້າຕໍ່…", fichier: "vocab-73.js", libre: true },
        ] },
        { id: "voc-u74", titre: "74. Verbes du travail et de la société : niveau 2 · partie 1", description: "118 mots, 8 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u74-l01", titre: "ເສັງ, ບຸກເບີກ, ຟ້ອງ…", fichier: "vocab-74.js", libre: true },
          { id: "voc-u74-l02", titre: "ສໍ້ໂກງ, ຂົ່ມຂືນ, ປະມູນ…", fichier: "vocab-74.js", libre: true },
          { id: "voc-u74-l03", titre: "ພິພາກສາ, ເກີດເປັນ, ທໍລະມານ…", fichier: "vocab-74.js", libre: true },
          { id: "voc-u74-l04", titre: "ຂໍເຊີນ, ສົມທົບກັນ, ລີ້ໄພ…", fichier: "vocab-74.js", libre: true },
          { id: "voc-u74-l05", titre: "ໂກງ, ຍາດແຍ່ງ, ຜັດປ່ຽນ…", fichier: "vocab-74.js", libre: true },
          { id: "voc-u74-l06", titre: "ຜ່າ, ເຄົາລົບນັບຖື, ຈັບໄດ້…", fichier: "vocab-74.js", libre: true },
          { id: "voc-u74-l07", titre: "ທ້ອນໂຮມ, ບັນຊາການ, ເກັບພາສີ…", fichier: "vocab-74.js", libre: true },
          { id: "voc-u74-l08", titre: "ເຂົ້າພົບ, ສະເດັດ, ທຳມາຫາກິນ…", fichier: "vocab-74.js", libre: true },
        ] },
        { id: "voc-u75", titre: "75. Verbes du travail et de la société : niveau 2 · partie 2", description: "103 mots, 7 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u75-l01", titre: "ເຈຣະຈາ, ເກີດໃໝ່, ລ້ຽງລູກ…", fichier: "vocab-75.js", libre: true },
          { id: "voc-u75-l02", titre: "ຂຶ້ນສູງ, ພາດໂອກາດ, ຖິ້ມລະເບີດ…", fichier: "vocab-75.js", libre: true },
          { id: "voc-u75-l03", titre: "ເຂົ້າແຂ່ງ, ຈັບເອົາ, ໄດ້ຮັບການສຶກສາ…", fichier: "vocab-75.js", libre: true },
          { id: "voc-u75-l04", titre: "ຖ່ວງ, ເບີກຈ່າຍ, ລ້ຽງຊີບ…", fichier: "vocab-75.js", libre: true },
          { id: "voc-u75-l05", titre: "ຕິດແປດ, ປະຍຸກ, ຕິດຂັດ…", fichier: "vocab-75.js", libre: true },
          { id: "voc-u75-l06", titre: "ເພີ່ມກຳລັງ, ຮັບເຊີນ, ນາບຂູ່…", fichier: "vocab-75.js", libre: true },
          { id: "voc-u75-l07", titre: "ຢືມເງິນ, ພັງທະລາຍ, ເຮັດເອງ…", fichier: "vocab-75.js", libre: true },
        ] },
        { id: "voc-u76", titre: "76. État, loi et justice : niveau 2", description: "67 mots, 5 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u76-l01", titre: "ສະພາຕ່ຳ, ນິຕິບຸກຄົນ, ປະຊາຊາດ…", fichier: "vocab-76.js", libre: true },
          { id: "voc-u76-l02", titre: "ຜະເດັດການ, ຕະລາງ, ກົມຕຳຫຼວດ…", fichier: "vocab-76.js", libre: true },
          { id: "voc-u76-l03", titre: "ປະຊາມະຕິ, ອັກຄະຣາຊະທູດ, ປົກຄອງຕົນເອງ…", fichier: "vocab-76.js", libre: true },
          { id: "voc-u76-l04", titre: "ຄະນະອຳນວຍການ, ສຽງສ່ວນຫຼາຍ, ກົດເກນ…", fichier: "vocab-76.js", libre: true },
          { id: "voc-u76-l05", titre: "ພະລາຊະວັງ, ທ່ານເຈົ້າເມືອງ, ຂ້າຫຼວງໃຫຍ່…", fichier: "vocab-76.js", libre: true },
        ] },
        { id: "voc-u77", titre: "77. Commerce, argent et entreprise : niveau 2", description: "24 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u77-l01", titre: "ສະຫະກອນ, ຄັງເງິນ, ເງິນກີບ…", fichier: "vocab-77.js", libre: true },
          { id: "voc-u77-l02", titre: "ຈຸດໝາຍ, ທະນະ, ຄ່າຂົນສົ່ງ…", fichier: "vocab-77.js", libre: true },
        ] },
        { id: "voc-u78", titre: "78. Science, technique et informatique : niveau 2", description: "27 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u78-l01", titre: "ສັງເຄາະ, ສະຖາປັດຕະຍະກຳ, ວິວັດທະນາການ…", fichier: "vocab-78.js", libre: true },
          { id: "voc-u78-l02", titre: "ສະຖານີວິທະຍຸ, ຕາລາງ, ຂໍ້ຕໍ່…", fichier: "vocab-78.js", libre: true },
        ] },
        { id: "voc-u79", titre: "79. Études, langue et écriture : niveau 2", description: "31 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u79-l01", titre: "ລວດລາຍ, ລາຍລັກອັກສອນ, ບົດເພງ…", fichier: "vocab-79.js", libre: true },
          { id: "voc-u79-l02", titre: "ພາສາຕ່າງປະເທດ, ຄຳສະເໜີ, ຖັນ…", fichier: "vocab-79.js", libre: true },
          { id: "voc-u79-l03", titre: "ຄຳກ່າວ, ຕົວໜັງສື, ປະວັດສາດ…", fichier: "vocab-79.js", libre: true },
        ] },
        { id: "voc-u80", titre: "80. Arts, médias et sport : niveau 2", description: "11 mots, 1 leçon. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u80-l01", titre: "ຊໍ, ສະປອດ, ວົງດົນຕີ…", fichier: "vocab-80.js", libre: true },
        ] },
        { id: "voc-u81", titre: "81. Religion et traditions : niveau 2", description: "37 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u81-l01", titre: "ສາລາ, ພະບາດ, ໂລກນີ້…", fichier: "vocab-81.js", libre: true },
          { id: "voc-u81-l02", titre: "ວິຫານ, ບຸນຊ່ວງເຮືອ, ກຸດຈີນ…", fichier: "vocab-81.js", libre: true },
          { id: "voc-u81-l03", titre: "ສັງຂານ, ສົງການ, ບັນລັງ…", fichier: "vocab-81.js", libre: true },
        ] },
        { id: "voc-u82", titre: "82. Villes, lieux et transports : niveau 2", description: "74 mots, 5 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u82-l01", titre: "ບ່ອນນີ້, ເຮືອນຊານ, ທ່າແຂກ…", fichier: "vocab-82.js", libre: true },
          { id: "voc-u82-l02", titre: "ບ້ານພັກ, ທຸກແຫ່ງ, ທາງອ້ອມ…", fichier: "vocab-82.js", libre: true },
          { id: "voc-u82-l03", titre: "ຄຳເກີດ, ຕອນກາງ, ທາງເທິງ…", fichier: "vocab-82.js", libre: true },
          { id: "voc-u82-l04", titre: "ຈໍລະຈອນ, ຕູບ, ທັງປະເທດ…", fichier: "vocab-82.js", libre: true },
          { id: "voc-u82-l05", titre: "ສະຖານທີ່ເກີດເຫດ, ບ່ອນເກີດ, ຊັ້ນເທິງ…", fichier: "vocab-82.js", libre: true },
        ] },
        { id: "voc-u83", titre: "83. Pays du monde", description: "41 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u83-l01", titre: "ປະເທດສະຫະລັດ, ໂປໂລຍ, ໂຮນລັງ…", fichier: "vocab-83.js", libre: true },
          { id: "voc-u83-l02", titre: "ປະເທດອິຕາລີ, ປະເທດສະເປນ, ປະເທດວຽດນາມ…", fichier: "vocab-83.js", libre: true },
          { id: "voc-u83-l03", titre: "ປະເທດສະວິດ, ປະເທດແບນຊິກ, ປະເທດປອກຕຸຍການ…", fichier: "vocab-83.js", libre: true },
        ] },
        { id: "voc-u84", titre: "84. Qualités et défauts : niveau 2", description: "92 mots, 7 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u84-l01", titre: "ສົດຊື່ນ, ດຸ, ຂົ້ນ…", fichier: "vocab-84.js", libre: true },
          { id: "voc-u84-l02", titre: "ດີແລ້ວ, ຕີບ, ລຶກລັບ…", fichier: "vocab-84.js", libre: true },
          { id: "voc-u84-l03", titre: "ຜະສົມ, ຄັກແນ່, ປະຈຳຕົວ…", fichier: "vocab-84.js", libre: true },
          { id: "voc-u84-l04", titre: "ຈະລາຈົນ, ຢືດ, ສະນິດ…", fichier: "vocab-84.js", libre: true },
          { id: "voc-u84-l05", titre: "ປ່າເຖື່ອນ, ກັນນ້ຳ, ຮອບຄອບ…", fichier: "vocab-84.js", libre: true },
          { id: "voc-u84-l06", titre: "ສະເພາະເຈາະຈົງ, ໂປ້, ມອມ…", fichier: "vocab-84.js", libre: true },
          { id: "voc-u84-l07", titre: "ຄົງຕົວ, ແຂງກະດ້າງ, ຊົມພູ…", fichier: "vocab-84.js", libre: true },
        ] },
        { id: "voc-u85", titre: "85. Sentiments et caractère : niveau 2", description: "52 mots, 4 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u85-l01", titre: "ຄວາມພາກພູມໃຈ, ຄວາມຮັ່ງມີ, ຄວາມກ້າຫານ…", fichier: "vocab-85.js", libre: true },
          { id: "voc-u85-l02", titre: "ຄວາມເດືອດຮ້ອນ, ຄວາມຊົ່ວ, ໂສກ…", fichier: "vocab-85.js", libre: true },
          { id: "voc-u85-l03", titre: "ຕື່ນຕົວ, ທົນທຸກ, ກົວ…", fichier: "vocab-85.js", libre: true },
          { id: "voc-u85-l04", titre: "ຈັບໃຈ, ລຳຄານ, ເບີກບານມ່ວນຊື່ນ…", fichier: "vocab-85.js", libre: true },
        ] },
        { id: "voc-u86", titre: "86. Expressions utiles : niveau 2", description: "32 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u86-l01", titre: "ຈັ່ງໃດ, ລາວເຮັດຫຍັງ, ນີ້ແຫຼະ…", fichier: "vocab-86.js", libre: true },
          { id: "voc-u86-l02", titre: "ບໍ່ພໍໃຈກັບ, ດ້ວຍຄວາມຮັກ, ກັນເອງ…", fichier: "vocab-86.js", libre: true },
          { id: "voc-u86-l03", titre: "ຂໍໃຫ້ມີຄວາມສຸກ, ໄປກ່ອນເດີ້, ເຊີນນັ່ງ…", fichier: "vocab-86.js", libre: true },
        ] },
        { id: "voc-u87", titre: "87. Guerre, sécurité, urgences : niveau 2", description: "24 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u87-l01", titre: "ສິ່ງກີດຂວາງ, ຈຸດອ່ອນ, ໄພອັນຕະລາຍ…", fichier: "vocab-87.js", libre: true },
          { id: "voc-u87-l02", titre: "ຍຸດທະວິທີ, ພັນຕີ, ຮ້ອຍເອກ…", fichier: "vocab-87.js", libre: true },
        ] },
        { id: "voc-u88", titre: "88. Mots de liaison : niveau 3", description: "19 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u88-l01", titre: "ຈົນວ່າ, ໃນຂະນະນັ້ນ, ສະເໝີມາ…", fichier: "vocab-88.js", libre: true },
          { id: "voc-u88-l02", titre: "ຈົບລົງດ້ວຍ, ຢ່າງມາກ, ເທົ່າຕົວ…", fichier: "vocab-88.js", libre: true },
        ] },
        { id: "voc-u89", titre: "89. Temps, quantités, mesures : niveau 3", description: "11 mots, 1 leçon. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u89-l01", titre: "ສອງເທື່ອ, ຄັ້ງກ່ອນ, ເດິກ…", fichier: "vocab-89.js", libre: true },
        ] },
        { id: "voc-u90", titre: "90. Métiers, famille et société : niveau 3", description: "59 mots, 4 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u90-l01", titre: "ນັກປະຫວັດສາດ, ຜູ້ກຳກັບ, ພວກນ້ອງ…", fichier: "vocab-90.js", libre: true },
          { id: "voc-u90-l02", titre: "ມິດສະຫາຍ, ຄູ່ຊີວິດ, ເຈ້…", fichier: "vocab-90.js", libre: true },
          { id: "voc-u90-l03", titre: "ນັກແປ, ນາຍພາສາ, ຄູຝຶກ…", fichier: "vocab-90.js", libre: true },
          { id: "voc-u90-l04", titre: "ລູກຫຼ້າ, ລູກກົກ, ພໍ່ລ້ຽງ…", fichier: "vocab-90.js", libre: true },
        ] },
        { id: "voc-u91", titre: "91. Corps, maladies et soins : niveau 3", description: "63 mots, 5 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u91-l01", titre: "ຄວາມອິດເມື່ອຍ, ຄວາມເມື່ອຍ, ຢາໄອ…", fichier: "vocab-91.js", libre: true },
          { id: "voc-u91-l02", titre: "ເຈັບຄໍ, ແສບ, ເຂົ້ານອນ…", fichier: "vocab-91.js", libre: true },
          { id: "voc-u91-l03", titre: "ຂົນຕາ, ໜັງຕາ, ໜວດເຄົາ…", fichier: "vocab-91.js", libre: true },
          { id: "voc-u91-l04", titre: "ຫ້ອງສຸກເສີນ, ຫ້ອງຜ່າຕັດ, ໜ້າກາກ…", fichier: "vocab-91.js", libre: true },
          { id: "voc-u91-l05", titre: "ເລືອດໄຫຼ, ກະດູກຫັກ, ກວດສຸຂະພາບ…", fichier: "vocab-91.js", libre: true },
        ] },
        { id: "voc-u92", titre: "92. Nature, plantes et animaux : niveau 3", description: "66 mots, 5 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u92-l01", titre: "ກະປູ, ຊະນີ, ສວນສັດ…", fichier: "vocab-92.js", libre: true },
          { id: "voc-u92-l02", titre: "ຟືນ, ລູກໝາ, ສັດເລືອຄານ…", fichier: "vocab-92.js", libre: true },
          { id: "voc-u92-l03", titre: "ນົກກາງແກ, ແຮ້ງ, ນົກອິນຊີ…", fichier: "vocab-92.js", libre: true },
          { id: "voc-u92-l04", titre: "ເຫົາ, ໂຕມ້ອນ, ສິງ…", fichier: "vocab-92.js", libre: true },
          { id: "voc-u92-l05", titre: "ຫິມະ, ໝາກເຫັບ, ລະດູຮ້ອນ…", fichier: "vocab-92.js", libre: true },
        ] },
        { id: "voc-u93", titre: "93. Objets, outils et matières : niveau 3", description: "61 mots, 5 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u93-l01", titre: "ເຄື່ອງອຸປະກອນ, ສາຍເຊືອກ, ກັບມື…", fichier: "vocab-93.js", libre: true },
          { id: "voc-u93-l02", titre: "ເບົ້າ, ໄມ້ອັດ, ສາຍຮັດ…", fichier: "vocab-93.js", libre: true },
          { id: "voc-u93-l03", titre: "ເສື້ອກັນຝົນ, ໂສ້ງຂາສັ້ນ, ໂສ້ງຢີນ…", fichier: "vocab-93.js", libre: true },
          { id: "voc-u93-l04", titre: "ແວ່ນກັນແດດ, ສາຍແຂນ, ຜ້າພັນຄໍ…", fichier: "vocab-93.js", libre: true },
          { id: "voc-u93-l05", titre: "ອາພາດເມັນ, ລິບ, ທອງ…", fichier: "vocab-93.js", libre: true },
        ] },
        { id: "voc-u94", titre: "94. Cuisine, plats et ingrédients : niveau 3", description: "60 mots, 4 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u94-l01", titre: "ງາຍ, ພາເຂົ້າ, ຂະໜົມ…", fichier: "vocab-94.js", libre: true },
          { id: "voc-u94-l02", titre: "ຜັກອີ່ຕູ່, ຜັກຫົມ, ມັນດ້າງ…", fichier: "vocab-94.js", libre: true },
          { id: "voc-u94-l03", titre: "ນ້ຳດື່ມ, ເຂົ້າຫຼາມ, ເຂົ້າຕົ້ມ…", fichier: "vocab-94.js", libre: true },
          { id: "voc-u94-l04", titre: "ໄສ້ກອກ, ລາບໄກ່, ແປ້ງນົວ…", fichier: "vocab-94.js", libre: true },
        ] },
        { id: "voc-u95", titre: "95. Gestes et actions : niveau 3", description: "41 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u95-l01", titre: "ແລ່ນມາ, ເດີນໄປ, ຮື້…", fichier: "vocab-95.js", libre: true },
          { id: "voc-u95-l02", titre: "ຜະນຶກ, ຍົກມື, ຈິກ…", fichier: "vocab-95.js", libre: true },
          { id: "voc-u95-l03", titre: "ແນມເບິ່ງ, ເດີນເຮືອ, ຂ້າມນ້ຳ…", fichier: "vocab-95.js", libre: true },
        ] },
        { id: "voc-u96", titre: "96. Verbes d'idées et de parole : niveau 3", description: "28 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u96-l01", titre: "ທຳທ່າ, ຕົວະຍົວະ, ບອກຕໍ່…", fichier: "vocab-96.js", libre: true },
          { id: "voc-u96-l02", titre: "ອະພິປາຍ, ບໍ່ໄດ້ວ່າ, ຕົກລົງກັບ…", fichier: "vocab-96.js", libre: true },
        ] },
        { id: "voc-u97", titre: "97. Verbes du travail et de la société : niveau 3", description: "49 mots, 4 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u97-l01", titre: "ໄຖ່, ພັກອາໄສ, ຄຸ້ມກັນ…", fichier: "vocab-97.js", libre: true },
          { id: "voc-u97-l02", titre: "ປະຫານ, ຈັດລະບຽບ, ລຸກລາມ…", fichier: "vocab-97.js", libre: true },
          { id: "voc-u97-l03", titre: "ຕິດໜີ້, ຈັບຈອງ, ຕັ້ງຂຶ້ນ…", fichier: "vocab-97.js", libre: true },
          { id: "voc-u97-l04", titre: "ຖືກປົດອອກ, ສອນສາສະໜາ, ຍຶດຖື…", fichier: "vocab-97.js", libre: true },
        ] },
        { id: "voc-u98", titre: "98. État, loi et justice : niveau 3", description: "14 mots, 1 leçon. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u98-l01", titre: "ຄຳປະກາດ, ໃບຮັບຮອງ, ຂໍ້ບັງຄັບ…", fichier: "vocab-98.js", libre: true },
        ] },
        { id: "voc-u99", titre: "99. Commerce, argent et entreprise : niveau 3", description: "16 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u99-l01", titre: "ພານິດ, ສ່ວນລົດ, ໃບຮັບ…", fichier: "vocab-99.js", libre: true },
          { id: "voc-u99-l02", titre: "ສັນຍາຈ້າງງານ, ຕຳແໜ່ງວຽກ, ຫຼຸດລາຄາ…", fichier: "vocab-99.js", libre: true },
        ] },
        { id: "voc-u100", titre: "100. Science, technique et informatique : niveau 3", description: "24 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u100-l01", titre: "ວົງກົມ, ສານປະກອບ, ສະໜາມແມ່ເຫຼັກ…", fichier: "vocab-100.js", libre: true },
          { id: "voc-u100-l02", titre: "ຫຸ່ນຍົນ, ປຸ່ມ, ຂໍ້ມູນສ່ວນຕົວ…", fichier: "vocab-100.js", libre: true },
        ] },
        { id: "voc-u101", titre: "101. Études, langue et écriture : niveau 3", description: "19 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u101-l01", titre: "ປະຖົມສຶກສາ, ຖ້ອຍຄຳ, ມັດທະຍົມຕອນຕົ້ນ…", fichier: "vocab-101.js", libre: true },
          { id: "voc-u101-l02", titre: "ຄຳກິລິຍາ, ຄຳນາມ, ຄຳຄຸນນາມ…", fichier: "vocab-101.js", libre: true },
        ] },
        { id: "voc-u102", titre: "102. Arts, médias et sport : niveau 3", description: "21 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u102-l01", titre: "ຂ່າວທ້ອງຖິ່ນ, ຂ່າວດ່ວນ, ຂ່າວສັງຄົມ…", fichier: "vocab-102.js", libre: true },
          { id: "voc-u102-l02", titre: "ກຳມະການຕັດສິນ, ຫຼຽນເງິນ, ຫຼຽນທອງ…", fichier: "vocab-102.js", libre: true },
        ] },
        { id: "voc-u103", titre: "103. Religion et traditions : niveau 3", description: "16 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u103-l01", titre: "ດວງວິນຍານ, ທັມມະ, ຄຳທຳນາຍ…", fichier: "vocab-103.js", libre: true },
          { id: "voc-u103-l02", titre: "ເວດມົນ, ຜີສາດ, ມົງຄຸນ…", fichier: "vocab-103.js", libre: true },
        ] },
        { id: "voc-u104", titre: "104. Villes, lieux et transports : niveau 3", description: "36 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u104-l01", titre: "ທາງເໜືອ, ບ່ອນນອນ, ຝາຍ…", fichier: "vocab-104.js", libre: true },
          { id: "voc-u104-l02", titre: "ຊັ້ນຕົ້ນ, ທັດສະນີຍະພາບ, ໄຟຂຽວ…", fichier: "vocab-104.js", libre: true },
          { id: "voc-u104-l03", titre: "ໂຮງໜັງ, ສູນການຄ້າ, ສະຖານີຕຳຫຼວດ…", fichier: "vocab-104.js", libre: true },
        ] },
        { id: "voc-u105", titre: "105. Pays du monde : niveau 3", description: "6 mots, 1 leçon. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u105-l01", titre: "ມຽນມ້າ, ກວາງຕຸ້ງ, ກັມພູຊາ…", fichier: "vocab-105.js", libre: true },
        ] },
        { id: "voc-u106", titre: "106. Qualités et défauts : niveau 3", description: "43 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u106-l01", titre: "ເດືອດຮ້ອນ, ຍາກລຳບາກ, ປຶກ…", fichier: "vocab-106.js", libre: true },
          { id: "voc-u106-l02", titre: "ສ່ຳໃດ, ໂລ່ງ, ກະວົນກະວາຍ…", fichier: "vocab-106.js", libre: true },
          { id: "voc-u106-l03", titre: "ຊະລາ, ເຈາະຈົງ, ບໍ່ມີໃບ…", fichier: "vocab-106.js", libre: true },
        ] },
        { id: "voc-u107", titre: "107. Sentiments et caractère : niveau 3", description: "13 mots, 1 leçon. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u107-l01", titre: "ຂີ້ລືມ, ດື້, ບໍ່ສຸພາບ…", fichier: "vocab-107.js", libre: true },
        ] },
        { id: "voc-u108", titre: "108. Expressions utiles : niveau 3", description: "5 mots, 1 leçon. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u108-l01", titre: "ໂຕນັ້ນ, ພໍໄດ້, ບໍ່ຕ້ອງເຮັດ…", fichier: "vocab-108.js", libre: true },
        ] },
        { id: "voc-u109", titre: "109. Mots de liaison : niveau 4", description: "24 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u109-l01", titre: "ບໍ່ຕ່ຳກວ່າ, ບາງຄັ້ງບາງຄາວ, ພໍແຕ່…", fichier: "vocab-109.js", libre: true },
          { id: "voc-u109-l02", titre: "ຊູ່, ຈຳເພາະ, ໂດຍກົດໝາຍ…", fichier: "vocab-109.js", libre: true },
        ] },
        { id: "voc-u110", titre: "110. Temps, quantités, mesures : niveau 4", description: "13 mots, 1 leçon. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u110-l01", titre: "ຕອນເດິກ, ປະຈຳສັບປະດາ, ຄືນກ່ອນ…", fichier: "vocab-110.js", libre: true },
        ] },
        { id: "voc-u111", titre: "111. Métiers, famille et société : niveau 4", description: "35 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u111-l01", titre: "ນາຍແພດ, ພັກພວກ, ເລືອດເນື້ອ…", fichier: "vocab-111.js", libre: true },
          { id: "voc-u111-l02", titre: "ເພື່ອນມະນຸດ, ຕົວການ, ກັມມະກອນ…", fichier: "vocab-111.js", libre: true },
          { id: "voc-u111-l03", titre: "ນາຍພານ, ນັກແຕ່ງ, ຜູ້ມີກຽດ…", fichier: "vocab-111.js", libre: true },
        ] },
        { id: "voc-u112", titre: "112. Corps, maladies et soins : niveau 4", description: "26 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u112-l01", titre: "ເລືອດຈາງ, ຢາຂ້າແມງໄມ້, ເຂັມສັກຢາ…", fichier: "vocab-112.js", libre: true },
          { id: "voc-u112-l02", titre: "ພິບຕາ, ຮູ້ຕົວ, ໂຊເຊ…", fichier: "vocab-112.js", libre: true },
        ] },
        { id: "voc-u113", titre: "113. Nature, plantes et animaux : niveau 4", description: "34 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u113-l01", titre: "ປຸ່ງ, ປາທູ, ໄກ່ປ່າ…", fichier: "vocab-113.js", libre: true },
          { id: "voc-u113-l02", titre: "ຂາມ, ນ້ຳໄຫຼ, ສາຍຟ້າ…", fichier: "vocab-113.js", libre: true },
          { id: "voc-u113-l03", titre: "ດິນໜຽວ, ຕຸ່ນ, ດາວສະເດັດ…", fichier: "vocab-113.js", libre: true },
        ] },
        { id: "voc-u114", titre: "114. Objets, outils et matières : niveau 4", description: "40 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u114-l01", titre: "ຝ້າ, ເຄື່ອງກຳເນີດໄຟຟ້າ, ຜ້າຄຸມ…", fichier: "vocab-114.js", libre: true },
          { id: "voc-u114-l02", titre: "ກະບອງ, ເຂັມທິດ, ຈັກກະ…", fichier: "vocab-114.js", libre: true },
          { id: "voc-u114-l03", titre: "ເຄື່ອງເອ້, ບ່ວງກາເຟ, ເຄື່ອງຕັດຫຍ້າ…", fichier: "vocab-114.js", libre: true },
        ] },
        { id: "voc-u115", titre: "115. Cuisine, plats et ingrédients : niveau 4", description: "19 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u115-l01", titre: "ມັນງາ, ກ້ອຍ, ໂຊດາ…", fichier: "vocab-115.js", libre: true },
          { id: "voc-u115-l02", titre: "ກ້ວຍຫອມ, ກະທິ, ນົມສົດ…", fichier: "vocab-115.js", libre: true },
        ] },
        { id: "voc-u116", titre: "116. Gestes et actions : niveau 4", description: "50 mots, 4 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u116-l01", titre: "ຈູງ, ກິ້ງ, ສີດພົ່ນ…", fichier: "vocab-116.js", libre: true },
          { id: "voc-u116-l02", titre: "ຝາກໄວ້, ໄລ່ຕາມ, ຈົມລົງ…", fichier: "vocab-116.js", libre: true },
          { id: "voc-u116-l03", titre: "ບິນຜ່ານ, ຮ້ອງໂຮ, ກ່ອມ…", fichier: "vocab-116.js", libre: true },
          { id: "voc-u116-l04", titre: "ຖົມດິນ, ຢຽດ, ຂົນຂອງ…", fichier: "vocab-116.js", libre: true },
        ] },
        { id: "voc-u117", titre: "117. Verbes d'idées et de parole : niveau 4", description: "36 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u117-l01", titre: "ກ່າຍ, ຄິດຫຼາຍ, ລະລຶກ…", fichier: "vocab-117.js", libre: true },
          { id: "voc-u117-l02", titre: "ສວດມົນ, ຂໍຮັບ, ສະຫຼຸບຂ່າວ…", fichier: "vocab-117.js", libre: true },
          { id: "voc-u117-l03", titre: "ຖາມຫາ, ຮູ້ຄຸນ, ສະເໜີຂ່າວ…", fichier: "vocab-117.js", libre: true },
        ] },
        { id: "voc-u118", titre: "118. Verbes du travail et de la société : niveau 4", description: "70 mots, 5 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u118-l01", titre: "ຕ້ານຢັນ, ເກີນກຳນົດ, ຍຶດອຳນາດ…", fichier: "vocab-118.js", libre: true },
          { id: "voc-u118-l02", titre: "ສະແດງຄວາມເຄົາລົບ, ສ້າງວັດ, ສະໝັກຮັບເລືອກຕັ້ງ…", fichier: "vocab-118.js", libre: true },
          { id: "voc-u118-l03", titre: "ນອກໃຈ, ປູກຢາ, ກໍ່ກວນ…", fichier: "vocab-118.js", libre: true },
          { id: "voc-u118-l04", titre: "ລົງລາຍເຊັນ, ເຂົ້າຂ້າງ, ເຂົ້າພັນສາ…", fichier: "vocab-118.js", libre: true },
          { id: "voc-u118-l05", titre: "ນັ່ງສະມາທິ, ຮັບສິນ, ຊົດໃຊ້…", fichier: "vocab-118.js", libre: true },
        ] },
        { id: "voc-u119", titre: "119. État, loi et justice : niveau 4", description: "22 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u119-l01", titre: "ປະຊາສັງຄົມ, ເມືອງຂຶ້ນ, ສະຫງວນລິຂະສິດ…", fichier: "vocab-119.js", libre: true },
          { id: "voc-u119-l02", titre: "ກົມປູກຝັງ, ສັນຍາເຊົ່າ, ຄະນະກຳມະທິການ…", fichier: "vocab-119.js", libre: true },
        ] },
        { id: "voc-u120", titre: "120. Commerce, argent et entreprise : niveau 4", description: "10 mots, 1 leçon. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u120-l01", titre: "ຄ່າຕອບແທນ, ຄ່າຂອງເງິນ, ຜະລິດຜົນ…", fichier: "vocab-120.js", libre: true },
        ] },
        { id: "voc-u121", titre: "121. Science, technique et informatique : niveau 4", description: "7 mots, 1 leçon. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u121-l01", titre: "ສານລະລາຍ, ຕົວບົດ, ການສ່ອງແສງ…", fichier: "vocab-121.js", libre: true },
        ] },
        { id: "voc-u122", titre: "122. Études, langue et écriture : niveau 4", description: "16 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u122-l01", titre: "ຄຳຊົມເຊີຍ, ບົດສຳພາດ, ບົດລະຄອນ…", fichier: "vocab-122.js", libre: true },
          { id: "voc-u122-l02", titre: "ໂຕໜັງສື, ບັນຫາຍາກ, ເນື້ອເລື່ອງ…", fichier: "vocab-122.js", libre: true },
        ] },
        { id: "voc-u123", titre: "123. Arts, médias et sport : niveau 4", description: "6 mots, 1 leçon. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u123-l01", titre: "ປີ່, ໂຮງລະຄອນ, ວີນາ…", fichier: "vocab-123.js", libre: true },
        ] },
        { id: "voc-u124", titre: "124. Religion et traditions : niveau 4", description: "19 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u124-l01", titre: "ຄາຖາ, ສັດຈະ, ພະເຍຊູ…", fichier: "vocab-124.js", libre: true },
          { id: "voc-u124-l02", titre: "ວັດທະນາຖາວອນ, ໄມຕີ, ເຄື່ອງບູຊາ…", fichier: "vocab-124.js", libre: true },
        ] },
        { id: "voc-u125", titre: "125. Villes, lieux et transports : niveau 4", description: "23 mots, 2 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u125-l01", titre: "ສະຖານທີ່ພັກຜ່ອນ, ຊັ້ນນອກ, ດ້ານຊ້າຍ…", fichier: "vocab-125.js", libre: true },
          { id: "voc-u125-l02", titre: "ຂ້າງໃນ, ເຄິ່ງທາງ, ກາງທາງ…", fichier: "vocab-125.js", libre: true },
        ] },
        { id: "voc-u126", titre: "126. Qualités et défauts : niveau 4", description: "43 mots, 3 leçons. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u126-l01", titre: "ແຈ່ມແຈ້ງ, ທ່ຽງທຳ, ມີເງີນ…", fichier: "vocab-126.js", libre: true },
          { id: "voc-u126-l02", titre: "ທຸກຈົນ, ຂົມຂື່ນ, ປອດໂປ່ງ…", fichier: "vocab-126.js", libre: true },
          { id: "voc-u126-l03", titre: "ສະຫຼັບຊັບຊ້ອນ, ຈຸໃຈ, ຂັດສົນ…", fichier: "vocab-126.js", libre: true },
        ] },
        { id: "voc-u127", titre: "127. Sentiments et caractère : niveau 4", description: "7 mots, 1 leçon. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u127-l01", titre: "ຄວາມອັບອາຍ, ສ່ວນສຳຄັນ, ຄວາມຄຽດແຄ້ນ…", fichier: "vocab-127.js", libre: true },
        ] },
        { id: "voc-u128", titre: "128. Expressions utiles : niveau 4", description: "6 mots, 1 leçon. Accès libre, dans l'ordre qui vous plaît.", lecons: [
          { id: "voc-u128-l01", titre: "ຂະໜາດໃດ, ຕາມເຈົ້າ, ນຳເຈົ້າ…", fichier: "vocab-128.js", libre: true },
        ] },
      ],
    },
    // </vocab>
  ],
});
})();
