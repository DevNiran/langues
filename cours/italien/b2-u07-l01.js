Cours.lecon("italien", {
  id: "b2-u07-l01",
  titre: "L'oral rapide",
  objectifs: ["Comprendre l'italien rapide", "Repérer les élisions", "Décoder les raccourcis"],
  vocabulaire: [
    { id: "it.sto", en: "'sto", fr: "ce (oral, pour questo)", exemple: { en: "Che vuole 'sto tipo?", fr: "Qu'est-ce qu'il veut, ce type ?" } },
    { id: "it.c-ho", en: "c'ho", fr: "j'ai (oral)", exemple: { en: "C'ho fame, andiamo!", fr: "J'ai faim, on y va !" } },
    { id: "it.un-attimo", en: "un attimo", fr: "un instant", exemple: { en: "Un attimo, arrivo subito.", fr: "Un instant, j'arrive tout de suite." } },
    { id: "it.cosa-c-entra", en: "cosa c'entra", fr: "quel rapport", exemple: { en: "Scusa, ma cosa c'entra?", fr: "Pardon, mais quel est le rapport ?" } },
    { id: "it.ormai", en: "ormai", fr: "désormais / maintenant (trop tard)", exemple: { en: "Ormai è troppo tardi.", fr: "Maintenant, c'est trop tard." } },
    { id: "it.ma-va", en: "ma va", fr: "n'importe quoi / mais non", exemple: { en: "Ma va, non è vero!", fr: "Mais non, ce n'est pas vrai !" } },
  ],
  grammaire: `## Ce qui tombe
| Écrit | Entendu |
|---|---|
| *questo* | « 'sto » |
| *andare* | « andà » (Rome) |
| *va bene* | « vabbè » |
| *che cosa* | « cosa » (nord), « che » (sud) |
| *io ho* | « c'ho » (prononcé « tcho ») |

## Ce qui s'allonge
Après un mot court accentué, la consonne double : *a casa* → « accasa », *che fai* → « cheffai » (centre et sud).

## S'accrocher
Repérez la syllabe **accentuée**, longue et claire. Le reste défile, mais aucune voyelle finale ne disparaît vraiment dans l'italien standard.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« vabbè » =", options: ["va bene", "va via", "va bello"], reponse: "va bene" },
    { type: "paires", paires: [["'sto", "ce (oral, pour questo)"], ["c'ho", "j'ai (oral)"], ["un attimo", "un instant"], ["cosa c'entra", "quel rapport"], ["ormai", "désormais / maintenant (trop tard)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 'sto tipo » =", options: ["ce type", "je suis un type", "cent types"], reponse: "ce type" },
    { type: "ordre", question: "Qu'est-ce qu'il veut, ce type ?", mots: ["Che", "vuole", "'sto", "tipo?"], reponses: ["Che vuole 'sto tipo?"] },
    { type: "trous", question: "« c'ho fame » = ___ fame", indice: "forme standard", reponses: ["ho"] },
    { type: "dictee", audio: "C'ho fame, andiamo!", traduction: "J'ai faim, on y va !", reponses: ["C'ho fame, andiamo!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Cosa c'entra? »", options: ["Quel rapport ?", "Qui entre ?", "C'est au centre ?"], reponse: "Quel rapport ?" },
    { type: "ecoute", audio: "Un attimo, arrivo subito.", traduction: "Un instant, j'arrive tout de suite.", options: ["Un attimo, arrivo subito.", "Scusa, ma cosa c'entra?", "Ormai è troppo tardi."], reponse: "Un attimo, arrivo subito." },
    { type: "traduction", sens: "fr-en", question: "Maintenant, c'est trop tard.", reponses: ["Ormai è troppo tardi."] },
    { type: "ordre", question: "Mais non, ce n'est pas vrai !", mots: ["Ma", "va,", "non", "è", "vero!"], reponses: ["Ma va, non è vero!"] },
    { type: "dictee", audio: "Ormai è troppo tardi.", traduction: "Maintenant, c'est trop tard.", reponses: ["Ormai è troppo tardi."] },
  ],
});
