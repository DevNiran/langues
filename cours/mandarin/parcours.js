// Parcours de chinois mandarin, dans l'ordre de docs/priorites/mandarin.md (du plus important au plus fin).
// Une leçon sans « fichier » s'affiche « Bientôt » et ne bloque pas la suite.
// Les identifiants (id) ne doivent JAMAIS changer une fois publiés : la progression y est rattachée.
(function () {
const L = (id, titre, fichier) => (fichier ? { id, titre, fichier: id + ".js" } : { id, titre });

Cours.parcours("mandarin", {
  niveaux: [
    {
      id: "A1", titre: "Débutant (≈ HSK 1–2)",
      unites: [
        { id: "a1-u01", titre: "1. Saluer, les tons et le pinyin", description: "Les salutations, les 4 tons, les sons du chinois et la politesse.", lecons: [
          L("a1-u01-l01", "Nǐ hǎo : saluer", true),
          L("a1-u01-l02", "Les 4 tons", true),
          L("a1-u01-l03", "Le pinyin : zh, ch, sh, j, q, x, ü", true),
          L("a1-u01-l04", "Xièxie : la politesse", true),
        ] },
        { id: "a1-u02", titre: "2. Les premiers caractères", description: "Les clés et les caractères les plus fréquents.", lecons: [
          L("a1-u02-l01", "人, 口, 大, 小, 中"),
          L("a1-u02-l02", "Les clés : comment se construit un caractère"),
        ] },
        { id: "a1-u03", titre: "3. Se présenter", description: "是, 不, 吗, 呢, les pronoms, 的.", lecons: [
          L("a1-u03-l01", "我是… : être"),
          L("a1-u03-l02", "Questions en 吗 et 呢"),
          L("a1-u03-l03", "Pays, langues, nationalités"),
        ] },
        { id: "a1-u04", titre: "4. Les nombres", description: "Nombres, âge, argent, classificateurs.", lecons: [
          L("a1-u04-l01", "De 1 à 100"),
          L("a1-u04-l02", "L'âge et l'argent"),
          L("a1-u04-l03", "Les classificateurs"),
        ] },
        { id: "a1-u05", titre: "5. La famille", description: "Parents, frères et sœurs, 有 / 没有.", lecons: [
          L("a1-u05-l01", "Ma famille"),
          L("a1-u05-l02", "有 et 没有"),
        ] },
        { id: "a1-u06", titre: "6. Où ? Quand ?", description: "在, l'ordre de la phrase, l'heure et les dates.", lecons: [
          L("a1-u06-l01", "在 : se trouver"),
          L("a1-u06-l02", "L'heure"),
          L("a1-u06-l03", "Les jours et les dates"),
        ] },
        { id: "a1-u07", titre: "7. Les questions", description: "什么, 谁, 哪儿, 几, 多少, 怎么.", lecons: [
          L("a1-u07-l01", "Les mots interrogatifs"),
        ] },
        { id: "a1-u08", titre: "8. Vouloir et pouvoir", description: "想, 要, 会, 能, 可以.", lecons: [
          L("a1-u08-l01", "想 et 要"),
          L("a1-u08-l02", "会, 能, 可以"),
        ] },
        { id: "a1-u09", titre: "9. Commander et acheter", description: "我要…, 多少钱？", lecons: [
          L("a1-u09-l01", "Au restaurant"),
          L("a1-u09-l02", "Au marché"),
        ] },
        { id: "a1-u10", titre: "10. Décrire et comparer", description: "很 + adjectif, 比.", lecons: [
          L("a1-u10-l01", "Les adjectifs avec 很"),
          L("a1-u10-l02", "Comparer avec 比"),
        ] },
        { id: "a1-u11", titre: "11. Passé, expérience, en cours", description: "了, 过, 在.", lecons: [
          L("a1-u11-l01", "了 et 过"),
          L("a1-u11-l02", "正在 : en train de"),
        ] },
        { id: "a1-u12", titre: "12. Se déplacer", description: "去, 来, 坐, les directions.", lecons: [
          L("a1-u12-l01", "Les transports"),
          L("a1-u12-l02", "Demander son chemin"),
        ] },
      ],
    },
    {
      id: "A2", titre: "Élémentaire (≈ HSK 3)",
      unites: [
        { id: "a2-u01", titre: "1. 了 en détail", description: "Après le verbe ou en fin de phrase.", lecons: [L("a2-u01-l01", "Les deux 了")] },
        { id: "a2-u02", titre: "2. Résultat et direction", description: "看完, 听懂, 进来, 出去.", lecons: [L("a2-u02-l01", "Compléments de résultat"), L("a2-u02-l02", "Compléments de direction")] },
        { id: "a2-u03", titre: "3. Bien, mal, vite", description: "Le complément de degré 得.", lecons: [L("a2-u03-l01", "说得很好")] },
        { id: "a2-u04", titre: "4. Relier les idées", description: "因为…所以, 虽然…但是, 如果…就.", lecons: [L("a2-u04-l01", "Les connecteurs")] },
        { id: "a2-u05", titre: "5. 把 et 被", description: "Première approche.", lecons: [L("a2-u05-l01", "把 et 被")] },
        { id: "a2-u06", titre: "6. Projets", description: "要…了, 打算.", lecons: [L("a2-u06-l01", "Parler de l'avenir")] },
        { id: "a2-u07", titre: "7. En Chine", description: "Voyage, santé, logement.", lecons: [L("a2-u07-l01", "En voyage"), L("a2-u07-l02", "Chez le médecin")] },
      ],
    },
    {
      id: "B1", titre: "Intermédiaire (≈ HSK 4)",
      unites: [
        { id: "b1-u01", titre: "1. 把 et 被 en détail", description: "Manipuler et subir.", lecons: [] },
        { id: "b1-u02", titre: "2. Pouvoir ou pas", description: "听得懂 / 听不懂.", lecons: [] },
        { id: "b1-u03", titre: "3. Insister", description: "是…的, 连…都.", lecons: [] },
        { id: "b1-u04", titre: "4. 啊, 吧, 嘛", description: "Les particules de ton.", lecons: [] },
        { id: "b1-u05", titre: "5. Donner son avis", description: "我觉得, 对我来说.", lecons: [] },
      ],
    },
    {
      id: "B2", titre: "Intermédiaire avancé (≈ HSK 5)",
      unites: [
        { id: "b2-u01", titre: "1. Les chengyu courants", description: "Les expressions en 4 caractères.", lecons: [] },
        { id: "b2-u02", titre: "2. La langue écrite", description: "之, 其, 以, 于.", lecons: [] },
        { id: "b2-u03", titre: "3. L'oral réel", description: "Débit rapide, accents du Nord et du Sud.", lecons: [] },
        { id: "b2-u04", titre: "4. Actualité et travail", description: "Le vocabulaire des médias.", lecons: [] },
      ],
    },
    {
      id: "C1", titre: "Avancé (≈ HSK 6–7)",
      unites: [
        { id: "c1-u01", titre: "1. 3 500 caractères", description: "Lire la presse sans aide.", lecons: [] },
        { id: "c1-u02", titre: "2. Les registres", description: "Soutenu, familier, internet.", lecons: [] },
        { id: "c1-u03", titre: "3. Les caractères traditionnels", description: "Taïwan, Hong Kong.", lecons: [] },
        { id: "c1-u04", titre: "4. Chengyu et xiehouyu", description: "Les expressions imagées.", lecons: [] },
      ],
    },
    {
      id: "C2", titre: "Maîtrise (≈ HSK 8–9)",
      unites: [
        { id: "c2-u01", titre: "1. L'implicite", description: "Humour, références culturelles.", lecons: [] },
        { id: "c2-u02", titre: "2. Littérature", description: "Moderne, puis classique.", lecons: [] },
        { id: "c2-u03", titre: "3. Accents régionaux", description: "Et notions de cantonais.", lecons: [] },
      ],
    },
  ],
});
})();
