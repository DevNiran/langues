Cours.lecon("allemand", {
  id: "a2-u11-l02",
  titre: "Jemand, man, alle, nichts",
  objectifs: ["Dire quelqu'un, personne", "Traduire « on »", "Dire tout, chaque, quelques"],
  vocabulaire: [
    { id: "de.jemand", en: "jemand", fr: "quelqu'un", exemple: { en: "Hat jemand angerufen?", fr: "Quelqu'un a appelé ?" } },
    { id: "de.niemand", en: "niemand", fr: "personne", exemple: { en: "Niemand weiß es.", fr: "Personne ne le sait." } },
    { id: "de.etwas", en: "etwas", fr: "quelque chose / un peu", exemple: { en: "Möchten Sie etwas trinken?", fr: "Voulez-vous boire quelque chose ?" } },
    { id: "de.nichts", en: "nichts", fr: "rien", exemple: { en: "Ich habe nichts gesehen.", fr: "Je n'ai rien vu." } },
    { id: "de.man-a2-u11-l02", en: "man", fr: "on (les gens)", exemple: { en: "Hier spricht man Deutsch.", fr: "Ici, on parle allemand." } },
    { id: "de.jeder", en: "jeder", fr: "chaque / chacun", exemple: { en: "Jeder Tag ist anders.", fr: "Chaque jour est différent." } },
    { id: "de.alle", en: "alle", fr: "tous", exemple: { en: "Alle sind schon da.", fr: "Tout le monde est déjà là." } },
    { id: "de.ein-paar", en: "ein paar", fr: "quelques", exemple: { en: "Ich brauche ein paar Minuten.", fr: "J'ai besoin de quelques minutes." } },
  ],
  grammaire: `## Personne ou chose
| | Oui | Non |
|---|---|---|
| personne | *jemand* | *niemand* |
| chose | *etwas* | *nichts* |
| lieu | *irgendwo* | *nirgendwo* |

**Une seule négation** : *Ich sehe niemand**en**.* — Je **ne** vois personne. Pas de *nicht* en plus.

## On : man
- toujours au singulier : *man **sagt***
- jamais « nous » : *on y va* = ***wir** gehen*
- accusatif *einen*, datif *einem*

## Tout, chaque
| Mot | Exemple |
|---|---|
| *jed**er**, jed**e**, jed**es*** + singulier | *jeden Tag* — tous les jours |
| *alle* + pluriel | *alle Kinder* |
| *alles* | tout — *Alles ist gut.* |

## Quelque chose de + adjectif : majuscule
*etwas **Neues***, *nichts **Besonderes*** (rien de spécial)

## Paar ou paar ?
*ein **paar** Schuhe* (quelques chaussures) ; *ein **Paar** Schuhe* (une paire)`,
  exercices: [
    { type: "trous", question: "Hat ___ angerufen?", indice: "quelqu'un", reponses: ["jemand"] },
    { type: "paires", paires: [["jemand", "quelqu'un"], ["niemand", "personne"], ["etwas", "quelque chose / un peu"], ["nichts", "rien"], ["man", "on (les gens)"]] },
    { type: "trous", question: "Ich habe ___ gesehen.", indice: "rien", reponses: ["nichts"] },
    { type: "ordre", question: "Quelqu'un a appelé ?", mots: ["Hat", "jemand", "angerufen?"], reponses: ["Hat jemand angerufen?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ici, on parle allemand. »", options: ["Hier spricht man Deutsch.", "Hier sprechen man Deutsch.", "Hier spricht Mann Deutsch."], reponse: "Hier spricht man Deutsch." },
    { type: "dictee", audio: "Niemand weiß es.", traduction: "Personne ne le sait.", reponses: ["Niemand weiß es."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« tous les jours »", options: ["jeden Tag", "alle Tag", "jeder Tage"], reponse: "jeden Tag" },
    { type: "ecoute", audio: "Möchten Sie etwas trinken?", traduction: "Voulez-vous boire quelque chose ?", options: ["Möchten Sie etwas trinken?", "Ich habe nichts gesehen.", "Hier spricht man Deutsch."], reponse: "Möchten Sie etwas trinken?" },
    { type: "traduction", sens: "fr-en", question: "Personne ne le sait.", reponses: ["Niemand weiß es. / Das weiß niemand."] },
    { type: "ordre", question: "J'ai besoin de quelques minutes.", mots: ["Ich", "brauche", "ein", "paar", "Minuten."], reponses: ["Ich brauche ein paar Minuten."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« quelque chose de nouveau »", options: ["etwas Neues", "etwas neu", "etwas von neu"], reponse: "etwas Neues" },
    { type: "dictee", audio: "Alle sind schon da.", traduction: "Tout le monde est déjà là.", reponses: ["Alle sind schon da."] },
  ],
});
