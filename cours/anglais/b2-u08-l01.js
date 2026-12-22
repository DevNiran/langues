Cours.lecon("anglais", {
  id: "b2-u08-l01",
  titre: "Formel, neutre, familier : les registres",
  objectifs: ["Reconnaître le niveau de langue", "Adapter une demande", "Écrire au travail"],
  vocabulaire: [
    { id: "en.i-was-wondering-if", en: "I was wondering if", fr: "je me demandais si", exemple: { en: "I was wondering if you could help.", fr: "Je me demandais si vous pourriez m'aider." } },
    { id: "en.would-it-be-possible", en: "would it be possible", fr: "serait-il possible", exemple: { en: "Would it be possible to meet tomorrow?", fr: "Serait-il possible de se voir demain ?" } },
    { id: "en.require", en: "require", fr: "nécessiter / avoir besoin de", note: "Formel ; courant : need.", exemple: { en: "Do you require any assistance?", fr: "Avez-vous besoin d'assistance ?" } },
    { id: "en.inform", en: "inform", fr: "informer", exemple: { en: "We are pleased to inform you.", fr: "Nous avons le plaisir de vous informer." } },
    { id: "en.regarding", en: "regarding", fr: "concernant", exemple: { en: "I'm writing regarding your order.", fr: "Je vous écris au sujet de votre commande." } },
    { id: "en.guys", en: "guys", fr: "les gars / tout le monde", exemple: { en: "Hey guys, what's up?", fr: "Salut tout le monde, quoi de neuf ?" } },
    { id: "en.colleague", en: "colleague", fr: "collègue", exemple: { en: "I'll ask one of my colleagues.", fr: "Je vais demander à l'un de mes collègues." } },
    { id: "en.issue", en: "issue", fr: "problème / question", note: "Plus doux que problem.", exemple: { en: "We're having an issue with delivery.", fr: "Nous avons un problème de livraison." } },
  ],
  grammaire: `## Une même idée, trois tons
| Familier | Neutre | Formel |
|---|---|---|
| *Can you…?* | *Could you…?* | *I would be grateful if you could…* |
| *Sorry!* | *I'm sorry.* | *We apologise for…* |
| *Thanks!* | *Thank you.* | *I would like to thank you for…* |
| *get* | *receive* | *obtain* |
| *kids* | *children* | *children* |

## Marques du style formel
- pas de contractions : *I am*, *do not*
- des verbes simples plutôt qu'à particule : *postpone*
- le passif : *Your order **has been sent**.*
- des formules indirectes : *I was wondering if…*

## Au travail
- *Please find attached…* — Veuillez trouver ci-joint…
- *Could you please confirm…?* — Pourriez-vous confirmer… ?
- *I'll get back to you.* — Je reviens vers vous.

## Attention
Trop de formalité entre collègues peut sembler froid. Dans le doute, le **neutre** convient partout.`,
  exercices: [
    { type: "trous", question: "I'm writing ___ your order.", indice: "concernant", reponses: ["regarding / about / concerning"] },
    { type: "paires", paires: [["I was wondering if", "je me demandais si"], ["would it be possible", "serait-il possible"], ["require", "nécessiter / avoir besoin de"], ["inform", "informer"], ["regarding", "concernant"]] },
    { type: "trous", question: "I was ___ if you could help me.", indice: "me demandais", reponses: ["wondering"] },
    { type: "ordre", question: "Je me demandais si vous pourriez m'aider.", mots: ["I", "was", "wondering", "if", "you", "could", "help."], reponses: ["I was wondering if you could help."] },
    { type: "traduction", sens: "fr-en", question: "Pourriez-vous confirmer l'heure ?", reponses: ["Could you please confirm the time? / Could you confirm the time?"] },
    { type: "dictee", audio: "Would it be possible to meet tomorrow?", traduction: "Serait-il possible de se voir demain ?", reponses: ["Would it be possible to meet tomorrow?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le plus formel :", options: ["We apologise for the delay.", "Sorry we're late!", "Oops, our bad."], reponse: "We apologise for the delay." },
    { type: "ecoute", audio: "Do you require any assistance?", traduction: "Avez-vous besoin d'assistance ?", options: ["Do you require any assistance?", "We are pleased to inform you.", "I'm writing regarding your order."], reponse: "Do you require any assistance?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À éviter dans une lettre officielle :", options: ["I wanna know if…", "I would like to know if…", "I am writing to ask if…"], reponse: "I wanna know if…" },
    { type: "ordre", question: "Nous avons un problème de livraison.", mots: ["We're", "having", "an", "issue", "with", "delivery."], reponses: ["We're having an issue with delivery."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Veuillez trouver ci-joint… »", options: ["Please find attached…", "Please to find here joined…", "Look what's inside…"], reponse: "Please find attached…" },
    { type: "dictee", audio: "I'll ask one of my colleagues.", traduction: "Je vais demander à l'un de mes collègues.", reponses: ["I'll ask one of my colleagues. / I will ask one of my colleagues."] },
  ],
});
