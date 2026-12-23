Cours.lecon("russe", {
  id: "c2-u02-l01",
  titre: "Ну да, конечно : ironie et références",
  objectifs: ["Reconnaître l'ironie russe", "Saisir les citations cultes", "Répondre sur le même ton"],
  vocabulaire: [
    { id: "ru.nu-da-konechno", en: "ну да, конечно", fr: "ben voyons", exemple: { en: "Ну да, конечно, сам он придёт!", fr: "Ben voyons, il va venir tout seul !" } },
    { id: "ru.tozhe-mne", en: "тоже мне", fr: "tu parles d'un", exemple: { en: "Тоже мне друг!", fr: "Tu parles d'un ami !" } },
    { id: "ru.kak-by-ne-tak", en: "как бы не так", fr: "tu peux toujours courir", exemple: { en: "Думаешь, он заплатит? Как бы не так!", fr: "Tu crois qu'il va payer ? Tu peux toujours courir !" } },
    { id: "ru.khoteli-kak-luchshe", en: "хотели как лучше", fr: "on voulait bien faire", note: "Phrase du Premier ministre Tchernomyrdine (1993), devenue proverbe.", exemple: { en: "Хотели как лучше, а получилось как всегда.", fr: "On voulait bien faire, et c'est comme d'habitude." } },
    { id: "ru.myagko-govorya", en: "мягко говоря", fr: "pour ne pas dire plus", exemple: { en: "Это, мягко говоря, странно.", fr: "C'est étrange, pour ne pas dire plus." } },
    { id: "ru.bez-kommentariyev", en: "без комментариев", fr: "sans commentaire", exemple: { en: "Ну что сказать? Без комментариев.", fr: "Que dire ? Sans commentaire." } },
  ],
  grammaire: `## Les signes de l'ironie
- *Ну да, конечно.* — intonation descendante, traînante
- ***Тоже мне** + nominatif* : *Тоже мне специалист!*
- *Спасибо **большое**!* dit sèchement : merci bien !
- *Как же!* / *Ага, сейчас!* / *Разбежался!* — tu rêves
- *Умный, да?* — tu te crois malin ?

## Les citations que tout le monde connaît
| Citation | Source | Emploi |
|---|---|---|
| *А судьи кто?* | Griboïedov | qui sont-ils pour juger ? |
| *Рукописи не горят.* | Boulgakov | une œuvre vraie survit |
| *Что делать?* et *Кто виноват?* | Tchernychevski, Herzen | les deux « questions russes » |
| *Хорошо сидим!* | film soviétique | on est bien, là, entre amis |

## Le code de la politesse
- Un inconnu qui ne sourit pas n'est pas hostile : sourire sans raison étonne.
- *Нормально* ne veut pas dire « médiocre » : c'est « bien ».
- Refuser une première fois un plat est courant ; l'hôte insistera.
- Passer au *ты* se propose : *Давай на «ты»?*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Тоже мне специалист! »", options: ["Tu parles d'un spécialiste !", "Moi aussi, je suis spécialiste !", "C'est mon spécialiste !"], reponse: "Tu parles d'un spécialiste !" },
    { type: "paires", paires: [["ну да, конечно", "ben voyons"], ["тоже мне", "tu parles d'un"], ["как бы не так", "tu peux toujours courir"], ["хотели как лучше", "on voulait bien faire"], ["мягко говоря", "pour ne pas dire plus"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Как дела? — Нормально. » veut dire", options: ["Ça va bien.", "C'est moyen, plutôt mal.", "Je n'ai pas envie d'en parler."], reponse: "Ça va bien." },
    { type: "ordre", question: "Ben voyons, il va venir tout seul !", mots: ["Ну", "да,", "конечно,", "сам", "он", "придёт!"], reponses: ["Ну да, конечно, сам он придёт!"] },
    { type: "trous", question: "Хотели как лучше, а получилось как ___.", indice: "toujours", reponses: ["всегда"] },
    { type: "dictee", audio: "Тоже мне друг!", traduction: "Tu parles d'un ami !", reponses: ["Тоже мне друг!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour proposer de se tutoyer :", options: ["Давай на «ты»?", "Ты или вы?", "Ты можешь!"], reponse: "Давай на «ты»?" },
    { type: "ecoute", audio: "Думаешь, он заплатит? Как бы не так!", traduction: "Tu crois qu'il va payer ? Tu peux toujours courir !", options: ["Думаешь, он заплатит? Как бы не так!", "Хотели как лучше, а получилось как всегда.", "Это, мягко говоря, странно."], reponse: "Думаешь, он заплатит? Как бы не так!" },
    { type: "traduction", sens: "fr-en", question: "C'est étrange, pour ne pas dire plus.", reponses: ["Это, мягко говоря, странно. / Мягко говоря, это странно."] },
    { type: "ordre", question: "Que dire ? Sans commentaire.", mots: ["Ну", "что", "сказать?", "Без", "комментариев."], reponses: ["Ну что сказать? Без комментариев."] },
    { type: "dictee", audio: "Это, мягко говоря, странно.", traduction: "C'est étrange, pour ne pas dire plus.", reponses: ["Это, мягко говоря, странно."] },
  ],
});
