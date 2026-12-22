Cours.lecon("anglais", {
  id: "a2-u09-l03",
  titre: "Chez le médecin",
  objectifs: ["Décrire ses symptômes", "Comprendre le médecin", "Demander un médicament"],
  vocabulaire: [
    { id: "en.headache", en: "headache", fr: "mal de tête", exemple: { en: "I have a terrible headache.", fr: "J'ai un mal de tête affreux." } },
    { id: "en.sore-throat", en: "sore throat", fr: "mal de gorge", exemple: { en: "I've got a sore throat.", fr: "J'ai mal à la gorge." } },
    { id: "en.fever", en: "fever", fr: "fièvre", exemple: { en: "He has a high fever.", fr: "Il a une forte fièvre." } },
    { id: "en.hurt", en: "hurt", fr: "faire mal", exemple: { en: "My back hurts a lot.", fr: "J'ai très mal au dos." } },
    { id: "en.cough", en: "cough", fr: "tousser / toux", note: "Se prononce « cof ».", exemple: { en: "I've been coughing for three days.", fr: "Je tousse depuis trois jours." } },
    { id: "en.prescription", en: "prescription", fr: "ordonnance", exemple: { en: "You need a prescription for this.", fr: "Il vous faut une ordonnance pour ça." } },
    { id: "en.medicine", en: "medicine", fr: "médicament(s)", note: "« Médecin » = doctor.", exemple: { en: "Take this medicine twice a day.", fr: "Prenez ce médicament deux fois par jour." } },
    { id: "en.feel-sick", en: "feel sick", fr: "avoir la nausée", exemple: { en: "I feel sick after that meal.", fr: "J'ai la nausée après ce repas." } },
  ],
  grammaire: `## Dire où on a mal
| Tournure | Exemple |
|---|---|
| *I have a …ache* | *a headache*, *a stomach ache*, *toothache* |
| *My … hurts* | *My leg hurts.* |
| *I have a sore …* | *a sore throat* |
| *I have a pain in…* | *a pain in my chest* |

## Le médecin demande
- *What's the matter?* — Qu'est-ce qui ne va pas ?
- *How long have you had it?* — Depuis quand ?
- *Are you allergic to anything?* — Êtes-vous allergique ?

## En cas d'urgence
*I need a doctor.* — *Call an ambulance!* Numéros : 999 au Royaume-Uni, 911 aux États-Unis.

## Bon rétablissement
*Get well soon!* ou *I hope you feel better.*`,
  exercices: [
    { type: "trous", question: "I have a ___ throat.", indice: "douloureux", reponses: ["sore"] },
    { type: "paires", paires: [["headache", "mal de tête"], ["sore throat", "mal de gorge"], ["fever", "fièvre"], ["hurt", "faire mal"], ["cough", "tousser / toux"]] },
    { type: "trous", question: "My back ___ a lot.", indice: "fait mal", reponses: ["hurts"] },
    { type: "ordre", question: "J'ai un mal de tête affreux.", mots: ["I", "have", "a", "terrible", "headache."], reponses: ["I have a terrible headache."] },
    { type: "traduction", sens: "fr-en", question: "J'ai mal à la tête.", reponses: ["I have a headache. / I've got a headache. / My head hurts. / I have got a headache."] },
    { type: "dictee", audio: "I've got a sore throat.", traduction: "J'ai mal à la gorge.", reponses: ["I've got a sore throat. / I have got a sore throat."] },
    { type: "traduction", sens: "fr-en", question: "J'ai besoin d'un médecin.", reponses: ["I need a doctor."] },
    { type: "ecoute", audio: "He has a high fever.", traduction: "Il a une forte fièvre.", options: ["He has a high fever.", "My back hurts a lot.", "I've been coughing for three days."], reponse: "He has a high fever." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« un médecin »", options: ["a doctor", "a medicine", "a physics"], reponse: "a doctor" },
    { type: "ordre", question: "J'ai la nausée après ce repas.", mots: ["I", "feel", "sick", "after", "that", "meal."], reponses: ["I feel sick after that meal."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Qu'est-ce qui ne va pas ? »", options: ["What's the matter?", "What's the material?", "What doesn't go?"], reponse: "What's the matter?" },
    { type: "dictee", audio: "Take this medicine twice a day.", traduction: "Prenez ce médicament deux fois par jour.", reponses: ["Take this medicine twice a day."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Bon rétablissement ! »", options: ["Get well soon!", "Good health back!", "Be good soon!"], reponse: "Get well soon!" },
  ],
});
