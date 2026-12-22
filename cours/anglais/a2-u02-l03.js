Cours.lecon("anglais", {
  id: "a2-u02-l03",
  titre: "Rendez-vous : le présent continu",
  objectifs: ["Parler d'un rendez-vous fixé", "Distinguer projet et rendez-vous", "Convenir d'une heure"],
  vocabulaire: [
    { id: "en.appointment", en: "appointment", fr: "rendez-vous (médecin, pro)", exemple: { en: "I have an appointment at three.", fr: "J'ai un rendez-vous à trois heures." } },
    { id: "en.meeting", en: "meeting", fr: "réunion", exemple: { en: "The meeting starts at ten.", fr: "La réunion commence à dix heures." } },
    { id: "en.busy", en: "busy", fr: "occupé", exemple: { en: "I'm busy on Friday.", fr: "Je suis occupé vendredi." } },
    { id: "en.free", en: "free", fr: "libre / gratuit", exemple: { en: "Are you free tomorrow evening?", fr: "Es-tu libre demain soir ?" } },
    { id: "en.see-you", en: "see you", fr: "on se voit / à…", exemple: { en: "See you on Monday morning!", fr: "À lundi matin !" } },
    { id: "en.date", en: "date", fr: "rendez-vous amoureux / date", note: "Attention : pas pour le médecin !", exemple: { en: "She has a date tonight.", fr: "Elle a un rendez-vous amoureux ce soir." } },
    { id: "en.cancel", en: "cancel", fr: "annuler", exemple: { en: "I have to cancel our lunch.", fr: "Je dois annuler notre déjeuner." } },
    { id: "en.on-time", en: "on time", fr: "à l'heure", exemple: { en: "Please be on time.", fr: "Sois à l'heure, s'il te plaît." } },
  ],
  grammaire: `## Le présent continu pour l'avenir
Quand c'est **fixé** (heure, lieu, autre personne prévenue) :
- *I'm seeing the doctor at four.* — Je vois le médecin à quatre heures.
- *We're having dinner with Anna on Friday.*

Il faut un repère de temps : sans lui, on comprend « en ce moment ».

## Trois futurs
| Forme | Idée |
|---|---|
| *I'll call her.* | je décide |
| *I'm going to call her.* | j'en ai l'intention |
| *I'm meeting her at six.* | c'est dans l'agenda |

## Le présent simple pour les horaires
*The train leaves at 8.15.* — trains, films, cours : c'est l'horaire officiel.`,
  exercices: [
    { type: "trous", question: "I'm ___ (see) the doctor at four.", indice: "voir", reponses: ["seeing"] },
    { type: "paires", paires: [["appointment", "rendez-vous (médecin, pro)"], ["meeting", "réunion"], ["busy", "occupé"], ["free", "libre / gratuit"], ["see you", "on se voit / à…"]] },
    { type: "trous", question: "The train ___ (leave) at 8.15. (horaire)", indice: "partir", reponses: ["leaves"] },
    { type: "ordre", question: "J'ai un rendez-vous à trois heures.", mots: ["I", "have", "an", "appointment", "at", "three."], reponses: ["I have an appointment at three."] },
    { type: "traduction", sens: "fr-en", question: "Es-tu libre samedi ?", reponses: ["Are you free on Saturday? / Are you free Saturday?"] },
    { type: "dictee", audio: "The meeting starts at ten.", traduction: "La réunion commence à dix heures.", reponses: ["The meeting starts at ten."] },
    { type: "traduction", sens: "fr-en", question: "J'ai un rendez-vous chez le médecin.", reponses: ["I have a doctor's appointment. / I have an appointment with the doctor. / I've got a doctor's appointment. / I've got an appointment with the doctor. / I have got a doctor's appointment. / I have got an appointment with the doctor."] },
    { type: "ecoute", audio: "I'm busy on Friday.", traduction: "Je suis occupé vendredi.", options: ["I'm busy on Friday.", "Are you free tomorrow evening?", "See you on Monday morning!"], reponse: "I'm busy on Friday." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je dîne avec Paul demain. »", options: ["I'm having dinner with Paul tomorrow.", "I have dinner with Paul tomorrow usually.", "I'm have dinner with Paul tomorrow."], reponse: "I'm having dinner with Paul tomorrow." },
    { type: "ordre", question: "Sois à l'heure, s'il te plaît.", mots: ["Please", "be", "on", "time."], reponses: ["Please be on time."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Un rendez-vous chez le dentiste :", options: ["an appointment", "a date", "a rendezvous"], reponse: "an appointment" },
    { type: "dictee", audio: "I have to cancel our lunch.", traduction: "Je dois annuler notre déjeuner.", reponses: ["I have to cancel our lunch."] },
  ],
});
