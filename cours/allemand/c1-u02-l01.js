Cours.lecon("allemand", {
  id: "c1-u02-l01",
  titre: "Les registres",
  objectifs: ["Passer du familier au soutenu", "Comprendre l'allemand administratif", "Reconnaître l'argot"],
  vocabulaire: [
    { id: "de.erhalten", en: "erhalten", fr: "recevoir (soutenu)", exemple: { en: "Wir haben Ihr Schreiben erhalten.", fr: "Nous avons reçu votre courrier." } },
    { id: "de.der-antrag", en: "der Antrag", fr: "la demande officielle", exemple: { en: "Der Antrag wurde abgelehnt.", fr: "La demande a été refusée." } },
    { id: "de.hiermit", en: "hiermit", fr: "par la présente", exemple: { en: "Hiermit kündige ich den Vertrag.", fr: "Par la présente, je résilie le contrat." } },
    { id: "de.die-kohle", en: "die Kohle", fr: "le fric / le charbon", exemple: { en: "Ich habe keine Kohle mehr.", fr: "Je n'ai plus de fric." } },
    { id: "de.quatschen", en: "quatschen", fr: "papoter", exemple: { en: "Wir haben stundenlang gequatscht.", fr: "Nous avons papoté pendant des heures." } },
    { id: "de.beantragen", en: "beantragen", fr: "demander officiellement", exemple: { en: "Ich möchte ein Visum beantragen.", fr: "Je voudrais demander un visa." } },
  ],
  grammaire: `## Trois niveaux
| Familier | Neutre | Soutenu |
|---|---|---|
| *kriegen* | *bekommen* | *erhalten* |
| *gucken* | *sehen, schauen* | *betrachten* |
| *die Kohle* | *das Geld* | *die finanziellen Mittel* |
| *kapieren* | *verstehen* | *nachvollziehen* |
| *abhauen* | *weggehen* | *sich entfernen* |

## Le style administratif : des noms partout
| Phrase simple | Beamtendeutsch |
|---|---|
| *Wenn Sie bezahlen…* | *Bei **Zahlung**…* |
| *Wir prüfen das.* | *Die **Prüfung** erfolgt…* |
| *weil es regnete* | *aufgrund des **Niederschlags*** |

## Du ou Sie ?
Le plus âgé ou le supérieur propose : *Wollen wir uns **duzen**?* En entreprise, *Sie* + nom reste fréquent.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le plus soutenu :", options: ["erhalten", "kriegen", "bekommen"], reponse: "erhalten" },
    { type: "paires", paires: [["erhalten", "recevoir (soutenu)"], ["der Antrag", "la demande officielle"], ["hiermit", "par la présente"], ["die Kohle", "le fric / le charbon"], ["quatschen", "papoter"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ich hab's kapiert. »", options: ["J'ai pigé.", "J'ai capitulé.", "J'ai copié."], reponse: "J'ai pigé." },
    { type: "ordre", question: "Nous avons reçu votre courrier.", mots: ["Wir", "haben", "Ihr", "Schreiben", "erhalten."], reponses: ["Wir haben Ihr Schreiben erhalten."] },
    { type: "trous", question: "___ kündige ich den Vertrag.", indice: "par la présente", reponses: ["Hiermit"] },
    { type: "dictee", audio: "Der Antrag wurde abgelehnt.", traduction: "La demande a été refusée.", reponses: ["Der Antrag wurde abgelehnt."] },
    { type: "trous", question: "Wollen wir uns ___?", indice: "tutoyer", reponses: ["duzen"] },
    { type: "ecoute", audio: "Hiermit kündige ich den Vertrag.", traduction: "Par la présente, je résilie le contrat.", options: ["Hiermit kündige ich den Vertrag.", "Ich habe keine Kohle mehr.", "Wir haben stundenlang gequatscht."], reponse: "Hiermit kündige ich den Vertrag." },
    { type: "traduction", sens: "fr-en", question: "La demande a été refusée.", reponses: ["Der Antrag wurde abgelehnt. / Der Antrag ist abgelehnt worden."] },
    { type: "ordre", question: "Je voudrais demander un visa.", mots: ["Ich", "möchte", "ein", "Visum", "beantragen."], reponses: ["Ich möchte ein Visum beantragen."] },
    { type: "dictee", audio: "Wir haben stundenlang gequatscht.", traduction: "Nous avons papoté pendant des heures.", reponses: ["Wir haben stundenlang gequatscht."] },
  ],
});
