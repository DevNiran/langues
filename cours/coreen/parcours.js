// Parcours de coréen, dans l'ordre de docs/priorites/coreen.md (du plus important au plus fin).
// Une leçon sans « fichier » s'affiche « Bientôt » et ne bloque pas la suite.
// Les identifiants (id) ne doivent JAMAIS changer une fois publiés : la progression y est rattachée.
(function () {
const L = (id, titre, fichier) => (fichier ? { id, titre, fichier: id + ".js" } : { id, titre });

Cours.parcours("coreen", {
  niveaux: [
    {
      id: "A1", titre: "Débutant (≈ TOPIK 1)",
      unites: [
        { id: "a1-u01", titre: "1. Saluer et lire le hangul", description: "Les salutations, puis tout l'alphabet coréen.", lecons: [
          L("a1-u01-l01", "Annyeonghaseyo : saluer", true),
          L("a1-u01-l02", "Hangul 1 : voyelles et consonnes de base", true),
          L("a1-u01-l03", "Hangul 2 : consonnes fortes, voyelles composées", true),
          L("a1-u01-l04", "Hangul 3 : le batchim et les liaisons", true),
        ] },
        { id: "a1-u02", titre: "2. Politesse et présentation", description: "Remercier, s'excuser, 이에요 / 예요, 은 / 는.", lecons: [
          L("a1-u02-l01", "Gamsahamnida : la politesse"),
          L("a1-u02-l02", "저는 〜예요"),
          L("a1-u02-l03", "Pays, langues, nationalités"),
        ] },
        { id: "a1-u03", titre: "3. Les nombres", description: "Nombres sino-coréens et coréens, compteurs, âge, prix.", lecons: [
          L("a1-u03-l01", "Il, i, sam : les nombres sino-coréens"),
          L("a1-u03-l02", "Hana, dul, set : les nombres coréens"),
          L("a1-u03-l03", "L'âge, les prix, les compteurs"),
        ] },
        { id: "a1-u04", titre: "4. La famille", description: "Oppa, hyeong, eonni, nuna…", lecons: [
          L("a1-u04-l01", "Ma famille"),
        ] },
        { id: "a1-u05", titre: "5. Le présent poli", description: "-아요 / -어요, 해요, les particules.", lecons: [
          L("a1-u05-l01", "-아요 / -어요"),
          L("a1-u05-l02", "Les particules 을 / 를, 에, 에서"),
        ] },
        { id: "a1-u06", titre: "6. Il y a, avoir", description: "있어요 / 없어요 et la position.", lecons: [
          L("a1-u06-l01", "Isseoyo, eopseoyo"),
        ] },
        { id: "a1-u07", titre: "7. La négation", description: "안, -지 않아요, 못.", lecons: [
          L("a1-u07-l01", "Ne pas faire, ne pas pouvoir"),
        ] },
        { id: "a1-u08", titre: "8. L'heure et les jours", description: "L'heure, les jours, les dates.", lecons: [
          L("a1-u08-l01", "Quelle heure est-il ?"),
          L("a1-u08-l02", "Les jours et les dates"),
        ] },
        { id: "a1-u09", titre: "9. Le passé", description: "-았어요 / -었어요.", lecons: [
          L("a1-u09-l01", "Le passé poli"),
        ] },
        { id: "a1-u10", titre: "10. Commander et acheter", description: "주세요, 얼마예요?", lecons: [
          L("a1-u10-l01", "Au restaurant"),
          L("a1-u10-l02", "Combien ça coûte ?"),
        ] },
        { id: "a1-u11", titre: "11. Vouloir, pouvoir, demain", description: "-고 싶어요, -(으)ㄹ 수 있어요, -(으)ㄹ 거예요.", lecons: [
          L("a1-u11-l01", "Vouloir et pouvoir"),
          L("a1-u11-l02", "Le futur"),
        ] },
      ],
    },
    {
      id: "A2", titre: "Élémentaire (≈ TOPIK 2)",
      unites: [
        { id: "a2-u01", titre: "1. Le style formel", description: "-ㅂ니다 / -습니다.", lecons: [L("a2-u01-l01", "Le style formel")] },
        { id: "a2-u02", titre: "2. Le style familier", description: "반말 : avec qui, comment.", lecons: [L("a2-u02-l01", "Le banmal")] },
        { id: "a2-u03", titre: "3. Relier les phrases", description: "-고, -아서, -지만, -(으)니까.", lecons: [L("a2-u03-l01", "Et, puis, parce que, mais")] },
        { id: "a2-u04", titre: "4. Les irréguliers", description: "ㅂ, ㄷ, ㅅ, 르, ㅎ.", lecons: [L("a2-u04-l01", "Les verbes irréguliers")] },
        { id: "a2-u05", titre: "5. En ce moment", description: "-고 있어요.", lecons: [L("a2-u05-l01", "Le progressif")] },
        { id: "a2-u06", titre: "6. Le livre que je lis", description: "Les déterminants verbaux.", lecons: [L("a2-u06-l01", "-는, -(으)ㄴ, -(으)ㄹ")] },
        { id: "a2-u07", titre: "7. Les honorifiques", description: "-(으)시-, 드세요, 계세요.", lecons: [L("a2-u07-l01", "Parler avec respect")] },
        { id: "a2-u08", titre: "8. Comparer", description: "보다, 더, 제일.", lecons: [L("a2-u08-l01", "Plus que, le plus")] },
        { id: "a2-u09", titre: "9. En Corée", description: "Voyage, santé, logement.", lecons: [L("a2-u09-l01", "En voyage"), L("a2-u09-l02", "Chez le médecin")] },
      ],
    },
    {
      id: "B1", titre: "Intermédiaire (≈ TOPIK 3)",
      unites: [
        { id: "b1-u01", titre: "1. Si…, même si…", description: "-(으)면, -아도 / 어도.", lecons: [] },
        { id: "b1-u02", titre: "2. Il a dit que…", description: "Le discours rapporté.", lecons: [] },
        { id: "b1-u03", titre: "3. Expérience et intention", description: "-(으)ㄴ 적이 있다, -(으)려고.", lecons: [] },
        { id: "b1-u04", titre: "4. -네요, -지요, -잖아요", description: "Les terminaisons de la conversation.", lecons: [] },
        { id: "b1-u05", titre: "5. Passif et causatif", description: "Faire faire, être fait.", lecons: [] },
        { id: "b1-u06", titre: "6. Donner son avis", description: "Argumenter simplement.", lecons: [] },
      ],
    },
    {
      id: "B2", titre: "Intermédiaire avancé (≈ TOPIK 4)",
      unites: [
        { id: "b2-u01", titre: "1. Le langage du travail", description: "Honorifiques complets.", lecons: [] },
        { id: "b2-u02", titre: "2. La langue écrite", description: "Style -다 et connecteurs formels.", lecons: [] },
        { id: "b2-u03", titre: "3. Expressions avancées", description: "-는 바람에, -(으)ㄹ 뿐만 아니라.", lecons: [] },
        { id: "b2-u04", titre: "4. L'oral rapide", description: "Contractions et débit réel.", lecons: [] },
      ],
    },
    {
      id: "C1", titre: "Avancé (≈ TOPIK 5)",
      unites: [
        { id: "c1-u01", titre: "1. Les hanja", description: "Les caractères derrière le vocabulaire.", lecons: [] },
        { id: "c1-u02", titre: "2. Registres et argot", description: "ㅋㅋ, 대박 et compagnie.", lecons: [] },
        { id: "c1-u03", titre: "3. Proverbes", description: "Expressions à 4 caractères.", lecons: [] },
        { id: "c1-u04", titre: "4. Le dialecte de Busan", description: "Le coréen du sud-est.", lecons: [] },
      ],
    },
    {
      id: "C2", titre: "Maîtrise (≈ TOPIK 6)",
      unites: [
        { id: "c2-u01", titre: "1. L'implicite", description: "Nunchi, humour, sous-entendus.", lecons: [] },
        { id: "c2-u02", titre: "2. Littérature et presse", description: "Lire sans aide.", lecons: [] },
        { id: "c2-u03", titre: "3. Dialectes et détails", description: "Tous les accents, voyelles longues.", lecons: [] },
      ],
    },
  ],
});
})();
