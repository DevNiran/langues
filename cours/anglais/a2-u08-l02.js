Cours.lecon("anglais", {
  id: "a2-u08-l02",
  titre: "Les verbes à particule (1)",
  objectifs: ["Comprendre ce qu'est un verbe à particule", "En utiliser huit", "Placer le pronom"],
  vocabulaire: [
    { id: "en.turn-on", en: "turn on", fr: "allumer", exemple: { en: "Turn on the light, please.", fr: "Allume la lumière, s'il te plaît." } },
    { id: "en.turn-off", en: "turn off", fr: "éteindre", exemple: { en: "Turn off your phone.", fr: "Éteins ton téléphone." } },
    { id: "en.look-for", en: "look for", fr: "chercher", exemple: { en: "I'm looking for my keys.", fr: "Je cherche mes clés." } },
    { id: "en.find-out", en: "find out", fr: "découvrir / apprendre", exemple: { en: "How did you find out?", fr: "Comment l'as-tu appris ?" } },
    { id: "en.pick-up", en: "pick up", fr: "ramasser / aller chercher", exemple: { en: "I'll pick you up at eight.", fr: "Je passerai te prendre à huit heures." } },
    { id: "en.give-up", en: "give up", fr: "abandonner / arrêter", exemple: { en: "Don't give up now!", fr: "N'abandonne pas maintenant !" } },
    { id: "en.put-on", en: "put on", fr: "mettre (un vêtement)", exemple: { en: "Put on your coat, it's cold.", fr: "Mets ton manteau, il fait froid." } },
    { id: "en.take-off", en: "take off", fr: "enlever / décoller", exemple: { en: "The plane takes off at noon.", fr: "L'avion décolle à midi." } },
  ],
  grammaire: `## Verbe + petit mot = nouveau sens
*look* (regarder), mais *look **for*** (chercher), *look **after*** (s'occuper de). La particule change tout.

## Où mettre le complément ?
| Complément | Place |
|---|---|
| un nom | *Turn on the light.* ou *Turn the light on.* |
| un pronom | *Turn **it** on.* seulement |

« Turn on it » est **faux**.

## Les inséparables
Avec *look for*, *look after*, *get on*, le complément reste à la fin : *I'm looking for **it**.*

## Un verbe, plusieurs sens
- *take off your shoes* — enlève tes chaussures
- *the plane took off* — l'avion a décollé`,
  exercices: [
    { type: "trous", question: "I'm looking ___ my keys.", indice: "chercher", reponses: ["for"] },
    { type: "paires", paires: [["turn on", "allumer"], ["turn off", "éteindre"], ["look for", "chercher"], ["find out", "découvrir / apprendre"], ["pick up", "ramasser / aller chercher"]] },
    { type: "trous", question: "Don't give ___!", indice: "abandonner", reponses: ["up"] },
    { type: "ordre", question: "Allume la lumière, s'il te plaît.", mots: ["Turn", "on", "the", "light,", "please."], reponses: ["Turn on the light, please."] },
    { type: "trous", question: "Turn ___ your phone, the film is starting.", indice: "éteindre", reponses: ["off"] },
    { type: "dictee", audio: "Turn off your phone.", traduction: "Éteins ton téléphone.", reponses: ["Turn off your phone."] },
    { type: "traduction", sens: "fr-en", question: "Allume la lumière.", reponses: ["Turn on the light. / Turn the light on. / Switch on the light. / Switch the light on."] },
    { type: "ecoute", audio: "I'm looking for my keys.", traduction: "Je cherche mes clés.", options: ["I'm looking for my keys.", "How did you find out?", "I'll pick you up at eight."], reponse: "I'm looking for my keys." },
    { type: "traduction", sens: "fr-en", question: "Je passerai te prendre à huit heures.", reponses: ["I'll pick you up at eight. / I'll pick you up at eight o'clock. / I'll pick you up at 8. / I will pick you up at eight. / I will pick you up at eight o'clock. / I will pick you up at 8."] },
    { type: "ordre", question: "L'avion décolle à midi.", mots: ["The", "plane", "takes", "off", "at", "noon."], reponses: ["The plane takes off at noon."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Éteins-la. »", options: ["Turn it off.", "Turn off it.", "Off turn it."], reponse: "Turn it off." },
    { type: "dictee", audio: "Put on your coat, it's cold.", traduction: "Mets ton manteau, il fait froid.", reponses: ["Put on your coat, it's cold. / Put on your coat, it is cold."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Enlève tes chaussures. »", options: ["Take off your shoes.", "Put off your shoes.", "Get off your shoes."], reponse: "Take off your shoes." },
  ],
});
