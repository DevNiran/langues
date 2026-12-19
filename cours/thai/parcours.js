// Parcours de thaï, dans l'ordre de docs/priorites/thai.md (du plus important au plus fin).
// Une leçon sans « fichier » s'affiche « Bientôt » et ne bloque pas la suite.
// Les identifiants (id) ne doivent JAMAIS changer une fois publiés : la progression y est rattachée.
(function () {
const L = (id, titre, fichier) => (fichier ? { id, titre, fichier: id + ".js" } : { id, titre });

Cours.parcours("thai", {
  niveaux: [
    {
      id: "A1", titre: "Débutant",
      unites: [
        { id: "a1-u01", titre: "1. Saluer, lire et les tons", description: "Les salutations, l'alphabet thaï en deux étapes, les tons et la politesse.", lecons: [
          L("a1-u01-l01", "Sawatdii : saluer", true),
          L("a1-u01-l02", "L'alphabet 1 : consonnes moyennes", true),
          L("a1-u01-l03", "L'alphabet 2 : consonnes hautes et basses", true),
          L("a1-u01-l04", "Les tons et la politesse", true),
        ] },
        { id: "a1-u02", titre: "2. Lire couramment", description: "Les règles de ton et les consonnes finales.", lecons: [
          L("a1-u02-l01", "Syllabes vivantes et mortes"),
          L("a1-u02-l02", "Les consonnes finales"),
        ] },
        { id: "a1-u03", titre: "3. Être, ne pas être", description: "เป็น, คือ, อยู่, ไม่, les questions.", lecons: [
          L("a1-u03-l01", "เป็น, คือ, อยู่"),
          L("a1-u03-l02", "Les questions"),
        ] },
        { id: "a1-u04", titre: "4. Les nombres", description: "Nombres, argent, âge, classificateurs.", lecons: [
          L("a1-u04-l01", "De 1 à 100"),
          L("a1-u04-l02", "Les bahts et les classificateurs"),
        ] },
        { id: "a1-u05", titre: "5. La famille", description: "Parents, phîi et nóng.", lecons: [
          L("a1-u05-l01", "Ma famille"),
        ] },
        { id: "a1-u06", titre: "6. Agir et dire quand", description: "Verbes sans conjugaison, แล้ว, จะ, กำลัง.", lecons: [
          L("a1-u06-l01", "Passé, présent, futur"),
        ] },
        { id: "a1-u07", titre: "7. L'heure et les jours", description: "Le système thaï de l'heure.", lecons: [
          L("a1-u07-l01", "Quelle heure est-il ?"),
          L("a1-u07-l02", "Les jours et les dates"),
        ] },
        { id: "a1-u08", titre: "8. Commander et acheter", description: "เอา, ขอ, เท่าไร, ไม่เผ็ด.", lecons: [
          L("a1-u08-l01", "Au restaurant"),
          L("a1-u08-l02", "Au marché"),
        ] },
        { id: "a1-u09", titre: "9. Se déplacer", description: "ไป, มา, gauche, droite.", lecons: [
          L("a1-u09-l01", "Demander son chemin"),
        ] },
        { id: "a1-u10", titre: "10. Décrire et comparer", description: "Les adjectifs, กว่า, ที่สุด.", lecons: [
          L("a1-u10-l01", "Les adjectifs"),
        ] },
      ],
    },
    {
      id: "A2", titre: "Élémentaire",
      unites: [
        { id: "a2-u01", titre: "1. Raconter", description: "เคย, แล้ว, จะ.", lecons: [L("a2-u01-l01", "Le passé et le futur")] },
        { id: "a2-u02", titre: "2. Vouloir, pouvoir, devoir", description: "อยาก, ได้, ต้อง.", lecons: [L("a2-u02-l01", "Les modaux")] },
        { id: "a2-u03", titre: "3. Les verbes en série", description: "ไปซื้อ, เดินมา.", lecons: [L("a2-u03-l01", "Enchaîner les verbes")] },
        { id: "a2-u04", titre: "4. Relier les idées", description: "เพราะ, แต่, ถ้า.", lecons: [L("a2-u04-l01", "Les connecteurs")] },
        { id: "a2-u05", titre: "5. Le ton de la phrase", description: "นะ, สิ, เถอะ.", lecons: [L("a2-u05-l01", "Les particules")] },
        { id: "a2-u06", titre: "6. En Thaïlande", description: "Voyage, santé, logement.", lecons: [L("a2-u06-l01", "En voyage"), L("a2-u06-l02", "Chez le médecin")] },
      ],
    },
    {
      id: "B1", titre: "Intermédiaire",
      unites: [
        { id: "b1-u01", titre: "1. Passif et causatif", description: "ถูก, โดน, ให้.", lecons: [] },
        { id: "b1-u02", titre: "2. Les relatives", description: "ที่, ซึ่ง.", lecons: [] },
        { id: "b1-u03", titre: "3. Donner son avis", description: "คิดว่า, รู้สึกว่า.", lecons: [] },
        { id: "b1-u04", titre: "4. Toute l'écriture", description: "Lettres rares, chiffres thaïs.", lecons: [] },
      ],
    },
    {
      id: "B2", titre: "Intermédiaire avancé",
      unites: [
        { id: "b2-u01", titre: "1. Presse et écrit", description: "La langue des journaux.", lecons: [] },
        { id: "b2-u02", titre: "2. Mots savants", description: "Origine pali et sanskrite.", lecons: [] },
        { id: "b2-u03", titre: "3. L'oral rapide", description: "Débit réel et contractions.", lecons: [] },
      ],
    },
    {
      id: "C1", titre: "Avancé",
      unites: [
        { id: "c1-u01", titre: "1. Les registres", description: "Formel, langue des moines, langue royale.", lecons: [] },
        { id: "c1-u02", titre: "2. Proverbes", description: "Expressions idiomatiques.", lecons: [] },
        { id: "c1-u03", titre: "3. Isan et Nord", description: "Comprendre les dialectes.", lecons: [] },
      ],
    },
    {
      id: "C2", titre: "Maîtrise",
      unites: [
        { id: "c2-u01", titre: "1. L'implicite", description: "Humour, jeux de mots sur les tons.", lecons: [] },
        { id: "c2-u02", titre: "2. Littérature", description: "Lire sans aide.", lecons: [] },
      ],
    },
  ],
});
})();
