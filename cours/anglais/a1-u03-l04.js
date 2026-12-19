Cours.lecon("anglais", {
  id: "a1-u03-l04",
  titre: "Jours et mois",
  objectifs: ["Nommer les jours de la semaine", "Nommer les mois", "Utiliser on et in avec les dates"],
  vocabulaire: [
    { id: "en.monday", en: "Monday", fr: "lundi", note: "Jours et mois prennent toujours une majuscule en anglais.", exemple: { en: "See you on Monday!", fr: "À lundi !" } },
    { id: "en.tuesday", en: "Tuesday", fr: "mardi", note: "Se prononce « tiouz-deï ».", exemple: { en: "It's Tuesday today.", fr: "On est mardi aujourd'hui." } },
    { id: "en.wednesday", en: "Wednesday", fr: "mercredi", note: "Le premier « d » est muet : « wenz-deï ».", exemple: { en: "See you on Wednesday.", fr: "À mercredi." } },
    { id: "en.thursday", en: "Thursday", fr: "jeudi", note: "« th » : langue entre les dents. À ne pas confondre avec Tuesday.", exemple: { en: "Thursday is OK.", fr: "Jeudi, ça va." } },
    { id: "en.friday", en: "Friday", fr: "vendredi", exemple: { en: "It's Friday!", fr: "C'est vendredi !" } },
    { id: "en.saturday", en: "Saturday", fr: "samedi", exemple: { en: "See you on Saturday.", fr: "À samedi." } },
    { id: "en.sunday", en: "Sunday", fr: "dimanche", exemple: { en: "Sunday is a nice day.", fr: "Dimanche est une belle journée." } },
    { id: "en.day", en: "day", fr: "jour / journée", exemple: { en: "What day is it today?", fr: "Quel jour sommes-nous ?" } },
    { id: "en.week", en: "week", fr: "semaine", exemple: { en: "Seven days in a week.", fr: "Sept jours dans une semaine." } },
    { id: "en.month", en: "month", fr: "mois", exemple: { en: "Twelve months.", fr: "Douze mois." } },
    { id: "en.january", en: "January", fr: "janvier", exemple: { en: "It's cold in January.", fr: "Il fait froid en janvier." } },
    { id: "en.may", en: "May", fr: "mai", exemple: { en: "My birthday is in May.", fr: "Mon anniversaire est en mai." } },
    { id: "en.july", en: "July", fr: "juillet", note: "Accent sur la fin : « djou-LAÏ ».", exemple: { en: "See you in July!", fr: "Rendez-vous en juillet !" } },
    { id: "en.august", en: "August", fr: "août", exemple: { en: "I'm in Spain in August.", fr: "Je suis en Espagne en août." } },
    { id: "en.birthday", en: "birthday", fr: "anniversaire", exemple: { en: "When is your birthday?", fr: "Quand est ton anniversaire ?" } },
    { id: "en.when", en: "when", fr: "quand", exemple: { en: "When is your birthday?", fr: "C'est quand, ton anniversaire ?" } },
  ],
  grammaire: `## Les jours de la semaine
*Monday* (lundi) · *Tuesday* (mardi) · *Wednesday* (mercredi) · *Thursday* (jeudi) · *Friday* (vendredi) · *Saturday* (samedi) · *Sunday* (dimanche)

Ils se terminent tous par **-day** et prennent **toujours une majuscule**.

## Les mois
| | | |
|---|---|---|
| *January* | *May* | *September* |
| *February* | *June* | *October* |
| *March* | *July* | *November* |
| *April* | *August* | *December* |

Eux aussi prennent **une majuscule**. Ils ressemblent au français : la difficulté est surtout la prononciation.

## on ou in ?
- **on** + jour : ***on** Monday* — lundi, ***on** Friday* — vendredi.
- **in** + mois : ***in** May* — en mai, ***in** July* — en juillet.

Petit moyen mnémotechnique : le mois est « grand », on est **dedans** (*in*). Le jour est « petit », on est **dessus** (*on*).

## Questions utiles
- *What day is it today?* — Quel jour sommes-nous ?
- *When is your birthday?* — Quand est ton anniversaire ? — *It's **in** May.*`,
  exercices: [
    { type: "paires", paires: [["Monday", "lundi"], ["Wednesday", "mercredi"], ["Thursday", "jeudi"], ["Saturday", "samedi"], ["Sunday", "dimanche"]] },
    { type: "qcm", question: "Tuesday", audio: "Tuesday", options: ["mardi", "jeudi", "mercredi"], reponse: "mardi", explication: "Tuesday = mardi, Thursday = jeudi : attention, ils se ressemblent." },
    { type: "traduction", sens: "fr-en", question: "vendredi", reponses: ["Friday"] },
    { type: "traduction", sens: "fr-en", question: "mercredi", reponses: ["Wednesday"], explication: "Wednesday s'écrit avec un « d » muet : W-e-d-n-e-s-d-a-y." },
    { type: "trous", question: "See you ___ Monday!", indice: "on / in ?", reponses: ["on"], explication: "« on » devant un jour." },
    { type: "trous", question: "My birthday is ___ May.", indice: "on / in ?", reponses: ["in"], explication: "« in » devant un mois." },
    { type: "ecoute", audio: "Thursday", traduction: "jeudi", options: ["Thursday", "Tuesday", "Saturday"], reponse: "Thursday" },
    { type: "traduction", sens: "fr-en", question: "Quand est ton anniversaire ?", reponses: ["When is your birthday? / When's your birthday?"] },
    { type: "qcm", consigne: "Quel mois vient après June ?", question: "June → ?", options: ["July", "August", "May"], reponse: "July" },
    { type: "dictee", audio: "See you on Saturday.", traduction: "À samedi.", reponses: ["See you on Saturday."] },
    { type: "ordre", question: "Je suis en Espagne en août.", mots: ["I'm", "in", "Spain", "in", "August."], reponses: ["I'm in Spain in August."] },
    { type: "traduction", sens: "fr-en", question: "Quel jour sommes-nous ?", reponses: ["What day is it today? / What day is it?"] },
    { type: "traduction", sens: "en-fr", question: "Seven days in a week.", reponses: ["Sept jours dans une semaine. / Sept jours par semaine. / Il y a sept jours dans une semaine."] },
    { type: "dictee", audio: "My birthday is in January.", traduction: "Mon anniversaire est en janvier.", reponses: ["My birthday is in January."] },
    { type: "traduction", sens: "fr-en", question: "On est dimanche aujourd'hui.", reponses: ["It's Sunday today. / It is Sunday today. / Today is Sunday. / It's Sunday. / It is Sunday."] },
  ],
});
