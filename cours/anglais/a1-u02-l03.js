Cours.lecon("anglais", {
  id: "a1-u02-l03",
  titre: "Négation et questions avec to be",
  objectifs: ["Former la négation : isn't, aren't, I'm not", "Poser une question en inversant le verbe", "Répondre par des réponses courtes : Yes, I am / No, she isn't"],
  vocabulaire: [
    { id: "en.not", en: "not", fr: "ne… pas", note: "Se place juste après le verbe « to be ».", exemple: { en: "I'm not tired.", fr: "Je ne suis pas fatigué." } },
    { id: "en.isn-t", en: "isn't", fr: "n'est pas", note: "Contraction de « is not ».", exemple: { en: "She isn't here.", fr: "Elle n'est pas ici." } },
    { id: "en.aren-t", en: "aren't", fr: "ne sont pas / n'es pas / n'êtes pas", note: "Contraction de « are not ».", exemple: { en: "They aren't students.", fr: "Ils ne sont pas étudiants." } },
    { id: "en.are-you", en: "are you…?", fr: "es-tu… ? / êtes-vous… ?", exemple: { en: "Are you tired?", fr: "Tu es fatigué ?" } },
    { id: "en.is-he", en: "is he…?", fr: "est-il… ?", exemple: { en: "Is he a teacher?", fr: "Est-ce qu'il est professeur ?" } },
    { id: "en.yes-i-am", en: "yes, I am", fr: "oui (je le suis)", note: "Réponse courte : on ne contracte jamais à la fin (« Yes, I'm » est faux).", exemple: { en: "Are you a student? — Yes, I am.", fr: "Tu es étudiant ? — Oui." } },
    { id: "en.no-i-m-not", en: "no, I'm not", fr: "non (je ne le suis pas)", exemple: { en: "Are you hungry? — No, I'm not.", fr: "Tu as faim ? — Non." } },
    { id: "en.where", en: "where", fr: "où", exemple: { en: "Where are you from?", fr: "D'où viens-tu ?" } },
    { id: "en.who", en: "who", fr: "qui", exemple: { en: "Who is she?", fr: "Qui est-elle ?" } },
    { id: "en.married", en: "married", fr: "marié(e)", exemple: { en: "Are you married?", fr: "Tu es marié ?" } },
    { id: "en.ready", en: "ready", fr: "prêt(e)", exemple: { en: "Are you ready?", fr: "Tu es prêt ?" } },
  ],
  grammaire: `## La négation : on ajoute not
| Complète | Contractée | Français |
|---|---|---|
| *I am not* | *I'm not* | je ne suis pas |
| *you are not* | *you aren't* | tu n'es pas |
| *he/she/it is not* | *he/she/it isn't* | il/elle n'est pas |
| *we/they are not* | *we/they aren't* | nous ne sommes pas / ils ne sont pas |

Attention : avec **I**, il n'existe pas de contraction « amn't ». On dit toujours *I'm not*.

## La question : on inverse
On place le verbe **avant** le sujet :
- *You are tired.* → ***Are you** tired?* — Tu es fatigué ?
- *She is a teacher.* → ***Is she** a teacher?* — Elle est professeure ?

Avec un mot interrogatif, il se place en premier :
- ***Where** are you from?* — D'où viens-tu ?
- ***Who** is he?* — Qui est-il ?

## Les réponses courtes
En anglais, on évite le simple *Yes* ou *No* : on reprend le sujet et le verbe.
- *Are you ready?* — *Yes, I **am**.* / *No, I'**m not**.*
- *Is she married?* — *Yes, she **is**.* / *No, she **isn't**.*

Une réponse courte **positive** n'est jamais contractée : *Yes, I am* (et non « Yes, I'm »).`,
  exercices: [
    { type: "trous", question: "She ___ here. (n'est pas)", indice: "n'est pas", reponses: ["isn't / is not"] },
    { type: "trous", question: "I'm ___ tired.", indice: "pas", reponses: ["not"] },
    { type: "qcm", consigne: "Quelle est la bonne question ?", question: "« Tu es prêt ? »", options: ["Are you ready?", "You are ready?", "Is you ready?"], reponse: "Are you ready?", explication: "Pour poser une question, on inverse : le verbe passe devant le sujet." },
    { type: "ordre", question: "Est-ce qu'il est professeur ?", mots: ["Is", "he", "a", "teacher?"], reponses: ["Is he a teacher?"] },
    { type: "traduction", sens: "fr-en", question: "Ils ne sont pas étudiants.", reponses: ["They aren't students. / They are not students. / They're not students."] },
    { type: "qcm", consigne: "Are you a student? Répondez « oui ».", question: "Are you a student?", options: ["Yes, I am.", "Yes, I'm.", "Yes, I are."], reponse: "Yes, I am.", explication: "Une réponse courte positive ne se contracte jamais : « Yes, I am »." },
    { type: "traduction", sens: "fr-en", question: "D'où viens-tu ?", reponses: ["Where are you from?"], explication: "« from » se place à la fin de la question : « Where are you from? »." },
    { type: "ecoute", audio: "Is she married?", traduction: "Est-ce qu'elle est mariée ?", options: ["Is she married?", "She is married.", "Are they married?"], reponse: "Is she married?" },
    { type: "traduction", sens: "en-fr", question: "Who is she?", reponses: ["Qui est-elle ? / Qui est-ce ? / C'est qui ?"] },
    { type: "trous", question: "Is he hungry? — No, he ___.", indice: "n'est pas", reponses: ["isn't"] },
    { type: "dictee", audio: "Are you tired? — No, I'm not.", traduction: "Tu es fatigué ? — Non.", reponses: ["Are you tired? No, I'm not. / Are you tired? No, I am not."] },
    { type: "traduction", sens: "fr-en", question: "Je ne suis pas marié.", reponses: ["I'm not married. / I am not married."] },
    { type: "qcm", consigne: "Quelle phrase est correcte ?", question: "« Je ne suis pas prêt. »", options: ["I'm not ready.", "I amn't ready.", "I not ready."], reponse: "I'm not ready." },
    { type: "dictee", audio: "Where are you from?", traduction: "D'où viens-tu ? / D'où venez-vous ?", reponses: ["Where are you from?"] },
    { type: "traduction", sens: "fr-en", question: "Est-ce qu'ils sont ici ? — Oui.", reponses: ["Are they here? Yes, they are."] },
  ],
});
