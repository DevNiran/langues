Cours.lecon("allemand", {
  id: "c1-u05-l01",
  titre: "L'écrit formel",
  objectifs: ["Écrire une lettre formelle", "Rédiger une demande", "Structurer un rapport"],
  vocabulaire: [
    { id: "de.sehr-geehrte", en: "sehr geehrte", fr: "chère (formel)", exemple: { en: "Sehr geehrte Frau Doktor Klein,", fr: "Chère Madame Klein," } },
    { id: "de.bezuglich", en: "bezüglich", fr: "concernant", exemple: { en: "Bezüglich Ihrer Anfrage teilen wir mit:", fr: "Concernant votre demande, nous vous informons :" } },
    { id: "de.im-anhang", en: "im Anhang", fr: "en pièce jointe", exemple: { en: "Im Anhang finden Sie die Rechnung.", fr: "Vous trouverez la facture en pièce jointe." } },
    { id: "de.mit-freundlichen-gru-en", en: "mit freundlichen Grüßen", fr: "cordialement", exemple: { en: "Mit freundlichen Grüßen, Max Braun", fr: "Cordialement, Max Braun" } },
    { id: "de.sich-bewerben", en: "sich bewerben", fr: "postuler", exemple: { en: "Ich bewerbe mich um diese Stelle.", fr: "Je postule à ce poste." } },
    { id: "de.die-ruckmeldung", en: "die Rückmeldung", fr: "la réponse / le retour", exemple: { en: "Ich freue mich auf Ihre Rückmeldung.", fr: "Dans l'attente de votre retour." } },
  ],
  grammaire: `## Le courrier
| Partie | Formule |
|---|---|
| à une personne | *Sehr geehrte Frau Klein, / Sehr geehrter Herr Klein,* |
| sans nom | *Sehr geehrte Damen und Herren,* |
| première phrase | **minuscule** après la virgule : ***ich** schreibe Ihnen…* |
| demande | *Könnten Sie mir bitte mitteilen, …?* |
| fin | *Für Rückfragen stehe ich gern zur Verfügung.* |
| salut | *Mit freundlichen Grüßen* (**sans** virgule après) |

Pas de longues formules à la française.

## Le rapport
- *Die Zahlen zeigen, dass…* — Les chiffres montrent que…
- *Im Vergleich zum Vorjahr…* — Par rapport à l'année précédente…
- *um 5 Prozent steigen / sinken* — augmenter / baisser **de** 5 %
- *Zusammenfassend lässt sich sagen, …* — En résumé…`,
  exercices: [
    { type: "trous", question: "Sehr ___ Damen und Herren,", indice: "chers", reponses: ["geehrte"] },
    { type: "paires", paires: [["sehr geehrte", "chère (formel)"], ["bezüglich", "concernant"], ["im Anhang", "en pièce jointe"], ["mit freundlichen Grüßen", "cordialement"], ["sich bewerben", "postuler"]] },
    { type: "trous", question: "Mit freundlichen ___", indice: "salutations", reponses: ["Grüßen"] },
    { type: "ordre", question: "Chère Madame Klein,", mots: ["Sehr", "geehrte", "Frau", "Doktor", "Klein,"], reponses: ["Sehr geehrte Frau Doktor Klein,"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Après « Sehr geehrte Frau Klein, » on écrit", options: ["ich schreibe Ihnen", "Ich schreibe Ihnen", "ICH schreibe"], reponse: "ich schreibe Ihnen" },
    { type: "dictee", audio: "Bezüglich Ihrer Anfrage teilen wir mit:", traduction: "Concernant votre demande, nous vous informons :", reponses: ["Bezüglich Ihrer Anfrage teilen wir mit:"] },
    { type: "traduction", sens: "fr-en", question: "Vous trouverez la facture en pièce jointe.", reponses: ["Im Anhang finden Sie die Rechnung. / Sie finden die Rechnung im Anhang."] },
    { type: "ecoute", audio: "Im Anhang finden Sie die Rechnung.", traduction: "Vous trouverez la facture en pièce jointe.", options: ["Im Anhang finden Sie die Rechnung.", "Mit freundlichen Grüßen, Max Braun", "Ich bewerbe mich um diese Stelle."], reponse: "Im Anhang finden Sie die Rechnung." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« um 5 Prozent steigen »", options: ["augmenter de 5 %", "augmenter à 5 %", "monter vers 5 heures"], reponse: "augmenter de 5 %" },
    { type: "ordre", question: "Dans l'attente de votre retour.", mots: ["Ich", "freue", "mich", "auf", "Ihre", "Rückmeldung."], reponses: ["Ich freue mich auf Ihre Rückmeldung."] },
    { type: "dictee", audio: "Ich bewerbe mich um diese Stelle.", traduction: "Je postule à ce poste.", reponses: ["Ich bewerbe mich um diese Stelle."] },
  ],
});
