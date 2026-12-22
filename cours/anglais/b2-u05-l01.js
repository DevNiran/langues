Cours.lecon("anglais", {
  id: "b2-u05-l01",
  titre: "I'll be working, I'll have finished : le futur en détail",
  objectifs: ["Décrire une action en cours dans l'avenir", "Dire ce qui sera terminé", "Poser une question discrète"],
  vocabulaire: [
    { id: "en.will-be-doing", en: "will be doing", fr: "sera en train de faire", exemple: { en: "I'll be working at that time.", fr: "Je serai en train de travailler à cette heure-là." } },
    { id: "en.will-have-done", en: "will have done", fr: "aura fait", exemple: { en: "I'll have finished by Friday.", fr: "J'aurai fini d'ici vendredi." } },
    { id: "en.by-b2-u05-l01", en: "by", fr: "d'ici / avant", exemple: { en: "We must reply by Monday.", fr: "Nous devons répondre d'ici lundi." } },
    { id: "en.this-time-tomorrow", en: "this time tomorrow", fr: "demain à la même heure", exemple: { en: "This time tomorrow, I'll be flying.", fr: "Demain à la même heure, je serai dans l'avion." } },
    { id: "en.be-about-to", en: "be about to", fr: "être sur le point de", exemple: { en: "I was about to call you.", fr: "J'étais sur le point de t'appeler." } },
    { id: "en.be-due-to", en: "be due to", fr: "être prévu pour", exemple: { en: "The plane is due to land soon.", fr: "L'avion doit bientôt atterrir." } },
    { id: "en.deadline", en: "deadline", fr: "date limite", exemple: { en: "The deadline is next Thursday.", fr: "La date limite est jeudi prochain." } },
    { id: "en.in-two-years-time", en: "in two years' time", fr: "dans deux ans", exemple: { en: "Where will you be in two years' time?", fr: "Où seras-tu dans deux ans ?" } },
  ],
  grammaire: `## Futur continu : will be + -ing
- **En cours** à un moment futur : *At 8 pm, I**'ll be having** dinner.*
- **Question discrète**, sans pression : *Will you **be using** the car tonight?*

## Futur antérieur : will have + participe
**Terminé** avant un moment futur : *By 2030, they**'ll have built** the bridge.*

Avec une durée : *In June, I'll have been working here for ten years.*

## By ou until ?
| Mot | Sens | Exemple |
|---|---|---|
| by | au plus tard | *Finish it **by** Friday.* |
| until | en continu jusqu'à | *Work **until** Friday.* |

## Juste avant
- *I'm **about to** leave.* — Je suis sur le point de partir.
- *She's **due to** arrive at six.* — Elle doit arriver à six heures.

## Toujours pas de will après when
*When you arrive, I**'ll have left**.*`,
  exercices: [
    { type: "trous", question: "This time tomorrow, I'll be ___ (fly) to Rome.", indice: "voler", reponses: ["flying"] },
    { type: "paires", paires: [["will be doing", "sera en train de faire"], ["will have done", "aura fait"], ["by", "d'ici / avant"], ["this time tomorrow", "demain à la même heure"], ["be about to", "être sur le point de"]] },
    { type: "trous", question: "I'll ___ finished by Friday.", indice: "auxiliaire", reponses: ["have"] },
    { type: "ordre", question: "Je serai en train de travailler à cette heure-là.", mots: ["I'll", "be", "working", "at", "that", "time."], reponses: ["I'll be working at that time."] },
    { type: "trous", question: "Please reply ___ Monday. (au plus tard)", indice: "d'ici", reponses: ["by"] },
    { type: "dictee", audio: "I'll have finished by Friday.", traduction: "J'aurai fini d'ici vendredi.", reponses: ["I'll have finished by Friday. / I will have finished by Friday."] },
    { type: "traduction", sens: "fr-en", question: "J'étais sur le point de partir.", reponses: ["I was about to leave. / I was about to go."] },
    { type: "ecoute", audio: "We must reply by Monday.", traduction: "Nous devons répondre d'ici lundi.", options: ["We must reply by Monday.", "This time tomorrow, I'll be flying.", "I was about to call you."], reponse: "We must reply by Monday." },
    { type: "traduction", sens: "fr-en", question: "J'aurai fini d'ici lundi.", reponses: ["I'll have finished by Monday. / I'll be finished by Monday. / I'll be done by Monday. / I will have finished by Monday. / I will be finished by Monday. / I will be done by Monday."] },
    { type: "ordre", question: "Où seras-tu dans deux ans ?", mots: ["Where", "will", "you", "be", "in", "two", "years'", "time?"], reponses: ["Where will you be in two years' time?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Reste jusqu'à vendredi. »", options: ["Stay until Friday.", "Stay by Friday.", "Stay for Friday."], reponse: "Stay until Friday." },
    { type: "dictee", audio: "The deadline is next Thursday.", traduction: "La date limite est jeudi prochain.", reponses: ["The deadline is next Thursday."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Quand tu arriveras, je serai parti. »", options: ["When you arrive, I'll have left.", "When you'll arrive, I'll have left.", "When you arrive, I have left."], reponse: "When you arrive, I'll have left." },
  ],
});
