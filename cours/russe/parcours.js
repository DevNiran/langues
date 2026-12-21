// Parcours de russe (du plus important au plus fin).
// Une leçon sans « fichier » s'affiche « Bientôt » et ne bloque pas la suite.
// Les identifiants (id) ne doivent JAMAIS changer une fois publiés : la progression y est rattachée.
(function () {
const L = (id, titre, fichier) => (fichier ? { id, titre, fichier: id + ".js" } : { id, titre });

Cours.parcours("russe", {
  niveaux: [
    {
      id: "A1", titre: "Débutant",
      unites: [
        { id: "a1-u01", titre: "1. Saluer et lire le cyrillique", description: "Les salutations, puis l'alphabet cyrillique en deux étapes, et la politesse.", lecons: [
          L("a1-u01-l01", "Здравствуйте : saluer", true),
          L("a1-u01-l02", "Le cyrillique 1 : lettres amies et faux amis", true),
          L("a1-u01-l03", "Le cyrillique 2 : les nouvelles lettres", true),
          L("a1-u01-l04", "Merci, pardon : la politesse", true),
        ] },
        { id: "a1-u02", titre: "2. Lire couramment", description: "L'accent tonique, le o qui devient a, les lettres molles et dures.", lecons: [
          L("a1-u02-l01", "L'accent tonique et la réduction des voyelles"),
          L("a1-u02-l02", "Le signe mou et le signe dur"),
        ] },
        { id: "a1-u03", titre: "3. Se présenter", description: "Pas de verbe « être » au présent, les pronoms, les pays et les nationalités.", lecons: [
          L("a1-u03-l01", "Я студент : je suis étudiant"),
          L("a1-u03-l02", "Questions et négation"),
          L("a1-u03-l03", "Pays, langues, nationalités"),
        ] },
        { id: "a1-u04", titre: "4. Le genre des noms", description: "Masculin, féminin, neutre ; он, она, оно ; мой, моя, моё.", lecons: [
          L("a1-u04-l01", "Masculin, féminin, neutre"),
          L("a1-u04-l02", "Мой, моя, моё : les possessifs"),
        ] },
        { id: "a1-u05", titre: "5. Nombres et âge", description: "Compter jusqu'à 100, dire son âge et les prix.", lecons: [
          L("a1-u05-l01", "Les nombres de 0 à 20"),
          L("a1-u05-l02", "De 20 à 100, l'âge et les prix"),
        ] },
        { id: "a1-u06", titre: "6. La famille", description: "Les membres de la famille, у меня есть : j'ai.", lecons: [
          L("a1-u06-l01", "Les membres de la famille"),
          L("a1-u06-l02", "У меня есть : avoir"),
        ] },
        { id: "a1-u07", titre: "7. Le présent des verbes", description: "Les deux conjugaisons, les verbes les plus fréquents.", lecons: [
          L("a1-u07-l01", "Читать : la 1re conjugaison"),
          L("a1-u07-l02", "Говорить : la 2e conjugaison"),
          L("a1-u07-l03", "Les 30 verbes les plus fréquents"),
        ] },
        { id: "a1-u08", titre: "8. Où ? Le prépositionnel", description: "В / на + prépositionnel, где.", lecons: [
          L("a1-u08-l01", "Где ? В Москве, на работе"),
          L("a1-u08-l02", "Parler de quelque chose : о + prépositionnel"),
        ] },
        { id: "a1-u09", titre: "9. L'accusatif", description: "Le complément d'objet direct, куда.", lecons: [
          L("a1-u09-l01", "Я читаю книгу : l'accusatif"),
          L("a1-u09-l02", "Куда ? Aller quelque part"),
        ] },
        { id: "a1-u10", titre: "10. L'heure, les jours, le passé", description: "L'heure, les jours de la semaine, le passé des verbes.", lecons: [
          L("a1-u10-l01", "Который час ?"),
          L("a1-u10-l02", "Les jours et les mois"),
          L("a1-u10-l03", "Le passé : я читал, я читала"),
        ] },
      ],
    },
    {
      id: "A2", titre: "Élémentaire",
      unites: [
        { id: "a2-u01", titre: "1. Le génitif", description: "Нет + génitif, les quantités, la possession.", lecons: [] },
        { id: "a2-u02", titre: "2. Le datif et l'instrumental", description: "Мне нравится, avec quelqu'un, les professions.", lecons: [] },
        { id: "a2-u03", titre: "3. Les aspects", description: "Imperfectif et perfectif : la grande difficulté du russe.", lecons: [] },
        { id: "a2-u04", titre: "4. Le futur", description: "Буду + infinitif et le futur perfectif.", lecons: [] },
        { id: "a2-u05", titre: "5. Les verbes de mouvement", description: "Идти / ходить, ехать / ездить.", lecons: [] },
        { id: "a2-u06", titre: "6. Se débrouiller", description: "Restaurant, magasin, transports, médecin.", lecons: [] },
      ],
    },
    {
      id: "B1", titre: "Intermédiaire",
      unites: [
        { id: "b1-u01", titre: "1. Les six cas au pluriel", description: "Toutes les terminaisons du pluriel.", lecons: [] },
        { id: "b1-u02", titre: "2. Les préfixes de mouvement", description: "При-, у-, в-, вы-, пере-…", lecons: [] },
        { id: "b1-u03", titre: "3. Le conditionnel", description: "Бы, если бы, чтобы.", lecons: [] },
        { id: "b1-u04", titre: "4. Les participes et gérondifs", description: "Les reconnaître à l'écrit.", lecons: [] },
      ],
    },
    {
      id: "B2", titre: "Intermédiaire avancé",
      unites: [
        { id: "b2-u01", titre: "1. Nuances des aspects", description: "Les emplois subtils de l'imperfectif et du perfectif.", lecons: [] },
        { id: "b2-u02", titre: "2. Registres et expressions", description: "Familier, soutenu, expressions idiomatiques.", lecons: [] },
      ],
    },
    {
      id: "C1", titre: "Avancé",
      unites: [
        { id: "c1-u01", titre: "1. Le russe des médias", description: "Presse, politique, économie.", lecons: [] },
        { id: "c1-u02", titre: "2. Littérature", description: "Lire les classiques dans le texte.", lecons: [] },
      ],
    },
    {
      id: "C2", titre: "Maîtrise",
      unites: [
        { id: "c2-u01", titre: "1. Finitions", description: "Argot, proverbes, prononciation fine.", lecons: [] },
      ],
    },
  ],
});
})();
