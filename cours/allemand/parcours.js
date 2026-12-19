// Parcours d'allemand, dans l'ordre de docs/priorites/allemand.md (du plus important au plus fin).
// Une leçon sans « fichier » s'affiche « Bientôt » et ne bloque pas la suite.
// Les identifiants (id) ne doivent JAMAIS changer une fois publiés : la progression y est rattachée.
(function () {
const L = (id, titre, fichier) => (fichier ? { id, titre, fichier: id + ".js" } : { id, titre });

Cours.parcours("allemand", {
  niveaux: [
    {
      id: "A1", titre: "Débutant",
      unites: [
        { id: "a1-u01", titre: "1. Premiers mots, premiers sons", description: "Saluer, demander comment ça va, les sons de l'allemand et la politesse.", lecons: [
          L("a1-u01-l01", "Hallo und Tschüss", true),
          L("a1-u01-l02", "Wie geht's? Du et Sie", true),
          L("a1-u01-l03", "Les sons de l'allemand", true),
          L("a1-u01-l04", "La politesse", true),
        ] },
        { id: "a1-u02", titre: "2. Se présenter", description: "Sein, les pronoms, der / die / das, pays et langues.", lecons: [
          L("a1-u02-l01", "Ich bin, du bist"),
          L("a1-u02-l02", "Wir, ihr, sie, Sie"),
          L("a1-u02-l03", "Der, die, das"),
          L("a1-u02-l04", "Pays, nationalités, langues"),
          L("a1-u02-l05", "L'alphabet et épeler"),
        ] },
        { id: "a1-u03", titre: "3. Nombres et âge", description: "Compter jusqu'à 100 (à l'envers !) et dire son âge.", lecons: [
          L("a1-u03-l01", "Les nombres de 0 à 20"),
          L("a1-u03-l02", "De 20 à 100 et l'âge"),
        ] },
        { id: "a1-u04", titre: "4. Avoir et ne pas avoir", description: "Haben, l'accusatif, nicht et kein.", lecons: [
          L("a1-u04-l01", "Ich habe einen Bruder"),
          L("a1-u04-l02", "Nicht ou kein ?"),
        ] },
        { id: "a1-u05", titre: "5. La famille", description: "Les membres de la famille et les possessifs.", lecons: [
          L("a1-u05-l01", "Meine Familie"),
          L("a1-u05-l02", "Mein, dein, sein, ihr"),
        ] },
        { id: "a1-u06", titre: "6. Le présent et la place du verbe", description: "Conjuguer, le verbe en 2e position, les questions.", lecons: [
          L("a1-u06-l01", "Les verbes réguliers"),
          L("a1-u06-l02", "Fahren, sprechen : la voyelle change"),
          L("a1-u06-l03", "Le verbe en 2e position"),
          L("a1-u06-l04", "Les questions"),
        ] },
        { id: "a1-u07", titre: "7. L'heure et la routine", description: "L'heure, les jours, les verbes séparables.", lecons: [
          L("a1-u07-l01", "Wie spät ist es?"),
          L("a1-u07-l02", "Les jours et les mois"),
          L("a1-u07-l03", "Ich stehe auf : les verbes séparables"),
        ] },
        { id: "a1-u08", titre: "8. Pouvoir, devoir, vouloir", description: "Les verbes de modalité et l'infinitif à la fin.", lecons: [
          L("a1-u08-l01", "Können, müssen, wollen"),
          L("a1-u08-l02", "Ich möchte…"),
        ] },
        { id: "a1-u09", titre: "9. Manger et acheter", description: "Commander, faire des courses, les pluriels.", lecons: [
          L("a1-u09-l01", "Im Restaurant"),
          L("a1-u09-l02", "Was kostet das?"),
          L("a1-u09-l03", "Le pluriel des noms"),
        ] },
        { id: "a1-u10", titre: "10. En ville", description: "Le datif, demander son chemin, les transports.", lecons: [
          L("a1-u10-l01", "Mit dem Bus : le datif"),
          L("a1-u10-l02", "Wo ist…?"),
        ] },
        { id: "a1-u11", titre: "11. Goûts", description: "Gern, lieber, am liebsten, mögen.", lecons: [
          L("a1-u11-l01", "Ich spiele gern Fußball"),
        ] },
      ],
    },
    {
      id: "A2", titre: "Élémentaire",
      unites: [
        { id: "a2-u01", titre: "1. Ce que j'ai fait", description: "Le parfait avec haben ou sein.", lecons: [
          L("a2-u01-l01", "Ich habe gemacht"), L("a2-u01-l02", "Ich bin gegangen"), L("a2-u01-l03", "Les participes irréguliers"),
        ] },
        { id: "a2-u02", titre: "2. War, hatte, konnte", description: "Le prétérit des verbes les plus fréquents.", lecons: [L("a2-u02-l01", "War et hatte")] },
        { id: "a2-u03", titre: "3. Wo? Wohin?", description: "Les prépositions mixtes.", lecons: [L("a2-u03-l01", "In die Stadt, in der Stadt")] },
        { id: "a2-u04", titre: "4. Parce que, que, si", description: "Weil, dass, wenn, ob : le verbe à la fin.", lecons: [L("a2-u04-l01", "Weil et dass"), L("a2-u04-l02", "Wenn et ob")] },
        { id: "a2-u05", titre: "5. Mich, mir, dich, dir", description: "Les pronoms à l'accusatif et au datif.", lecons: [L("a2-u05-l01", "Les pronoms")] },
        { id: "a2-u06", titre: "6. Sich freuen", description: "Les verbes pronominaux.", lecons: [L("a2-u06-l01", "Les verbes pronominaux")] },
        { id: "a2-u07", titre: "7. Comparer", description: "Comparatif et superlatif.", lecons: [L("a2-u07-l01", "Schneller, am schnellsten")] },
        { id: "a2-u08", titre: "8. Donner des consignes", description: "L'impératif.", lecons: [L("a2-u08-l01", "Komm! Kommen Sie!")] },
        { id: "a2-u09", titre: "9. Demain", description: "Le futur avec werden.", lecons: [L("a2-u09-l01", "Ich werde…")] },
        { id: "a2-u10", titre: "10. En voyage", description: "Hôtel, santé, logement, faux amis.", lecons: [L("a2-u10-l01", "Im Hotel"), L("a2-u10-l02", "Beim Arzt"), L("a2-u10-l03", "Les faux amis")] },
      ],
    },
    {
      id: "B1", titre: "Intermédiaire",
      unites: [
        { id: "b1-u01", titre: "1. Les adjectifs déclinés", description: "Der gute Mann, ein guter Mann.", lecons: [] },
        { id: "b1-u02", titre: "2. Le génitif", description: "Des Mannes, wegen, trotz.", lecons: [] },
        { id: "b1-u03", titre: "3. Les subordonnées", description: "Obwohl, damit, als, nachdem.", lecons: [] },
        { id: "b1-u04", titre: "4. Les relatives", description: "Der Mann, der… / den… / dem…", lecons: [] },
        { id: "b1-u05", titre: "5. Würde, hätte, wäre", description: "Le Konjunktiv II.", lecons: [] },
        { id: "b1-u06", titre: "6. Warten auf", description: "Verbes à préposition, darauf, worauf.", lecons: [] },
        { id: "b1-u07", titre: "7. Le récit au prétérit", description: "Les verbes courants au prétérit.", lecons: [] },
        { id: "b1-u08", titre: "8. Um… zu", description: "Zu + infinitif.", lecons: [] },
        { id: "b1-u09", titre: "9. L'allemand de tous les jours", description: "Expressions et registre familier.", lecons: [] },
      ],
    },
    {
      id: "B2", titre: "Intermédiaire avancé",
      unites: [
        { id: "b2-u01", titre: "1. Le passif", description: "Werden + participe.", lecons: [] },
        { id: "b2-u02", titre: "2. Er sagt, er sei…", description: "Le Konjunktiv I.", lecons: [] },
        { id: "b2-u03", titre: "3. Hätte gemacht", description: "Le Konjunktiv II passé.", lecons: [] },
        { id: "b2-u04", titre: "4. Les mots composés", description: "Formation des mots.", lecons: [] },
        { id: "b2-u05", titre: "5. Argumenter", description: "Deshalb, trotzdem, je… desto.", lecons: [] },
        { id: "b2-u06", titre: "6. Le participe adjectivé", description: "Das gekaufte Buch.", lecons: [] },
        { id: "b2-u07", titre: "7. L'oral rapide", description: "Réductions et débit réel.", lecons: [] },
      ],
    },
    {
      id: "C1", titre: "Avancé",
      unites: [
        { id: "c1-u01", titre: "1. Autriche et Suisse", description: "Vocabulaire, accents, usages.", lecons: [] },
        { id: "c1-u02", titre: "2. Les registres", description: "Soutenu, administratif, familier.", lecons: [] },
        { id: "c1-u03", titre: "3. Doch, mal, ja, halt", description: "Les particules modales.", lecons: [] },
        { id: "c1-u04", titre: "4. La mise en relief", description: "Ordre des mots expressif.", lecons: [] },
        { id: "c1-u05", titre: "5. L'écrit formel", description: "Courriers et rapports.", lecons: [] },
      ],
    },
    {
      id: "C2", titre: "Maîtrise",
      unites: [
        { id: "c2-u01", titre: "1. Humour et ironie", description: "Références culturelles.", lecons: [] },
        { id: "c2-u02", titre: "2. Littérature et presse", description: "Lire dans le texte.", lecons: [] },
        { id: "c2-u03", titre: "3. Les dialectes", description: "Bavarois, souabe, suisse allemand : l'essentiel.", lecons: [] },
        { id: "c2-u04", titre: "4. Les derniers détails", description: "Génitif littéraire, nuances des particules.", lecons: [] },
      ],
    },
  ],
});
})();
