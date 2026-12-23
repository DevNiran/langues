Cours.lecon("anglais", {
  id: "c1-u04-l02",
  titre: "La lettre formelle",
  objectifs: ["Ouvrir et fermer une lettre", "Postuler à un emploi", "Se plaindre avec courtoisie"],
  vocabulaire: [
    { id: "en.yours-sincerely", en: "yours sincerely", fr: "veuillez agréer… (nom connu)", note: "Avec « Dear Ms Brown ».", exemple: { en: "Yours sincerely, Paul Martin", fr: "Veuillez agréer mes salutations distinguées, Paul Martin" } },
    { id: "en.yours-faithfully", en: "yours faithfully", fr: "veuillez agréer… (nom inconnu)", note: "Avec « Dear Sir or Madam ».", exemple: { en: "Yours faithfully, Paul Martin", fr: "Je vous prie d'agréer mes salutations distinguées, Paul Martin" } },
    { id: "en.enquire-about", en: "enquire about", fr: "se renseigner sur", exemple: { en: "I am writing to enquire about prices.", fr: "Je vous écris pour me renseigner sur les prix." } },
    { id: "en.apply-for", en: "apply for", fr: "postuler à", exemple: { en: "I wish to apply for this position.", fr: "Je souhaite postuler à ce poste." } },
    { id: "en.complain-about", en: "complain about", fr: "se plaindre de", exemple: { en: "I am writing to complain about the service.", fr: "Je vous écris pour me plaindre du service." } },
    { id: "en.enclose", en: "enclose", fr: "joindre (à une lettre)", note: "Par e-mail : attach.", exemple: { en: "I enclose a copy of my CV.", fr: "Je joins une copie de mon CV." } },
  ],
  grammaire: `## Ouvrir et fermer vont par deux
| Début | Fin |
|---|---|
| *Dear Sir or Madam,* | *Yours faithfully,* |
| *Dear Ms Brown,* | *Yours sincerely,* |

Aux États-Unis : *Sincerely,* dans tous les cas, et deux-points après le nom : *Dear Ms. Brown:*

## Le corps de la lettre
| Étape | Formule |
|---|---|
| motif | *I am writing to **enquire about / apply for / complain about**…* |
| référence | *With reference to your advertisement…* |
| demande | *I would be grateful if you could…* |
| fin | *I look forward to hearing from you.* |

## La candidature
- *I have five years' experience in…* — J'ai cinq ans d'expérience en…
- *I am available for interview at your convenience.* — Je suis disponible pour un entretien quand il vous conviendra.

## La réclamation : ferme et polie
- *I was disappointed to find that…*
- *I would like a full refund.*

Pas de contractions, et **une** idée par paragraphe.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Dear Sir or Madam » se termine par", options: ["Yours faithfully,", "Yours sincerely,", "Love,"], reponse: "Yours faithfully," },
    { type: "paires", paires: [["yours sincerely", "veuillez agréer… (nom connu)"], ["yours faithfully", "veuillez agréer… (nom inconnu)"], ["enquire about", "se renseigner sur"], ["apply for", "postuler à"], ["complain about", "se plaindre de"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Dear Ms Brown » se termine par", options: ["Yours sincerely,", "Yours faithfully,", "Bye,"], reponse: "Yours sincerely," },
    { type: "ordre", question: "Veuillez agréer mes salutations distinguées, Paul Martin", mots: ["Yours", "sincerely,", "Paul", "Martin"], reponses: ["Yours sincerely, Paul Martin"] },
    { type: "trous", question: "I wish to apply ___ this position.", indice: "(petit mot)", reponses: ["for"] },
    { type: "dictee", audio: "Yours faithfully, Paul Martin", traduction: "Je vous prie d'agréer mes salutations distinguées, Paul Martin", reponses: ["Yours faithfully, Paul Martin"] },
    { type: "trous", question: "I would be ___ if you could help.", indice: "reconnaissant", reponses: ["grateful"] },
    { type: "ecoute", audio: "I am writing to enquire about prices.", traduction: "Je vous écris pour me renseigner sur les prix.", options: ["I am writing to enquire about prices.", "I wish to apply for this position.", "I am writing to complain about the service."], reponse: "I am writing to enquire about prices." },
    { type: "traduction", sens: "fr-en", question: "Je vous écris pour me renseigner sur les prix.", reponses: ["I am writing to enquire about prices. / I'm writing to enquire about prices. / I am writing to ask about prices."] },
    { type: "ordre", question: "Je joins une copie de mon CV.", mots: ["I", "enclose", "a", "copy", "of", "my", "CV."], reponses: ["I enclose a copy of my CV."] },
    { type: "dictee", audio: "I am writing to complain about the service.", traduction: "Je vous écris pour me plaindre du service.", reponses: ["I am writing to complain about the service."] },
  ],
});
