Cours.lecon("anglais", {
  id: "b1-u05-l03",
  titre: "Could you tell me where… ? La question polie",
  objectifs: ["Poser une question indirecte", "Garder l'ordre normal", "Paraître poli"],
  vocabulaire: [
    { id: "en.could-you-tell-me", en: "could you tell me", fr: "pourriez-vous me dire", exemple: { en: "Could you tell me where the station is?", fr: "Pourriez-vous me dire où est la gare ?" } },
    { id: "en.do-you-know-if", en: "do you know if", fr: "savez-vous si", exemple: { en: "Do you know if the bank is open?", fr: "Savez-vous si la banque est ouverte ?" } },
    { id: "en.i-d-like-to-know", en: "I'd like to know", fr: "j'aimerais savoir", exemple: { en: "I'd like to know how much it costs.", fr: "J'aimerais savoir combien ça coûte." } },
    { id: "en.do-you-happen-to-know", en: "do you happen to know", fr: "sauriez-vous par hasard", exemple: { en: "Do you happen to know his name?", fr: "Sauriez-vous par hasard comment il s'appelle ?" } },
    { id: "en.i-have-no-idea", en: "I have no idea", fr: "je n'en ai aucune idée", exemple: { en: "I have no idea what she wants.", fr: "Je n'ai aucune idée de ce qu'elle veut." } },
    { id: "en.ask-a-favour", en: "ask a favour", fr: "demander un service", exemple: { en: "Could I ask you a favour?", fr: "Pourrais-je vous demander un service ?" } },
  ],
  grammaire: `## La question se cache dans une phrase
| Directe | Indirecte, plus polie |
|---|---|
| *Where **is the station**?* | *Could you tell me where **the station is**?* |
| *What time **does it open**?* | *Do you know what time **it opens**?* |
| *Is it far?* | *Do you know **if** it's far?* |

Une seule inversion par question : elle est déjà faite dans *Could you…* ou *Do you…*

## Débuts utiles
- *Could you tell me…?*
- *Do you know…?*
- *I was wondering…* — très poli, sans point d'interrogation
- *Have you any idea…?*

## Aussi avec I don't know
*I don't know **where he is**.* — jamais « where is he ».

## L'erreur classique
« Can you tell me where is the station? » : on l'entend, mais c'est faux. Le verbe va **à la fin**.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle phrase est correcte ?", options: ["Do you know where he lives?", "Do you know where does he live?", "Do you know where lives he?"], reponse: "Do you know where he lives?" },
    { type: "paires", paires: [["could you tell me", "pourriez-vous me dire"], ["do you know if", "savez-vous si"], ["I'd like to know", "j'aimerais savoir"], ["do you happen to know", "sauriez-vous par hasard"], ["I have no idea", "je n'en ai aucune idée"]] },
    { type: "trous", question: "Could you tell me what time it ___ (open)?", indice: "ouvre", reponses: ["opens"] },
    { type: "ordre", question: "Pourriez-vous me dire où est la gare ?", mots: ["Could", "you", "tell", "me", "where", "the", "station", "is?"], reponses: ["Could you tell me where the station is?"] },
    { type: "traduction", sens: "fr-en", question: "Je ne sais pas où il est.", reponses: ["I don't know where he is. / I do not know where he is."] },
    { type: "dictee", audio: "Do you know if the bank is open?", traduction: "Savez-vous si la banque est ouverte ?", reponses: ["Do you know if the bank is open?"] },
    { type: "traduction", sens: "fr-en", question: "Savez-vous si la banque est ouverte ?", reponses: ["Do you know if the bank is open? / Do you know whether the bank is open?"] },
    { type: "ecoute", audio: "I'd like to know how much it costs.", traduction: "J'aimerais savoir combien ça coûte.", options: ["I'd like to know how much it costs.", "Do you happen to know his name?", "I have no idea what she wants."], reponse: "I'd like to know how much it costs." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Is it far? » en plus poli :", options: ["Do you know if it's far?", "Do you know is it far?", "Do you know if is it far?"], reponse: "Do you know if it's far?" },
    { type: "ordre", question: "Pourrais-je vous demander un service ?", mots: ["Could", "I", "ask", "you", "a", "favour?"], reponses: ["Could I ask you a favour?"] },
    { type: "dictee", audio: "I have no idea what she wants.", traduction: "Je n'ai aucune idée de ce qu'elle veut.", reponses: ["I have no idea what she wants."] },
  ],
});
