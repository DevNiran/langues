Cours.lecon("anglais", {
  id: "b1-u03-l01",
  titre: "If I were rich : le deuxième conditionnel",
  objectifs: ["Imaginer une situation irréelle", "Former if + prétérit, would", "Donner un conseil avec if I were you"],
  vocabulaire: [
    { id: "en.if-i-had", en: "if I had", fr: "si j'avais", exemple: { en: "If I had time, I'd help you.", fr: "Si j'avais le temps, je t'aiderais." } },
    { id: "en.would-b1-u03-l01", en: "would", fr: "(conditionnel)", exemple: { en: "What would you do?", fr: "Que ferais-tu ?" } },
    { id: "en.if-i-were-you-b1-u03-l01", en: "if I were you", fr: "si j'étais toi", exemple: { en: "If I were you, I'd accept.", fr: "Si j'étais toi, j'accepterais." } },
    { id: "en.win-the-lottery", en: "win the lottery", fr: "gagner à la loterie", exemple: { en: "If we won the lottery, we'd travel.", fr: "Si nous gagnions à la loterie, nous voyagerions." } },
    { id: "en.afford", en: "afford", fr: "avoir les moyens de", exemple: { en: "I can't afford a new car.", fr: "Je n'ai pas les moyens d'acheter une voiture neuve." } },
    { id: "en.could", en: "could", fr: "pourrais / pourrait", exemple: { en: "If you were here, we could talk.", fr: "Si tu étais ici, nous pourrions parler." } },
    { id: "en.choose", en: "choose", fr: "choisir", exemple: { en: "Which one would you choose?", fr: "Lequel choisirais-tu ?" } },
    { id: "en.imagine", en: "imagine", fr: "imaginer", exemple: { en: "Imagine you lived on an island.", fr: "Imagine que tu vives sur une île." } },
  ],
  grammaire: `## If + prétérit, would + verbe
*If I **had** more time, I **would learn** Chinese.* Comme en français : « si j'**avais**… j'**apprendrais** ».

Le prétérit ne parle pas du passé : il marque l'**irréel**.

## Were pour tout le monde
*If I **were** rich…*, *if she **were** here…* *Was* s'entend à l'oral, mais *If I were you* est figé.

## Premier ou deuxième conditionnel ?
| Forme | Idée |
|---|---|
| *If I **have** time, I**'ll** come.* | c'est possible |
| *If I **had** time, I**'d** come.* | c'est imaginaire : je n'ai pas le temps |

## Jamais would après if
« If I would have » est **faux** en anglais standard, comme « si j'aurais ».

## La forme courte
*I'd* = *I would*, *she'd* = *she would*`,
  exercices: [
    { type: "trous", question: "If I ___ (have) time, I'd help you.", indice: "avoir", reponses: ["had"] },
    { type: "paires", paires: [["if I had", "si j'avais"], ["would", "(conditionnel)"], ["if I were you", "si j'étais toi"], ["win the lottery", "gagner à la loterie"], ["afford", "avoir les moyens de"]] },
    { type: "trous", question: "If I ___ you, I'd say yes.", indice: "être", reponses: ["were"] },
    { type: "ordre", question: "Si j'avais le temps, je t'aiderais.", mots: ["If", "I", "had", "time,", "I'd", "help", "you."], reponses: ["If I had time, I'd help you."] },
    { type: "trous", question: "What ___ you do if you were rich?", indice: "conditionnel", reponses: ["would"] },
    { type: "dictee", audio: "What would you do?", traduction: "Que ferais-tu ?", reponses: ["What would you do?"] },
    { type: "traduction", sens: "fr-en", question: "Si j'étais toi, j'accepterais.", reponses: ["If I were you, I'd accept. / If I were you, I would accept. / If I were you, I'd say yes."] },
    { type: "ecoute", audio: "If I were you, I'd accept.", traduction: "Si j'étais toi, j'accepterais.", options: ["If I were you, I'd accept.", "If we won the lottery, we'd travel.", "I can't afford a new car."], reponse: "If I were you, I'd accept." },
    { type: "traduction", sens: "fr-en", question: "Que ferais-tu ?", reponses: ["What would you do?"] },
    { type: "ordre", question: "Imagine que tu vives sur une île.", mots: ["Imagine", "you", "lived", "on", "an", "island."], reponses: ["Imagine you lived on an island."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Si j'avais une voiture, je viendrais. »", options: ["If I had a car, I'd come.", "If I would have a car, I'd come.", "If I have a car, I came."], reponse: "If I had a car, I'd come." },
    { type: "dictee", audio: "Which one would you choose?", traduction: "Lequel choisirais-tu ?", reponses: ["Which one would you choose?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« If I won the lottery… » : le locuteur pense que c'est…", options: ["peu probable", "très probable", "déjà arrivé"], reponse: "peu probable" },
  ],
});
