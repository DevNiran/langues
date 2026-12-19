// Parcours d'anglais, dans l'ordre de docs/priorites/anglais.md (du plus important au plus fin).
// Une leçon sans « fichier » (ou dont le fichier manque) s'affiche « Bientôt » et ne bloque pas la suite.
// Les identifiants (id) ne doivent JAMAIS changer une fois publiés : la progression y est rattachée.
// (Ils ne reflètent donc pas toujours la place actuelle d'une leçon : c'est voulu.)
(function () {
const L = (id, titre, fichier) => (fichier ? { id, titre, fichier: id + ".js" } : { id, titre });

Cours.parcours("anglais", {
  niveaux: [
    {
      id: "A1", titre: "Débutant",
      unites: [
        { id: "a1-u01", titre: "1. Premiers mots, premiers sons", description: "Saluer, les sons propres à l'anglais, épeler et être poli.", lecons: [
          L("a1-u01-l01", "Bonjour et au revoir", true),
          L("a1-u01-l02", "Comment ça va ?", true),
          L("a1-u01-l05", "Les sons de l'anglais : h, th, i / ee", true),
          L("a1-u01-l03", "L'alphabet et épeler", true),
          L("a1-u01-l04", "La politesse", true),
        ] },
        { id: "a1-u02", titre: "2. Se présenter", description: "Le verbe to be, les pronoms, les pays et les nationalités.", lecons: [
          L("a1-u02-l01", "I am / you are", true),
          L("a1-u02-l02", "He, she, it, we, they", true),
          L("a1-u02-l03", "Négation et questions avec to be", true),
          L("a1-u02-l04", "Pays et nationalités", true),
        ] },
        { id: "a1-u03", titre: "3. Nombres et âge", description: "Compter jusqu'à 100 et dire son âge (sans « have » !).", lecons: [
          L("a1-u03-l01", "Les nombres de 0 à 20", true),
          L("a1-u03-l02", "De 20 à 100 et l'âge", true),
        ] },
        { id: "a1-u04", titre: "4. La famille", description: "Les membres de la famille, les possessifs et le génitif 's.", lecons: [
          L("a1-u04-l01", "Les membres de la famille", true),
          L("a1-u04-l02", "Les possessifs", true),
          L("a1-u04-l03", "Le génitif 's", true),
        ] },
        { id: "a1-u05", titre: "5. Le présent simple", description: "Le temps le plus utilisé : I work, he works, do / does, les verbes essentiels.", lecons: [
          L("a1-u05-l01", "I work, you work : le présent simple"),
          L("a1-u05-l02", "He works : le -s de la 3e personne"),
          L("a1-u05-l03", "Questions et négation : do / does"),
          L("a1-u05-l04", "Les 30 verbes les plus fréquents"),
          L("a1-u05-l05", "Avoir : I have / do you have?"),
          L("a1-u04-l04", "Avoir, version britannique : have got", true),
        ] },
        { id: "a1-u06", titre: "6. Questions, heure et routine", description: "Les mots interrogatifs, l'heure, les jours, la journée type, always / never.", lecons: [
          L("a1-u06-l01", "What, where, when, who, why, how"),
          L("a1-u03-l03", "L'heure", true),
          L("a1-u03-l04", "Jours et mois", true),
          L("a1-u06-l02", "Ma journée : la routine"),
          L("a1-u06-l03", "Always, usually, never : la fréquence"),
        ] },
        { id: "a1-u07", titre: "7. La maison et les objets", description: "There is / there are, le pluriel, this / that / these / those.", lecons: [
          L("a1-u07-l01", "There is / there are"),
          L("a1-u07-l02", "Le pluriel (et ses irréguliers)"),
          L("a1-u07-l03", "This, that, these, those"),
        ] },
        { id: "a1-u08", titre: "8. Manger, aimer, commander", description: "Some / any, dénombrable ou non, like + -ing, would like.", lecons: [
          L("a1-u08-l01", "Some / any, dénombrable ou non"),
          L("a1-u08-l02", "Like, love, hate + -ing"),
          L("a1-u08-l03", "Want / would like : commander"),
        ] },
        { id: "a1-u09", titre: "9. En ville", description: "Can, l'impératif, les prépositions de lieu, les pronoms compléments.", lecons: [
          L("a1-u09-l01", "Can / can't"),
          L("a1-u09-l02", "Demander son chemin : impératif et prépositions"),
          L("a1-u09-l03", "Me, him, her, us, them"),
        ] },
        { id: "a1-u10", titre: "10. En ce moment", description: "Le présent continu, et quand l'utiliser au lieu du présent simple.", lecons: [
          L("a1-u10-l01", "I'm working : le présent continu"),
          L("a1-u10-l02", "Présent simple ou continu ?"),
          L("a1-u10-l03", "Les vêtements et la météo"),
        ] },
        { id: "a1-u11", titre: "11. Le passé", description: "Was / were, les verbes en -ed (et leur prononciation), les irréguliers essentiels.", lecons: [
          L("a1-u11-l01", "Was / were"),
          L("a1-u11-l02", "Les verbes réguliers en -ed"),
          L("a1-u11-l03", "Les 20 verbes irréguliers essentiels"),
          L("a1-u11-l04", "Questions et négation : did"),
        ] },
        { id: "a1-u12", titre: "12. Les projets", description: "Le futur proche : be going to.", lecons: [
          L("a1-u12-l01", "I'm going to… : le futur proche"),
          L("a1-u12-l02", "Mes projets du week-end"),
        ] },
      ],
    },
    {
      id: "A2", titre: "Élémentaire",
      unites: [
        { id: "a2-u01", titre: "1. Raconter", description: "Les 100 verbes irréguliers fréquents, le passé continu, raconter une histoire.", lecons: [
          L("a2-u01-l01", "Les verbes irréguliers (1)"),
          L("a2-u01-l02", "Les verbes irréguliers (2)"),
          L("a2-u01-l03", "I was walking when… : le passé continu"),
          L("a2-u01-l04", "Raconter une histoire"),
        ] },
        { id: "a2-u02", titre: "2. L'avenir", description: "Will, going to, le présent pour les rendez-vous, le premier conditionnel.", lecons: [
          L("a2-u02-l01", "Will : décisions et promesses"),
          L("a2-u02-l02", "Will ou going to ?"),
          L("a2-u02-l03", "Rendez-vous : le présent continu"),
          L("a2-u02-l04", "If it rains, I'll… : le premier conditionnel"),
        ] },
        { id: "a2-u03", titre: "3. Comparer", description: "Comparatifs, superlatifs, as … as.", lecons: [
          L("a2-u03-l01", "Bigger, more interesting : les comparatifs"),
          L("a2-u03-l02", "The best : les superlatifs"),
          L("a2-u03-l03", "As … as, not as … as"),
        ] },
        { id: "a2-u04", titre: "4. Expériences", description: "Première approche du present perfect : ever, never, been / gone.", lecons: [
          L("a2-u04-l01", "Have you ever…? : le present perfect"),
          L("a2-u04-l02", "Been ou gone ?"),
          L("a2-u04-l03", "Present perfect ou prétérit ? (1)"),
        ] },
        { id: "a2-u05", titre: "5. Obligations et conseils", description: "Must, have to, should, et le piège mustn't / don't have to.", lecons: [
          L("a2-u05-l01", "Must / have to"),
          L("a2-u05-l02", "Should : donner un conseil"),
          L("a2-u05-l03", "Mustn't ou don't have to ?"),
        ] },
        { id: "a2-u06", titre: "6. Les quantités", description: "Much, many, a lot of, a few, a little, too, enough.", lecons: [
          L("a2-u06-l01", "Much, many, a lot of"),
          L("a2-u06-l02", "A few, a little"),
          L("a2-u06-l03", "Too much, enough"),
        ] },
        { id: "a2-u07", titre: "7. Les pièges du français", description: "Make / do, say / tell, les faux amis les plus traîtres.", lecons: [
          L("a2-u07-l01", "Make ou do ?"),
          L("a2-u07-l02", "Say ou tell ? Bring ou take ?"),
          L("a2-u07-l03", "Les faux amis (1)"),
          L("a2-u07-l04", "Les faux amis (2)"),
        ] },
        { id: "a2-u08", titre: "8. Relier ses idées", description: "Connecteurs, verbes à particule essentiels, relatives.", lecons: [
          L("a2-u08-l01", "Because, so, but, although"),
          L("a2-u08-l02", "Les verbes à particule (1)"),
          L("a2-u08-l03", "Les verbes à particule (2)"),
          L("a2-u08-l04", "Who, which, that, where"),
        ] },
        { id: "a2-u09", titre: "9. Se débrouiller", description: "Voyage, achats, restaurant, médecin, téléphone, e-mail simple.", lecons: [
          L("a2-u09-l01", "En voyage"),
          L("a2-u09-l02", "Faire des achats"),
          L("a2-u09-l03", "Chez le médecin"),
          L("a2-u09-l04", "Au téléphone et par e-mail"),
        ] },
        { id: "a2-u10", titre: "10. Écouter vraiment", description: "Verbe + -ing ou to, et comprendre l'anglais parlé (formes faibles).", lecons: [
          L("a2-u10-l01", "Enjoy doing, decide to do"),
          L("a2-u10-l02", "Les formes faibles : to, and, can, of"),
        ] },
      ],
    },
    {
      id: "B1", titre: "Intermédiaire",
      unites: [
        { id: "b1-u01", titre: "1. Le present perfect en profondeur", description: "For / since, just / already / yet, present perfect continu.", lecons: [] },
        { id: "b1-u02", titre: "2. Habitudes passées", description: "Used to, would.", lecons: [] },
        { id: "b1-u03", titre: "3. Imaginer", description: "Le deuxième conditionnel.", lecons: [] },
        { id: "b1-u04", titre: "4. Le passif", description: "Au présent, au prétérit, au present perfect.", lecons: [] },
        { id: "b1-u05", titre: "5. Rapporter des paroles", description: "Le discours rapporté.", lecons: [] },
        { id: "b1-u06", titre: "6. Supposer", description: "Must be, might be, can't be.", lecons: [] },
        { id: "b1-u07", titre: "7. Converser naturellement", description: "Question tags, so do I, donner son avis, nuancer.", lecons: [] },
        { id: "b1-u08", titre: "8. Les bons mots ensemble", description: "Collocations, 150 verbes à particule, bored / boring, so / such.", lecons: [] },
        { id: "b1-u09", titre: "9. Le rythme de l'anglais", description: "Accent de phrase, enchaînements, intonation des questions.", lecons: [] },
      ],
    },
    {
      id: "B2", titre: "Avancé",
      unites: [
        { id: "b2-u01", titre: "1. Le passé dans le passé", description: "Le plus-que-parfait.", lecons: [] },
        { id: "b2-u02", titre: "2. Regrets et hypothèses", description: "Troisième conditionnel, conditionnels mixtes, wish, if only.", lecons: [] },
        { id: "b2-u03", titre: "3. Les modaux au passé", description: "Should have, could have, must have, needn't have.", lecons: [] },
        { id: "b2-u04", titre: "4. Faire faire", description: "Le passif avancé, have / get something done.", lecons: [] },
        { id: "b2-u05", titre: "5. Le futur en détail", description: "Futur continu, futur antérieur.", lecons: [] },
        { id: "b2-u06", titre: "6. Construire les mots", description: "Préfixes, suffixes, familles de mots.", lecons: [] },
        { id: "b2-u07", titre: "7. Parler comme un natif", description: "300 verbes à particule, expressions idiomatiques.", lecons: [] },
        { id: "b2-u08", titre: "8. Les registres", description: "Formel, neutre, familier ; l'anglais au travail.", lecons: [] },
        { id: "b2-u09", titre: "9. Argumenter", description: "However, whereas, despite, therefore, moreover.", lecons: [] },
        { id: "b2-u10", titre: "10. Royaume-Uni et États-Unis", description: "Vocabulaire, orthographe et prononciation des deux variantes.", lecons: [] },
      ],
    },
    {
      id: "C1", titre: "Autonome",
      unites: [
        { id: "c1-u01", titre: "1. Inversion et emphase", description: "Never have I…, What I need is…, It was Tom who…", lecons: [] },
        { id: "c1-u02", titre: "2. Dire moins pour dire mieux", description: "Ellipse, substitution, atténuation, politesse indirecte.", lecons: [] },
        { id: "c1-u03", titre: "3. Nuances du vocabulaire", description: "Synonymes, collocations avancées, argot courant.", lecons: [] },
        { id: "c1-u04", titre: "4. Écrire", description: "Essais, rapports, lettres formelles.", lecons: [] },
        { id: "c1-u05", titre: "5. Les accents du monde", description: "Britannique, américain, australien, irlandais, écossais.", lecons: [] },
      ],
    },
    {
      id: "C2", titre: "Bilingue",
      unites: [
        { id: "c2-u01", titre: "1. Tournures soutenues", description: "Le subjonctif, les structures littéraires.", lecons: [] },
        { id: "c2-u02", titre: "2. Les subtilités des articles et prépositions", description: "In hospital / in the hospital, on time / in time…", lecons: [] },
        { id: "c2-u03", titre: "3. Prononciation fine", description: "Assimilation, élision, déplacement d'accent, intonation de l'attitude.", lecons: [] },
        { id: "c2-u04", titre: "4. Lire entre les lignes", description: "Ironie, euphémisme, humour, références culturelles.", lecons: [] },
        { id: "c2-u05", titre: "5. Finitions", description: "Ponctuation, dialectes, vocabulaire de spécialité.", lecons: [] },
      ],
    },
  ],
});
})();
