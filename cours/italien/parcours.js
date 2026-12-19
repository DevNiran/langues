// Parcours d'italien, dans l'ordre de docs/priorites/italien.md (du plus important au plus fin).
// Une leçon sans « fichier » s'affiche « Bientôt » et ne bloque pas la suite.
// Les identifiants (id) ne doivent JAMAIS changer une fois publiés : la progression y est rattachée.
(function () {
const L = (id, titre, fichier) => (fichier ? { id, titre, fichier: id + ".js" } : { id, titre });

Cours.parcours("italien", {
  niveaux: [
    {
      id: "A1", titre: "Débutant",
      unites: [
        { id: "a1-u01", titre: "1. Premiers mots, premiers sons", description: "Saluer, demander comment ça va, les sons de l'italien et la politesse.", lecons: [
          L("a1-u01-l01", "Ciao e arrivederci", true),
          L("a1-u01-l02", "Come stai? Tu et Lei", true),
          L("a1-u01-l03", "Les sons de l'italien", true),
          L("a1-u01-l04", "La politesse", true),
        ] },
        { id: "a1-u02", titre: "2. Se présenter", description: "Essere, les pronoms, les articles, pays et nationalités.", lecons: [
          L("a1-u02-l01", "Sono, sei, è"),
          L("a1-u02-l02", "Noi, voi, loro"),
          L("a1-u02-l03", "Il, lo, la, l' : les articles"),
          L("a1-u02-l04", "Masculin, féminin, pluriel"),
          L("a1-u02-l05", "Pays et nationalités"),
        ] },
        { id: "a1-u03", titre: "3. Nombres et âge", description: "Compter jusqu'à 100 et dire son âge avec avere.", lecons: [
          L("a1-u03-l01", "Les nombres de 0 à 20"),
          L("a1-u03-l02", "De 20 à 100, avere et l'âge"),
        ] },
        { id: "a1-u04", titre: "4. La famille", description: "Les membres de la famille, possessifs, c'è / ci sono.", lecons: [
          L("a1-u04-l01", "La mia famiglia"),
          L("a1-u04-l02", "Mio, tuo, suo : avec ou sans article"),
          L("a1-u04-l03", "C'è, ci sono"),
        ] },
        { id: "a1-u05", titre: "5. Le présent", description: "Les verbes en -are, -ere, -ire, puis les irréguliers fréquents.", lecons: [
          L("a1-u05-l01", "Les verbes en -are"),
          L("a1-u05-l02", "Les verbes en -ere et -ire"),
          L("a1-u05-l03", "Andare, fare, venire, stare"),
          L("a1-u05-l04", "Volere, potere, dovere"),
          L("a1-u05-l05", "Les questions"),
        ] },
        { id: "a1-u06", titre: "6. Del, nel, sul", description: "Les prépositions articulées.", lecons: [
          L("a1-u06-l01", "Di, a, da, in, su + article"),
        ] },
        { id: "a1-u07", titre: "7. L'heure et la routine", description: "L'heure, les jours, les mois et les verbes réfléchis.", lecons: [
          L("a1-u07-l01", "Che ore sono?"),
          L("a1-u07-l02", "Les jours et les mois"),
          L("a1-u07-l03", "Mi alzo : la routine"),
        ] },
        { id: "a1-u08", titre: "8. Goûts et envies", description: "Mi piace, vorrei.", lecons: [
          L("a1-u08-l01", "Mi piace, mi piacciono"),
          L("a1-u08-l02", "Vorrei…"),
        ] },
        { id: "a1-u09", titre: "9. Manger et acheter", description: "Au bar, au restaurant, les courses, les prix.", lecons: [
          L("a1-u09-l01", "Al bar e al ristorante"),
          L("a1-u09-l02", "Quanto costa?"),
        ] },
        { id: "a1-u10", titre: "10. En ville", description: "Demander son chemin, prépositions de lieu, transports.", lecons: [
          L("a1-u10-l01", "Dov'è…?"),
          L("a1-u10-l02", "I trasporti"),
        ] },
        { id: "a1-u11", titre: "11. En ce moment", description: "Stare + gérondif.", lecons: [
          L("a1-u11-l01", "Sto mangiando"),
        ] },
        { id: "a1-u12", titre: "12. Lo, la, gli, ne, ci", description: "Les pronoms compléments.", lecons: [
          L("a1-u12-l01", "Lo, la, li, le"),
          L("a1-u12-l02", "Mi, ti, gli, le"),
          L("a1-u12-l03", "Ne et ci"),
        ] },
      ],
    },
    {
      id: "A2", titre: "Élémentaire",
      unites: [
        { id: "a2-u01", titre: "1. Ce que j'ai fait", description: "Le passato prossimo avec essere ou avere.", lecons: [
          L("a2-u01-l01", "Ho mangiato"), L("a2-u01-l02", "Sono andato, sono andata"), L("a2-u01-l03", "Les participes irréguliers"),
        ] },
        { id: "a2-u02", titre: "2. Comment c'était", description: "L'imparfait et le passé composé.", lecons: [
          L("a2-u02-l01", "Mangiavo, ero, avevo"), L("a2-u02-l02", "L'action et le décor"),
        ] },
        { id: "a2-u03", titre: "3. Demain et si…", description: "Le futur simple et le conditionnel.", lecons: [L("a2-u03-l01", "Andrò, farò"), L("a2-u03-l02", "Vorrei, potrei")] },
        { id: "a2-u04", titre: "4. Comparer", description: "Comparatifs, superlatifs, -issimo.", lecons: [L("a2-u04-l01", "Più di, meno di, bellissimo")] },
        { id: "a2-u05", titre: "5. Donner des consignes", description: "L'impératif et les pronoms collés.", lecons: [L("a2-u05-l01", "Vieni, dimmi, fallo")] },
        { id: "a2-u06", titre: "6. Ne, ci et les pronoms combinés", description: "Ne ho due, ci vado, glielo.", lecons: [L("a2-u06-l01", "Ne ho due, ci vado"), L("a2-u06-l02", "Me lo, glielo")] },
        { id: "a2-u07", titre: "7. En voyage", description: "Hôtel, santé, logement, imprévus.", lecons: [L("a2-u07-l01", "In albergo"), L("a2-u07-l02", "Dal medico")] },
        { id: "a2-u08", titre: "8. Les faux amis", description: "Camera, burro, salire… les pièges qui changent tout.", lecons: [L("a2-u08-l01", "Les faux amis")] },
      ],
    },
    {
      id: "B1", titre: "Intermédiaire",
      unites: [
        { id: "b1-u01", titre: "1. Le subjonctif présent", description: "Penso che, voglio che, benché.", lecons: [] },
        { id: "b1-u02", titre: "2. Le subjonctif passé", description: "Penso che sia stato…", lecons: [] },
        { id: "b1-u03", titre: "3. Le récit complet", description: "Plus-que-parfait et connecteurs.", lecons: [] },
        { id: "b1-u04", titre: "4. Che, cui, il quale", description: "Les pronoms relatifs.", lecons: [] },
        { id: "b1-u05", titre: "5. Il a dit que…", description: "Le discours rapporté.", lecons: [] },
        { id: "b1-u06", titre: "6. Si mangia bene", description: "Le si impersonnel.", lecons: [] },
        { id: "b1-u07", titre: "7. Le passato remoto", description: "Le reconnaître à l'écrit et dans le sud.", lecons: [] },
        { id: "b1-u08", titre: "8. L'italien de tous les jours", description: "Dai, boh, magari, figurati.", lecons: [] },
      ],
    },
    {
      id: "B2", titre: "Intermédiaire avancé",
      unites: [
        { id: "b2-u01", titre: "1. Se avessi…", description: "Subjonctif imparfait et conditionnel passé.", lecons: [] },
        { id: "b2-u02", titre: "2. Les hypothèses", description: "Toutes les phrases avec se.", lecons: [] },
        { id: "b2-u03", titre: "3. La concordance des temps", description: "Au subjonctif.", lecons: [] },
        { id: "b2-u04", titre: "4. Le passif", description: "Essere, venire, andare + participe.", lecons: [] },
        { id: "b2-u05", titre: "5. Gérondif et participes", description: "Les formes non conjuguées.", lecons: [] },
        { id: "b2-u06", titre: "6. Argumenter", description: "Connecteurs et écrit structuré.", lecons: [] },
        { id: "b2-u07", titre: "7. L'oral rapide", description: "Comprendre à pleine vitesse.", lecons: [] },
      ],
    },
    {
      id: "C1", titre: "Avancé",
      unites: [
        { id: "c1-u01", titre: "1. Les italiens régionaux", description: "Nord, centre, sud : mots et accents.", lecons: [] },
        { id: "c1-u02", titre: "2. Les registres", description: "Soutenu, bureaucratique, familier, argot.", lecons: [] },
        { id: "c1-u03", titre: "3. La mise en relief", description: "Ordre des mots expressif.", lecons: [] },
        { id: "c1-u04", titre: "4. Expressions et proverbes", description: "Parler comme un natif.", lecons: [] },
        { id: "c1-u05", titre: "5. L'écrit formel", description: "Courriers et rapports.", lecons: [] },
      ],
    },
    {
      id: "C2", titre: "Maîtrise",
      unites: [
        { id: "c2-u01", titre: "1. Humour et ironie", description: "Références culturelles et gestes.", lecons: [] },
        { id: "c2-u02", titre: "2. Littérature et presse", description: "Lire dans le texte.", lecons: [] },
        { id: "c2-u03", titre: "3. Les dialectes", description: "Napolitain, sicilien, vénitien : l'essentiel.", lecons: [] },
        { id: "c2-u04", titre: "4. Les derniers détails", description: "Voyelles ouvertes et fermées, raddoppiamento.", lecons: [] },
      ],
    },
  ],
});
})();
