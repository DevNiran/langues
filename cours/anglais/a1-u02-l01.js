Cours.lecon("anglais", {
  id: "a1-u02-l01",
  titre: "I am / you are",
  objectifs: ["Conjuguer « to be » avec I et you", "Utiliser les formes contractées I'm et you're", "Dire d'où l'on vient et ce que l'on est"],
  vocabulaire: [
    { id: "en.to-be", en: "to be", fr: "être", note: "Le verbe le plus important de l'anglais. Il est irrégulier.", exemple: { en: "I am a student.", fr: "Je suis étudiant." } },
    { id: "en.i-am", en: "I am", fr: "je suis", note: "À l'oral, on dit presque toujours la forme courte : « I'm ».", exemple: { en: "I am Paul.", fr: "Je suis Paul." } },
    { id: "en.you-are", en: "you are", fr: "tu es / vous êtes", note: "Forme courte : « you're ».", exemple: { en: "You are my friend.", fr: "Tu es mon ami." } },
    { id: "en.a-student", en: "a student", fr: "un étudiant / une étudiante", exemple: { en: "I'm a student.", fr: "Je suis étudiant." } },
    { id: "en.a-teacher", en: "a teacher", fr: "un professeur / une professeure", note: "Le « ea » se prononce « i » long : « ti-tcheur ».", exemple: { en: "You're a teacher.", fr: "Vous êtes professeur." } },
    { id: "en.a-friend", en: "a friend", fr: "un ami / une amie", exemple: { en: "You're a good friend.", fr: "Tu es un bon ami." } },
    { id: "en.from", en: "from", fr: "de (provenance)", exemple: { en: "I'm from Paris.", fr: "Je viens de Paris." } },
    { id: "en.here", en: "here", fr: "ici", exemple: { en: "I'm here.", fr: "Je suis ici." } },
    { id: "en.happy", en: "happy", fr: "heureux / heureuse / content(e)", note: "Le « h » se prononce.", exemple: { en: "I'm very happy.", fr: "Je suis très content." } },
    { id: "en.tired", en: "tired", fr: "fatigué(e)", exemple: { en: "You're tired today.", fr: "Tu es fatigué aujourd'hui." } },
    { id: "en.right", en: "right", fr: "qui a raison / correct", note: "« You're right » = tu as raison. En anglais, on « est » raison : on utilise « to be », pas « to have ».", exemple: { en: "You're right!", fr: "Tu as raison !" } },
    { id: "en.hungry", en: "hungry", fr: "qui a faim", note: "« I'm hungry » = j'ai faim. Encore « to be » là où le français utilise « avoir ».", exemple: { en: "I'm hungry.", fr: "J'ai faim." } },
  ],
  grammaire: `## Le verbe to be (être) : I et you
| Forme complète | Forme contractée | Français |
|---|---|---|
| *I am* | *I'm* | je suis |
| *you are* | *you're* | tu es / vous êtes |

À l'oral et dans les messages, on utilise **presque toujours la forme contractée**. La forme complète sert à l'écrit soigné ou pour insister.

## L'article a devant un métier
En anglais, on met **a** devant un métier, contrairement au français :
- *I'm **a** student.* — Je suis étudiant. (pas *I'm student*)
- *You're **a** teacher.* — Vous êtes professeur.

## Dire d'où l'on vient : from
- *I'm **from** Lyon.* — Je viens de Lyon. (mot à mot : je suis de Lyon)

## Piège : être ou avoir ?
Certaines expressions utilisent **to be** en anglais mais **avoir** en français :
- *I'm hungry.* — J'ai faim.
- *You're right.* — Tu as raison.
- *I'm twenty.* — J'ai vingt ans (on le verra dans l'unité 3).`,
  exercices: [
    { type: "paires", paires: [["I am", "je suis"], ["you are", "tu es"], ["tired", "fatigué"], ["happy", "content"], ["here", "ici"]] },
    { type: "trous", question: "I ___ a student.", indice: "suis", reponses: ["am"] },
    { type: "trous", question: "You ___ my friend.", indice: "es", reponses: ["are"] },
    { type: "qcm", consigne: "Quelle est la forme contractée de « you are » ?", question: "you are", options: ["you're", "your", "you'm"], reponse: "you're", explication: "« your » veut dire « ton/votre ». La contraction de « you are » est « you're »." },
    { type: "traduction", sens: "fr-en", question: "Je suis étudiant.", reponses: ["I'm a student. / I am a student."], explication: "N'oubliez pas l'article « a » devant un métier : « I'm a student »." },
    { type: "traduction", sens: "fr-en", question: "Tu as raison !", reponses: ["You're right! / You are right!"], explication: "En anglais, on dit « être raison » : « You're right »." },
    { type: "ecoute", audio: "I'm from Paris.", traduction: "Je viens de Paris.", options: ["I'm from Paris.", "I'm in Paris.", "You're from Paris."], reponse: "I'm from Paris." },
    { type: "traduction", sens: "fr-en", question: "J'ai faim.", reponses: ["I'm hungry. / I am hungry."], explication: "« Avoir faim » se dit avec « to be » : « I'm hungry »." },
    { type: "ordre", question: "Vous êtes professeur.", mots: ["You're", "a", "teacher."], reponses: ["You're a teacher."] },
    { type: "traduction", sens: "en-fr", question: "You're tired today.", reponses: ["Tu es fatigué aujourd'hui. / Vous êtes fatigué aujourd'hui. / Tu es fatiguée aujourd'hui. / Vous êtes fatiguée aujourd'hui."] },
    { type: "dictee", audio: "I'm very happy.", traduction: "Je suis très content. / Je suis très contente. / Je suis très heureux. / Je suis très heureuse.", reponses: ["I'm very happy. / I am very happy."] },
    { type: "qcm", consigne: "Quelle phrase est correcte ?", question: "« Je suis professeur. »", options: ["I'm a teacher.", "I'm teacher.", "I have a teacher."], reponse: "I'm a teacher." },
    { type: "traduction", sens: "fr-en", question: "Bonjour, je suis Paul. Je viens de Lyon.", reponses: ["Hello, I'm Paul. I'm from Lyon. / Hi, I'm Paul. I'm from Lyon. / Hello, I am Paul. I am from Lyon. / Hi, I am Paul. I am from Lyon."] },
    { type: "dictee", audio: "You're a good friend.", traduction: "Tu es un bon ami. / Tu es une bonne amie.", reponses: ["You're a good friend. / You are a good friend."] },
    { type: "traduction", sens: "en-fr", question: "I'm here.", reponses: ["Je suis ici. / Je suis là."] },
  ],
});
