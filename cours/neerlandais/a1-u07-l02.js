Cours.lecon("neerlandais", {
  id: "a1-u07-l02",
  titre: "Les jours et les mois",
  objectifs: ["Dire le jour", "Donner la date", "Parler des saisons"],
  vocabulaire: [
    { id: "nl.maandag", en: "maandag", fr: "lundi", exemple: { en: "Maandag ben ik vrij.", fr: "Lundi, je suis en congé." } },
    { id: "nl.het-weekend", en: "het weekend", fr: "le week-end", exemple: { en: "In het weekend slapen we uit.", fr: "Le week-end, nous faisons la grasse matinée." } },
    { id: "nl.januari", en: "januari", fr: "janvier", exemple: { en: "In januari vriest het vaak.", fr: "En janvier, il gèle souvent." } },
    { id: "nl.de-zomer", en: "de zomer", fr: "l'été", exemple: { en: "In de zomer zwem ik veel.", fr: "En été, je nage beaucoup." } },
    { id: "nl.gisteren", en: "gisteren", fr: "hier", exemple: { en: "Gisteren was het zondag.", fr: "Hier, c'était dimanche." } },
    { id: "nl.de-week", en: "de week", fr: "la semaine", exemple: { en: "Volgende week heb ik vakantie.", fr: "La semaine prochaine, je suis en vacances." } },
  ],
  grammaire: `## Les jours
*maandag, dinsdag, woensdag, donderdag, vrijdag, zaterdag, zondag* — sans majuscule

## Les mois
*januari, februari, maart, april, mei, juni, juli, augustus, september, oktober, november, december*

## Les saisons
*de lente, de zomer, de herfst, de winter*

## Les petits mots
| Mot | Exemple |
|---|---|
| **op** + jour | *op maandag* |
| **in** + mois, saison | *in mei, in de winter* |
| **om** + heure | *om acht uur* |

## La date
*Het is 5 mei.* (*vijf mei*). Les grands jours : *Koningsdag* (27 avril), *Sinterklaas* (5 décembre).`,
  exercices: [
    { type: "trous", question: "___ maandag ben ik vrij.", indice: "(le)", reponses: ["Op"] },
    { type: "paires", paires: [["maandag", "lundi"], ["het weekend", "le week-end"], ["januari", "janvier"], ["de zomer", "l'été"], ["gisteren", "hier"]] },
    { type: "trous", question: "___ januari vriest het.", indice: "en", reponses: ["In"] },
    { type: "ordre", question: "Lundi, je suis en congé.", mots: ["Maandag", "ben", "ik", "vrij."], reponses: ["Maandag ben ik vrij."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "après « dinsdag »", options: ["woensdag", "donderdag", "maandag"], reponse: "woensdag" },
    { type: "dictee", audio: "In het weekend slapen we uit.", traduction: "Le week-end, nous faisons la grasse matinée.", reponses: ["In het weekend slapen we uit."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« mars »", options: ["maart", "mars", "markt"], reponse: "maart" },
    { type: "ecoute", audio: "In januari vriest het vaak.", traduction: "En janvier, il gèle souvent.", options: ["In januari vriest het vaak.", "In de zomer zwem ik veel.", "Gisteren was het zondag."], reponse: "In januari vriest het vaak." },
    { type: "traduction", sens: "fr-en", question: "Aujourd'hui, c'est vendredi.", reponses: ["Vandaag is het vrijdag. / Het is vandaag vrijdag. / Het is vrijdag vandaag."] },
    { type: "ordre", question: "La semaine prochaine, je suis en vacances.", mots: ["Volgende", "week", "heb", "ik", "vakantie."], reponses: ["Volgende week heb ik vakantie."] },
    { type: "dictee", audio: "Gisteren was het zondag.", traduction: "Hier, c'était dimanche.", reponses: ["Gisteren was het zondag."] },
  ],
});
