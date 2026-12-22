Cours.lecon("anglais", {
  id: "c1-u01-l01",
  titre: "Never have I seen… : l'inversion",
  objectifs: ["Reconnaître l'inversion après un mot négatif", "La former avec le bon auxiliaire", "Savoir quand elle convient"],
  vocabulaire: [
    { id: "en.rarely", en: "rarely", fr: "rarement", exemple: { en: "Rarely do we see such talent.", fr: "Il est rare que nous voyions un tel talent." } },
    { id: "en.not-only", en: "not only", fr: "non seulement", exemple: { en: "Not only did he lie, he also stole.", fr: "Non seulement il a menti, mais il a aussi volé." } },
    { id: "en.no-sooner", en: "no sooner", fr: "à peine", exemple: { en: "No sooner had I arrived than it rained.", fr: "À peine étais-je arrivé qu'il a plu." } },
    { id: "en.under-no-circumstances", en: "under no circumstances", fr: "en aucun cas", exemple: { en: "Under no circumstances should you open it.", fr: "Vous ne devez l'ouvrir en aucun cas." } },
    { id: "en.little-did-i-know", en: "little did I know", fr: "j'étais loin de me douter", exemple: { en: "Little did I know what was coming.", fr: "J'étais loin de me douter de ce qui m'attendait." } },
    { id: "en.hardly", en: "hardly", fr: "à peine / presque pas", note: "Rien à voir avec hard (dur).", exemple: { en: "I can hardly hear you.", fr: "Je t'entends à peine." } },
    { id: "en.only-then", en: "only then", fr: "alors seulement", exemple: { en: "Only then did I understand.", fr: "Alors seulement, j'ai compris." } },
    { id: "en.witness", en: "witness", fr: "être témoin de", exemple: { en: "Never have I witnessed such courage.", fr: "Jamais je n'ai été témoin d'un tel courage." } },
  ],
  grammaire: `## Le principe
Un mot **négatif ou restrictif** en tête de phrase entraîne l'ordre de la question :
- *I have never seen this.* → ***Never have I** seen this.*
- *He rarely speaks.* → ***Rarely does he** speak.*

Sans auxiliaire, on ajoute *do / does / did*.

## Les déclencheurs
| Expression | Exemple |
|---|---|
| *never, rarely, seldom* | *Seldom do we agree.* |
| *not only… but also* | *Not only is it cheap, but it also works.* |
| *no sooner… than* | *No sooner had we left than it rained.* |
| *hardly… when* | *Hardly had we left when it rained.* |
| *only then, only when* | *Only when he left did I relax.* |

## Où tombe l'inversion ?
Avec *only when*, elle porte sur la **seconde** partie : *Only when he left **did I** relax.*

## Le registre
Style soutenu : discours, presse, littérature. À l'oral quotidien, l'effet est dramatique ou humoristique.`,
  exercices: [
    { type: "trous", question: "Never ___ I seen such a mess.", indice: "auxiliaire", reponses: ["have"] },
    { type: "paires", paires: [["rarely", "rarement"], ["not only", "non seulement"], ["no sooner", "à peine"], ["under no circumstances", "en aucun cas"], ["little did I know", "j'étais loin de me douter"]] },
    { type: "trous", question: "Not only ___ he lie, he also stole.", indice: "auxiliaire du passé", reponses: ["did"] },
    { type: "ordre", question: "Il est rare que nous voyions un tel talent.", mots: ["Rarely", "do", "we", "see", "such", "talent."], reponses: ["Rarely do we see such talent."] },
    { type: "trous", question: "No sooner had I arrived ___ it rained.", indice: "que", reponses: ["than"] },
    { type: "dictee", audio: "Not only did he lie, he also stole.", traduction: "Non seulement il a menti, mais il a aussi volé.", reponses: ["Not only did he lie, he also stole."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle phrase est correcte ?", options: ["Rarely does she complain.", "Rarely she complains does.", "Rarely she does complain so."], reponse: "Rarely does she complain." },
    { type: "ecoute", audio: "No sooner had I arrived than it rained.", traduction: "À peine étais-je arrivé qu'il a plu.", options: ["No sooner had I arrived than it rained.", "Under no circumstances should you open it.", "Little did I know what was coming."], reponse: "No sooner had I arrived than it rained." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I hardly know him. »", options: ["Je le connais à peine.", "Je le connais très bien.", "Il est dur à connaître."], reponse: "Je le connais à peine." },
    { type: "ordre", question: "Jamais je n'ai été témoin d'un tel courage.", mots: ["Never", "have", "I", "witnessed", "such", "courage."], reponses: ["Never have I witnessed such courage."] },
    { type: "traduction", sens: "fr-en", question: "Alors seulement, j'ai compris.", reponses: ["Only then did I understand."] },
    { type: "dictee", audio: "Only then did I understand.", traduction: "Alors seulement, j'ai compris.", reponses: ["Only then did I understand."] },
  ],
});
