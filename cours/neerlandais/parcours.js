// Parcours de néerlandais, dans l'ordre de docs/priorites/neerlandais.md (du plus important au plus fin).
// Une leçon sans « fichier » s'affiche « Bientôt » et ne bloque pas la suite.
// Les identifiants (id) ne doivent JAMAIS changer une fois publiés : la progression y est rattachée.
(function () {
const L = (id, titre, fichier) => (fichier ? { id, titre, fichier: id + ".js" } : { id, titre });

Cours.parcours("neerlandais", {
  niveaux: [
    {
      id: "A1", titre: "Débutant",
      unites: [
        { id: "a1-u01", titre: "1. Premiers mots, premiers sons", description: "Saluer, demander comment ça va, les sons du néerlandais et la politesse.", lecons: [
          L("a1-u01-l01", "Hallo en doei", true),
          L("a1-u01-l02", "Hoe gaat het? Jij et u", true),
          L("a1-u01-l03", "Les sons du néerlandais", true),
          L("a1-u01-l04", "La politesse", true),
        ] },
        { id: "a1-u02", titre: "2. Se présenter", description: "Zijn, les pronoms, de / het, pays et langues.", lecons: [
          L("a1-u02-l01", "Ik ben, jij bent"),
          L("a1-u02-l02", "Wij, jullie, zij"),
          L("a1-u02-l03", "De ou het ?"),
          L("a1-u02-l04", "Pays, nationalités, langues"),
          L("a1-u02-l05", "L'alphabet et épeler"),
        ] },
        { id: "a1-u03", titre: "3. Nombres et âge", description: "Compter jusqu'à 100 (à l'envers !) et dire son âge.", lecons: [
          L("a1-u03-l01", "Les nombres de 0 à 20"),
          L("a1-u03-l02", "De 20 à 100 et l'âge"),
        ] },
        { id: "a1-u04", titre: "4. Avoir et ne pas avoir", description: "Hebben, niet et geen.", lecons: [
          L("a1-u04-l01", "Ik heb een broer"),
          L("a1-u04-l02", "Niet ou geen ?"),
        ] },
        { id: "a1-u05", titre: "5. La famille", description: "Les membres de la famille et les possessifs.", lecons: [
          L("a1-u05-l01", "Mijn familie"),
          L("a1-u05-l02", "Mijn, jouw, zijn, haar"),
        ] },
        { id: "a1-u06", titre: "6. Le présent et la place du verbe", description: "Conjuguer, le verbe en 2e position, les questions.", lecons: [
          L("a1-u06-l01", "Ik werk, jij werkt"),
          L("a1-u06-l02", "Le verbe en 2e position"),
          L("a1-u06-l03", "Les questions"),
        ] },
        { id: "a1-u07", titre: "7. L'heure et la routine", description: "L'heure, les jours, les verbes séparables.", lecons: [
          L("a1-u07-l01", "Hoe laat is het?"),
          L("a1-u07-l02", "Les jours et les mois"),
          L("a1-u07-l03", "Ik sta op : les verbes séparables"),
        ] },
        { id: "a1-u08", titre: "8. Pouvoir, devoir, vouloir", description: "Kunnen, moeten, willen, mogen.", lecons: [
          L("a1-u08-l01", "Kunnen, moeten, willen"),
        ] },
        { id: "a1-u09", titre: "9. Manger et acheter", description: "Commander, faire des courses, pluriels et adjectifs.", lecons: [
          L("a1-u09-l01", "In het café"),
          L("a1-u09-l02", "Hoeveel kost het?"),
          L("a1-u09-l03", "Le pluriel et les adjectifs"),
        ] },
        { id: "a1-u10", titre: "10. En ville", description: "Demander son chemin, le vélo, er is / er zijn.", lecons: [
          L("a1-u10-l01", "Waar is…?"),
          L("a1-u10-l02", "Met de fiets"),
        ] },
        { id: "a1-u11", titre: "11. Goûts", description: "Graag, liever, het liefst.", lecons: [
          L("a1-u11-l01", "Ik fiets graag"),
        ] },
      ],
    },
    {
      id: "A2", titre: "Élémentaire",
      unites: [
        { id: "a2-u01", titre: "1. Ce que j'ai fait", description: "Le parfait avec hebben ou zijn.", lecons: [
          L("a2-u01-l01", "Ik heb gewerkt"), L("a2-u01-l02", "Ik ben gegaan"), L("a2-u01-l03", "Les participes irréguliers"),
        ] },
        { id: "a2-u02", titre: "2. Was, had, werkte", description: "L'imparfait.", lecons: [L("a2-u02-l01", "L'imparfait")] },
        { id: "a2-u03", titre: "3. Parce que, que, si", description: "Omdat, dat, als, of : le verbe à la fin.", lecons: [L("a2-u03-l01", "Omdat et dat"), L("a2-u03-l02", "Als et of")] },
        { id: "a2-u04", titre: "4. Mij, jou, hem, haar", description: "Les pronoms compléments.", lecons: [L("a2-u04-l01", "Les pronoms compléments")] },
        { id: "a2-u05", titre: "5. Comparer", description: "Comparatif et superlatif.", lecons: [L("a2-u05-l01", "Groter, het grootst")] },
        { id: "a2-u06", titre: "6. Consignes et futur", description: "L'impératif, gaan et zullen.", lecons: [L("a2-u06-l01", "Kom! Ik ga…")] },
        { id: "a2-u07", titre: "7. Le petit mot er", description: "Er is, ik heb er twee, erover.", lecons: [L("a2-u07-l01", "Er")] },
        { id: "a2-u08", titre: "8. En voyage", description: "Hôtel, santé, logement, faux amis.", lecons: [L("a2-u08-l01", "In het hotel"), L("a2-u08-l02", "Bij de dokter"), L("a2-u08-l03", "Les faux amis")] },
      ],
    },
    {
      id: "B1", titre: "Intermédiaire",
      unites: [
        { id: "b1-u01", titre: "1. Les relatives et subordonnées", description: "Die, dat, hoewel, toen, nadat.", lecons: [] },
        { id: "b1-u02", titre: "2. Wachten op", description: "Verbes à préposition, waarop, erop.", lecons: [] },
        { id: "b1-u03", titre: "3. Zou…", description: "Le conditionnel.", lecons: [] },
        { id: "b1-u04", titre: "4. Om… te", description: "L'infinitif avec te.", lecons: [] },
        { id: "b1-u05", titre: "5. Toch, maar, even, hoor", description: "Les particules.", lecons: [] },
        { id: "b1-u06", titre: "6. Donner son avis", description: "Argumenter simplement.", lecons: [] },
        { id: "b1-u07", titre: "7. Le néerlandais de tous les jours", description: "Gezellig, lekker, balen.", lecons: [] },
      ],
    },
    {
      id: "B2", titre: "Intermédiaire avancé",
      unites: [
        { id: "b2-u01", titre: "1. Le passif", description: "Worden et zijn + participe.", lecons: [] },
        { id: "b2-u02", titre: "2. Les verbes en fin de phrase", description: "Dat ik het heb kunnen doen.", lecons: [] },
        { id: "b2-u03", titre: "3. Plus-que-parfait et conditionnel passé", description: "Raconter et imaginer.", lecons: [] },
        { id: "b2-u04", titre: "4. Les mots composés", description: "Formation des mots.", lecons: [] },
        { id: "b2-u05", titre: "5. Argumenter", description: "Daarom, bovendien, hoe… hoe.", lecons: [] },
        { id: "b2-u06", titre: "6. L'oral rapide", description: "Formes réduites et débit réel.", lecons: [] },
      ],
    },
    {
      id: "C1", titre: "Avancé",
      unites: [
        { id: "c1-u01", titre: "1. Flamand et néerlandais", description: "Vocabulaire, gij / ge, accents.", lecons: [] },
        { id: "c1-u02", titre: "2. Les registres", description: "Soutenu, administratif, familier.", lecons: [] },
        { id: "c1-u03", titre: "3. Expressions et proverbes", description: "Parler comme un natif.", lecons: [] },
        { id: "c1-u04", titre: "4. L'écrit formel", description: "Courriers et rapports.", lecons: [] },
      ],
    },
    {
      id: "C2", titre: "Maîtrise",
      unites: [
        { id: "c2-u01", titre: "1. Humour et culture", description: "Gezelligheid, Sinterklaas, franc-parler.", lecons: [] },
        { id: "c2-u02", titre: "2. Littérature et presse", description: "Lire dans le texte.", lecons: [] },
        { id: "c2-u03", titre: "3. Dialectes et accents", description: "Limbourgeois, frison, anversois.", lecons: [] },
        { id: "c2-u04", titre: "4. Les derniers détails", description: "Orthographe d / t, diminutifs.", lecons: [] },
      ],
    },
  ],
});
})();
