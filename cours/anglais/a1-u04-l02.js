Cours.lecon("anglais", {
  id: "a1-u04-l02",
  titre: "Les possessifs",
  objectifs: ["Utiliser my, your, his, her, its, our, their", "Choisir his ou her selon le possesseur", "Ne pas confondre your / you're et their / they're"],
  vocabulaire: [
    { id: "en.my", en: "my", fr: "mon / ma / mes", exemple: { en: "My sister is here.", fr: "Ma sœur est ici." } },
    { id: "en.your", en: "your", fr: "ton / ta / tes / votre / vos", note: "Ne pas confondre avec « you're » (= you are). Même prononciation !", exemple: { en: "Your children are nice.", fr: "Tes enfants sont gentils." } },
    { id: "en.his", en: "his", fr: "son / sa / ses (à lui)", note: "Quand le possesseur est un homme.", exemple: { en: "Tom and his sister.", fr: "Tom et sa sœur." } },
    { id: "en.her", en: "her", fr: "son / sa / ses (à elle)", note: "Quand le possesseur est une femme.", exemple: { en: "Anna and her brother.", fr: "Anna et son frère." } },
    { id: "en.its", en: "its", fr: "son / sa / ses (chose, animal)", note: "Sans apostrophe ! « it's » = it is.", exemple: { en: "The dog and its ball.", fr: "Le chien et sa balle." } },
    { id: "en.our", en: "our", fr: "notre / nos", exemple: { en: "Our parents are in Spain.", fr: "Nos parents sont en Espagne." } },
    { id: "en.their", en: "their", fr: "leur / leurs", note: "Ne pas confondre avec « they're » (= they are) et « there » (là).", exemple: { en: "Their son is a teacher.", fr: "Leur fils est professeur." } },
    { id: "en.ball", en: "ball", fr: "balle / ballon", exemple: { en: "It's my ball.", fr: "C'est ma balle." } },
    { id: "en.house", en: "house", fr: "maison", exemple: { en: "This is our house.", fr: "Voici notre maison." } },
    { id: "en.car", en: "car", fr: "voiture", exemple: { en: "Is it your car?", fr: "C'est ta voiture ?" } },
    { id: "en.boyfriend", en: "boyfriend", fr: "petit ami / copain", exemple: { en: "Her boyfriend is English.", fr: "Son copain est anglais." } },
    { id: "en.girlfriend", en: "girlfriend", fr: "petite amie / copine", exemple: { en: "His girlfriend is Spanish.", fr: "Sa copine est espagnole." } },
  ],
  grammaire: `## Les adjectifs possessifs
| Pronom | Possessif | Français |
|---|---|---|
| I | *my* | mon, ma, mes |
| you | *your* | ton, ta, tes / votre, vos |
| he | *his* | son, sa, ses (à lui) |
| she | *her* | son, sa, ses (à elle) |
| it | *its* | son, sa, ses (chose, animal) |
| we | *our* | notre, nos |
| they | *their* | leur, leurs |

Le possessif anglais **ne change jamais** : pas de masculin/féminin ni de pluriel selon l'objet. *my brother*, *my sister*, *my parents*.

## Le grand piège : his ou her ?
En français, « sa » s'accorde avec l'objet possédé. En anglais, on regarde **le possesseur** :
- *Tom and **his** sister.* — Tom et **sa** sœur. (Tom est un homme → *his*)
- *Anna and **her** brother.* — Anna et **son** frère. (Anna est une femme → *her*)

## Les homophones à ne pas confondre
| Possessif | Contraction |
|---|---|
| *your* (ton) | *you're* (= you are) |
| *their* (leur) | *they're* (= they are) |
| *its* (son, à une chose) | *it's* (= it is) |`,
  exercices: [
    { type: "paires", paires: [["my", "mon"], ["our", "notre"], ["their", "leur"], ["your", "ton"], ["house", "maison"]] },
    { type: "qcm", consigne: "Complétez : « Tom and ___ sister. »", question: "Tom and ___ sister.", options: ["his", "her", "its"], reponse: "his", explication: "Tom est un homme : on utilise « his », même si la sœur est une femme." },
    { type: "qcm", consigne: "Complétez : « Anna and ___ brother. »", question: "Anna and ___ brother.", options: ["her", "his", "their"], reponse: "her", explication: "Anna est une femme : « her ». On regarde le possesseur, pas l'objet possédé." },
    { type: "trous", question: "We're in ___ house.", indice: "notre", reponses: ["our"] },
    { type: "trous", question: "Paul and Maria are here with ___ children.", indice: "leurs", reponses: ["their"] },
    { type: "qcm", consigne: "Quelle phrase est correcte ?", question: "« Ton copain est anglais. »", options: ["Your boyfriend is English.", "You're boyfriend is English.", "Your boyfriend is english."], reponse: "Your boyfriend is English.", explication: "« your » = ton. « you're » = you are. Et « English » prend une majuscule." },
    { type: "traduction", sens: "fr-en", question: "Anna et sa sœur.", reponses: ["Anna and her sister."] },
    { type: "traduction", sens: "fr-en", question: "Tom et sa mère.", reponses: ["Tom and his mother. / Tom and his mum. / Tom and his mom."], explication: "Le possesseur est Tom (un homme) : « his »." },
    { type: "ecoute", audio: "Their son is a teacher.", traduction: "Leur fils est professeur.", options: ["Their son is a teacher.", "There son is a teacher.", "They're son is a teacher."], reponse: "Their son is a teacher." },
    { type: "ordre", question: "C'est ta voiture ?", mots: ["Is", "it", "your", "car?"], reponses: ["Is it your car?"] },
    { type: "traduction", sens: "en-fr", question: "His girlfriend is Spanish.", reponses: ["Sa copine est espagnole. / Sa petite amie est espagnole."] },
    { type: "dictee", audio: "Our parents are in Spain.", traduction: "Nos parents sont en Espagne.", reponses: ["Our parents are in Spain."] },
    { type: "traduction", sens: "fr-en", question: "Le chien et sa balle.", reponses: ["The dog and its ball."], explication: "Pour un animal : « its », sans apostrophe." },
    { type: "dictee", audio: "Her husband is from Germany.", traduction: "Son mari vient d'Allemagne.", reponses: ["Her husband is from Germany."] },
    { type: "traduction", sens: "fr-en", question: "Voici notre maison.", reponses: ["This is our house."] },
  ],
});
