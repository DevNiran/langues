// Parcours d'espagnol, dans l'ordre de docs/priorites/espagnol.md (du plus important au plus fin).
// Une leçon sans « fichier » s'affiche « Bientôt » et ne bloque pas la suite.
// Les identifiants (id) ne doivent JAMAIS changer une fois publiés : la progression y est rattachée.
(function () {
const L = (id, titre, fichier) => (fichier ? { id, titre, fichier: id + ".js" } : { id, titre });

Cours.parcours("espagnol", {
  niveaux: [
    {
      id: "A1", titre: "Débutant",
      unites: [
        { id: "a1-u01", titre: "1. Premiers mots, premiers sons", description: "Saluer, demander comment ça va, les sons de l'espagnol et la politesse.", lecons: [
          L("a1-u01-l01", "Hola y adiós", true),
          L("a1-u01-l02", "¿Qué tal? Tú et usted", true),
          L("a1-u01-l03", "Les sons de l'espagnol", true),
          L("a1-u01-l04", "La politesse", true),
        ] },
        { id: "a1-u02", titre: "2. Se présenter", description: "Le verbe ser, les pronoms (souvent omis), pays et nationalités.", lecons: [
          L("a1-u02-l01", "Soy, eres, es"),
          L("a1-u02-l02", "Nosotros, vosotros, ellos"),
          L("a1-u02-l03", "Masculin, féminin, pluriel"),
          L("a1-u02-l04", "Pays et nationalités"),
          L("a1-u02-l05", "L'alphabet et l'accent écrit"),
        ] },
        { id: "a1-u03", titre: "3. Nombres et âge", description: "Compter jusqu'à 100 et dire son âge avec tener.", lecons: [
          L("a1-u03-l01", "Les nombres de 0 à 20"),
          L("a1-u03-l02", "De 20 à 100 et l'âge"),
        ] },
        { id: "a1-u04", titre: "4. Être quelque part : estar", description: "Estar, ser ou estar, hay et está.", lecons: [
          L("a1-u04-l01", "Estoy bien, estoy en casa"),
          L("a1-u04-l02", "Ser ou estar ?"),
          L("a1-u04-l03", "Hay : il y a"),
        ] },
        { id: "a1-u05", titre: "5. La famille", description: "Les membres de la famille et les possessifs.", lecons: [
          L("a1-u05-l01", "Mi familia"),
          L("a1-u05-l02", "Mi, tu, su, nuestro"),
        ] },
        { id: "a1-u06", titre: "6. Le présent", description: "Les verbes en -ar, -er, -ir, puis les irréguliers les plus fréquents.", lecons: [
          L("a1-u06-l01", "Les verbes en -ar"),
          L("a1-u06-l02", "Les verbes en -er et -ir"),
          L("a1-u06-l03", "Tener, ir, hacer"),
          L("a1-u06-l04", "Quiero, puedo, pido : les diphtongues"),
          L("a1-u06-l05", "Les questions"),
        ] },
        { id: "a1-u07", titre: "7. L'heure et la routine", description: "L'heure, les jours, les mois et les verbes pronominaux.", lecons: [
          L("a1-u07-l01", "¿Qué hora es?"),
          L("a1-u07-l02", "Les jours et les mois"),
          L("a1-u07-l03", "Me levanto : la routine"),
        ] },
        { id: "a1-u08", titre: "8. Goûts et envies", description: "Gustar, querer, et le futur proche ir a.", lecons: [
          L("a1-u08-l01", "Me gusta, me gustan"),
          L("a1-u08-l02", "Voy a… : le futur proche"),
          L("a1-u08-l03", "Tener que, hay que"),
        ] },
        { id: "a1-u09", titre: "9. Manger et acheter", description: "Commander au restaurant, faire des courses, les prix.", lecons: [
          L("a1-u09-l01", "Au restaurant"),
          L("a1-u09-l02", "¿Cuánto cuesta?"),
        ] },
        { id: "a1-u10", titre: "10. En ville", description: "Demander son chemin, prépositions de lieu, transports.", lecons: [
          L("a1-u10-l01", "¿Dónde está…?"),
          L("a1-u10-l02", "Les transports"),
        ] },
        { id: "a1-u11", titre: "11. En ce moment", description: "Estar + gérondif.", lecons: [
          L("a1-u11-l01", "Estoy comiendo"),
        ] },
        { id: "a1-u12", titre: "12. Lo, la, le", description: "Les pronoms compléments et leur place.", lecons: [
          L("a1-u12-l01", "Lo, la, los, las"),
          L("a1-u12-l02", "Me, te, le, nos"),
        ] },
      ],
    },
    {
      id: "A2", titre: "Élémentaire",
      unites: [
        { id: "a2-u01", titre: "1. Ce que j'ai fait", description: "Le passé composé (pretérito perfecto).", lecons: [
          L("a2-u01-l01", "He comido"), L("a2-u01-l02", "Les participes irréguliers"),
        ] },
        { id: "a2-u02", titre: "2. Raconter", description: "Le passé simple (indefinido), très utilisé à l'oral.", lecons: [
          L("a2-u02-l01", "Comí, viví, hablé"), L("a2-u02-l02", "Fui, tuve, hice"), L("a2-u02-l03", "Perfecto ou indefinido ?"),
        ] },
        { id: "a2-u03", titre: "3. Comment c'était", description: "L'imparfait, et l'imparfait face à l'indefinido.", lecons: [
          L("a2-u03-l01", "Comía, era, iba"), L("a2-u03-l02", "L'action et le décor"),
        ] },
        { id: "a2-u04", titre: "4. Comparer", description: "Comparatifs et superlatifs.", lecons: [L("a2-u04-l01", "Más que, menos que, tan como")] },
        { id: "a2-u05", titre: "5. Por et para", description: "Les usages les plus fréquents.", lecons: [L("a2-u05-l01", "Por ou para ?")] },
        { id: "a2-u06", titre: "6. Donner des consignes", description: "L'impératif et les pronoms collés.", lecons: [L("a2-u06-l01", "Ven, dime, hazlo")] },
        { id: "a2-u07", titre: "7. Demain et si…", description: "Le futur simple et le conditionnel.", lecons: [L("a2-u07-l01", "Iré, haré"), L("a2-u07-l02", "Me gustaría")] },
        { id: "a2-u08", titre: "8. Nunca, nada, nadie", description: "La négation et les petits mots essentiels.", lecons: [L("a2-u08-l01", "La double négation"), L("a2-u08-l02", "Ya, todavía, también, tampoco")] },
        { id: "a2-u09", titre: "9. En voyage", description: "Hôtel, santé, logement, imprévus.", lecons: [L("a2-u09-l01", "À l'hôtel"), L("a2-u09-l02", "Chez le médecin")] },
        { id: "a2-u10", titre: "10. Les faux amis", description: "Embarazada, constipado, salir… les pièges qui changent tout.", lecons: [L("a2-u10-l01", "Les faux amis")] },
      ],
    },
    {
      id: "B1", titre: "Intermédiaire",
      unites: [
        { id: "b1-u01", titre: "1. Le subjonctif présent", description: "Quiero que, cuando llegue, para que, ojalá.", lecons: [] },
        { id: "b1-u02", titre: "2. L'impératif négatif", description: "No lo hagas.", lecons: [] },
        { id: "b1-u03", titre: "3. Ser et estar, niveau 2", description: "Les adjectifs qui changent de sens.", lecons: [] },
        { id: "b1-u04", titre: "4. Le récit complet", description: "Plus-que-parfait et connecteurs.", lecons: [] },
        { id: "b1-u05", titre: "5. Que, quien, donde, lo que", description: "Les pronoms relatifs.", lecons: [] },
        { id: "b1-u06", titre: "6. Donner son avis", description: "Creo que / no creo que + subjonctif.", lecons: [] },
        { id: "b1-u07", titre: "7. Por et para, complet", description: "Tous les usages.", lecons: [] },
        { id: "b1-u08", titre: "8. Il a dit que…", description: "Le discours rapporté.", lecons: [] },
        { id: "b1-u09", titre: "9. Devenir", description: "Ponerse, volverse, hacerse, quedarse.", lecons: [] },
        { id: "b1-u10", titre: "10. L'espagnol de tous les jours", description: "Expressions et registre familier.", lecons: [] },
      ],
    },
    {
      id: "B2", titre: "Intermédiaire avancé",
      unites: [
        { id: "b2-u01", titre: "1. Si tuviera…", description: "Subjonctif imparfait et conditionnel passé.", lecons: [] },
        { id: "b2-u02", titre: "2. Les hypothèses", description: "Toutes les phrases avec si.", lecons: [] },
        { id: "b2-u03", titre: "3. La concordance des temps", description: "Au subjonctif.", lecons: [] },
        { id: "b2-u04", titre: "4. Se vende", description: "Passif et se impersonnel.", lecons: [] },
        { id: "b2-u05", titre: "5. Les périphrases", description: "Llevar, acabar de, volver a, seguir, dejar de.", lecons: [] },
        { id: "b2-u06", titre: "6. Argumenter", description: "Aunque, a pesar de, sin embargo.", lecons: [] },
        { id: "b2-u07", titre: "7. L'oral rapide", description: "Comprendre à pleine vitesse.", lecons: [] },
        { id: "b2-u08", titre: "8. Actualité et travail", description: "Vocabulaire spécialisé courant.", lecons: [] },
      ],
    },
    {
      id: "C1", titre: "Avancé",
      unites: [
        { id: "c1-u01", titre: "1. Les espagnols du monde", description: "Mexique, Argentine (voseo), Caraïbes, Andes.", lecons: [] },
        { id: "c1-u02", titre: "2. Les registres", description: "Soutenu, administratif, familier, argot.", lecons: [] },
        { id: "c1-u03", titre: "3. La mise en relief", description: "Ordre des mots expressif.", lecons: [] },
        { id: "c1-u04", titre: "4. Expressions et proverbes", description: "Parler comme un natif.", lecons: [] },
        { id: "c1-u05", titre: "5. L'écrit formel", description: "Courriers, rapports, argumentation.", lecons: [] },
      ],
    },
    {
      id: "C2", titre: "Maîtrise",
      unites: [
        { id: "c2-u01", titre: "1. Humour et ironie", description: "Jeux de mots et références culturelles.", lecons: [] },
        { id: "c2-u02", titre: "2. Littérature et presse", description: "Lire dans le texte.", lecons: [] },
        { id: "c2-u03", titre: "3. Les accents régionaux", description: "Andalou, caribéen, rioplatense à pleine vitesse.", lecons: [] },
        { id: "c2-u04", titre: "4. Les derniers détails", description: "Leísmo, diminutifs, ponctuation.", lecons: [] },
      ],
    },
  ],
});
})();
