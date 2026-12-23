Cours.lecon("russe", {
  id: "b2-u04-l01",
  titre: "Несмотря на, благодаря, из-за",
  objectifs: ["Exprimer cause et conséquence", "Concéder", "Construire des phrases longues"],
  vocabulaire: [
    { id: "ru.blagodarya", en: "благодаря", fr: "grâce à (+ datif)", exemple: { en: "Благодаря тебе я сдал экзамен.", fr: "Grâce à toi, j'ai réussi l'examen." } },
    { id: "ru.iz-za", en: "из-за", fr: "à cause de (+ génitif)", exemple: { en: "Рейс отменили из-за погоды.", fr: "Le vol a été annulé à cause du temps." } },
    { id: "ru.nesmotrya-na", en: "несмотря на", fr: "malgré (+ accusatif)", exemple: { en: "Несмотря на дождь, мы пошли гулять.", fr: "Malgré la pluie, nous sommes allés nous promener." } },
    { id: "ru.khotya", en: "хотя", fr: "bien que", exemple: { en: "Хотя он устал, он продолжал работать.", fr: "Bien qu'il fût fatigué, il continuait de travailler." } },
    { id: "ru.poetomu", en: "поэтому", fr: "c'est pourquoi", exemple: { en: "Я заболел, поэтому остался дома.", fr: "Je suis tombé malade, c'est pourquoi je suis resté chez moi." } },
    { id: "ru.tak-kak", en: "так как", fr: "puisque, comme", exemple: { en: "Так как было поздно, мы взяли такси.", fr: "Comme il était tard, nous avons pris un taxi." } },
    { id: "ru.vmesto-togo-chtoby", en: "вместо того чтобы", fr: "au lieu de", exemple: { en: "Вместо того чтобы спорить, давайте подумаем.", fr: "Au lieu de nous disputer, réfléchissons." } },
  ],
  grammaire: `## La cause
| Mot | Cas | Nuance |
|---|---|---|
| *благодаря* | datif | cause heureuse |
| *из-за* | génitif | cause fâcheuse |
| *от* | génitif | réaction physique : *дрожать **от** холода* |
| *по* | datif | *по ошибке* par erreur |
| *так как, поскольку* | phrase | soigné |
| *потому что* | phrase | courant, jamais en tête |

## La conséquence
*поэтому* — donc ; *так что* — si bien que ; ***такой** холодный, **что**…* — si froid que…

## La concession
- *несмотря на* + accusatif : *несмотря **на то, что** он болен*
- *хотя* + phrase
- *всё-таки, всё же* — quand même : *Он устал, но **всё-таки** пришёл.*
- *Как бы он ни старался…* — Il a beau essayer…

## Le but
- *чтобы* + infinitif : même sujet
- *чтобы* + **passé** : sujets différents : *Я звоню, **чтобы** ты **пришёл**.*`,
  exercices: [
    { type: "trous", question: "___ врачам он выздоровел.", indice: "grâce à", reponses: ["Благодаря"] },
    { type: "paires", paires: [["благодаря", "grâce à (+ datif)"], ["из-за", "à cause de (+ génitif)"], ["несмотря на", "malgré (+ accusatif)"], ["хотя", "bien que"], ["поэтому", "c'est pourquoi"]] },
    { type: "trous", question: "Мы опоздали ___ пробок.", indice: "à cause de", reponses: ["из-за"] },
    { type: "ordre", question: "Grâce à toi, j'ai réussi l'examen.", mots: ["Благодаря", "тебе", "я", "сдал", "экзамен."], reponses: ["Благодаря тебе я сдал экзамен."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je t'appelle pour que tu viennes. »", options: ["Я звоню, чтобы ты пришёл.", "Я звоню, чтобы ты придёшь.", "Я звоню, что ты прийти."], reponse: "Я звоню, чтобы ты пришёл." },
    { type: "dictee", audio: "Рейс отменили из-за погоды.", traduction: "Le vol a été annulé à cause du temps.", reponses: ["Рейс отменили из-за погоды."] },
    { type: "traduction", sens: "fr-en", question: "Malgré la pluie, il est venu.", reponses: ["Несмотря на дождь, он пришёл. / Несмотря на дождь, он приехал. / Он пришёл, несмотря на дождь."] },
    { type: "ecoute", audio: "Несмотря на дождь, мы пошли гулять.", traduction: "Malgré la pluie, nous sommes allés nous promener.", options: ["Несмотря на дождь, мы пошли гулять.", "Хотя он устал, он продолжал работать.", "Я заболел, поэтому остался дома."], reponse: "Несмотря на дождь, мы пошли гулять." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Cause fâcheuse :", options: ["из-за тебя", "благодаря тебе", "несмотря на тебя"], reponse: "из-за тебя" },
    { type: "ordre", question: "Au lieu de nous disputer, réfléchissons.", mots: ["Вместо", "того", "чтобы", "спорить,", "давайте", "подумаем."], reponses: ["Вместо того чтобы спорить, давайте подумаем."] },
    { type: "dictee", audio: "Так как было поздно, мы взяли такси.", traduction: "Comme il était tard, nous avons pris un taxi.", reponses: ["Так как было поздно, мы взяли такси."] },
  ],
});
