// Parcours de japonais, dans l'ordre de docs/priorites/japonais.md (du plus important au plus fin).
// Une leçon sans « fichier » s'affiche « Bientôt » et ne bloque pas la suite.
// Les identifiants (id) ne doivent JAMAIS changer une fois publiés : la progression y est rattachée.
(function () {
const L = (id, titre, fichier) => (fichier ? { id, titre, fichier: id + ".js" } : { id, titre });

Cours.parcours("japonais", {
  niveaux: [
    {
      id: "A1", titre: "Débutant (≈ JLPT N5)",
      unites: [
        { id: "a1-u01", titre: "1. Saluer et lire les hiragana", description: "Les salutations, puis les 46 hiragana et leurs sons modifiés.", lecons: [
          L("a1-u01-l01", "Konnichiwa : saluer", true),
          L("a1-u01-l02", "Hiragana 1 : a, ka, sa", true),
          L("a1-u01-l03", "Hiragana 2 : ta, na, ha", true),
          L("a1-u01-l04", "Hiragana 3 : ma, ya, ra, wa, n", true),
          L("a1-u01-l05", "Ten-ten, petit tsu, sons longs", true),
        ] },
        { id: "a1-u02", titre: "2. Politesse et katakana", description: "Remercier, s'excuser, et l'écriture des mots étrangers.", lecons: [
          L("a1-u02-l01", "Arigatō, sumimasen : la politesse"),
          L("a1-u02-l02", "Katakana 1"),
          L("a1-u02-l03", "Katakana 2 et les mots étrangers"),
        ] },
        { id: "a1-u03", titre: "3. Se présenter", description: "X は Y です, la question en か, la négation.", lecons: [
          L("a1-u03-l01", "わたしは 〜 です"),
          L("a1-u03-l02", "Questions et négation"),
          L("a1-u03-l03", "Pays, langues, nationalités"),
        ] },
        { id: "a1-u04", titre: "4. Ceci, cela, à qui ?", description: "これ / それ / あれ, この / その / あの, la particule の.", lecons: [
          L("a1-u04-l01", "Kore, sore, are"),
          L("a1-u04-l02", "La particule no"),
        ] },
        { id: "a1-u05", titre: "5. Nombres, âge et prix", description: "Les deux séries de nombres, les compteurs, l'argent.", lecons: [
          L("a1-u05-l01", "Les nombres de 1 à 100"),
          L("a1-u05-l02", "L'âge et les prix"),
          L("a1-u05-l03", "Les compteurs"),
        ] },
        { id: "a1-u06", titre: "6. La famille", description: "Sa famille et celle des autres.", lecons: [
          L("a1-u06-l01", "Ma famille, ta famille"),
        ] },
        { id: "a1-u07", titre: "7. Les verbes en ます", description: "Présent, négatif, passé, et les particules を, に, で.", lecons: [
          L("a1-u07-l01", "Tabemasu : présent et négatif"),
          L("a1-u07-l02", "Tabemashita : le passé"),
          L("a1-u07-l03", "Les particules を, に, で, へ"),
        ] },
        { id: "a1-u08", titre: "8. L'heure et les jours", description: "L'heure, les jours, les dates.", lecons: [
          L("a1-u08-l01", "Nanji desu ka ?"),
          L("a1-u08-l02", "Les jours et les dates"),
        ] },
        { id: "a1-u09", titre: "9. Il y a, où est… ?", description: "あります / います et la position.", lecons: [
          L("a1-u09-l01", "Arimasu et imasu"),
          L("a1-u09-l02", "Dessus, dessous, dedans"),
        ] },
        { id: "a1-u10", titre: "10. Les adjectifs", description: "Adjectifs en い et en な.", lecons: [
          L("a1-u10-l01", "Adjectifs en い"),
          L("a1-u10-l02", "Adjectifs en な"),
        ] },
        { id: "a1-u11", titre: "11. Premiers kanji", description: "Les kanji les plus fréquents, avec leur lecture.", lecons: [
          L("a1-u11-l01", "日, 月, 人, 山, 川"),
          L("a1-u11-l02", "Les nombres en kanji"),
        ] },
        { id: "a1-u12", titre: "12. Commander et inviter", description: "〜をください, いくら, 〜ませんか, la forme て.", lecons: [
          L("a1-u12-l01", "Au restaurant"),
          L("a1-u12-l02", "Inviter : 〜ませんか"),
          L("a1-u12-l03", "La forme て : 〜てください"),
        ] },
      ],
    },
    {
      id: "A2", titre: "Élémentaire (≈ JLPT N4)",
      unites: [
        { id: "a2-u01", titre: "1. La forme neutre", description: "Parler entre amis.", lecons: [L("a2-u01-l01", "Forme du dictionnaire"), L("a2-u01-l02", "ない, た, なかった")] },
        { id: "a2-u02", titre: "2. Envies et expériences", description: "〜たい, 〜たことがある.", lecons: [L("a2-u02-l01", "〜たい"), L("a2-u02-l02", "〜たことがある")] },
        { id: "a2-u03", titre: "3. Comparer", description: "〜より, いちばん.", lecons: [L("a2-u03-l01", "Plus que, le plus")] },
        { id: "a2-u04", titre: "4. Parce que, mais", description: "から, ので, けど.", lecons: [L("a2-u04-l01", "Kara et node")] },
        { id: "a2-u05", titre: "5. Permis, interdit, obligatoire", description: "〜てもいい, 〜てはいけない, 〜なければならない.", lecons: [L("a2-u05-l01", "Permissions et obligations")] },
        { id: "a2-u06", titre: "6. Donner et recevoir", description: "あげる, くれる, もらう.", lecons: [L("a2-u06-l01", "Ageru, kureru, morau")] },
        { id: "a2-u07", titre: "7. Pouvoir et vouloir faire", description: "Forme potentielle, つもり.", lecons: [L("a2-u07-l01", "La forme potentielle")] },
        { id: "a2-u08", titre: "8. Les relatives", description: "わたしが かった ほん.", lecons: [L("a2-u08-l01", "Les relatives")] },
        { id: "a2-u09", titre: "9. Si…", description: "〜たら, 〜と.", lecons: [L("a2-u09-l01", "Tara et to")] },
        { id: "a2-u10", titre: "10. Au Japon", description: "Voyage, santé, logement.", lecons: [L("a2-u10-l01", "En voyage"), L("a2-u10-l02", "Chez le médecin")] },
      ],
    },
    {
      id: "B1", titre: "Intermédiaire (≈ JLPT N3)",
      unites: [
        { id: "b1-u01", titre: "1. Passif et causatif", description: "〜られる, 〜させる.", lecons: [] },
        { id: "b1-u02", titre: "2. Les conditionnels", description: "〜ば, 〜なら.", lecons: [] },
        { id: "b1-u03", titre: "3. Apparences et rumeurs", description: "そう, よう, らしい, みたい.", lecons: [] },
        { id: "b1-u04", titre: "4. Ne, yo, kana", description: "Les particules de fin de phrase.", lecons: [] },
        { id: "b1-u05", titre: "5. Premier keigo", description: "お〜になる, お〜する.", lecons: [] },
        { id: "b1-u06", titre: "6. Donner son avis", description: "〜と思う, rapporter des paroles.", lecons: [] },
        { id: "b1-u07", titre: "7. Les onomatopées", description: "ドキドキ, ぺこぺこ.", lecons: [] },
      ],
    },
    {
      id: "B2", titre: "Intermédiaire avancé (≈ JLPT N2)",
      unites: [
        { id: "b2-u01", titre: "1. Le keigo complet", description: "Le langage du travail.", lecons: [] },
        { id: "b2-u02", titre: "2. La langue écrite", description: "である, ものの, にもかかわらず.", lecons: [] },
        { id: "b2-u03", titre: "3. Wake, hazu, beki", description: "Expressions composées.", lecons: [] },
        { id: "b2-u04", titre: "4. L'oral rapide", description: "Contractions et débit réel.", lecons: [] },
      ],
    },
    {
      id: "C1", titre: "Avancé (≈ JLPT N1)",
      unites: [
        { id: "c1-u01", titre: "1. Les kanji jōyō", description: "Les 2 136 kanji usuels.", lecons: [] },
        { id: "c1-u02", titre: "2. Les registres", description: "Soutenu, administratif, familier.", lecons: [] },
        { id: "c1-u03", titre: "3. Le kansai-ben", description: "Le japonais d'Osaka.", lecons: [] },
        { id: "c1-u04", titre: "4. Expressions en 4 kanji", description: "Yojijukugo et idiomes.", lecons: [] },
        { id: "c1-u05", titre: "5. L'écrit formel", description: "Courriels et lettres professionnelles.", lecons: [] },
      ],
    },
    {
      id: "C2", titre: "Maîtrise",
      unites: [
        { id: "c2-u01", titre: "1. L'implicite", description: "Humour, sous-entendus, lire l'atmosphère.", lecons: [] },
        { id: "c2-u02", titre: "2. Littérature et presse", description: "Lire sans aide.", lecons: [] },
        { id: "c2-u03", titre: "3. Accent de hauteur et dialectes", description: "Hashi : pont ou baguettes.", lecons: [] },
        { id: "c2-u04", titre: "4. Les derniers détails", description: "Kanji rares, noms propres.", lecons: [] },
      ],
    },
  ],
});
})();
