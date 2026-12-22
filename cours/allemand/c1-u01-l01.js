Cours.lecon("allemand", {
  id: "c1-u01-l01",
  titre: "Autriche et Suisse",
  objectifs: ["Reconnaître l'allemand d'Autriche", "Reconnaître celui de Suisse", "Saluer selon la région"],
  vocabulaire: [
    { id: "de.gru-gott", en: "Grüß Gott", fr: "bonjour (sud, Autriche)", exemple: { en: "Grüß Gott, was darf es sein?", fr: "Bonjour, que désirez-vous ?" } },
    { id: "de.servus", en: "Servus", fr: "salut (Bavière, Autriche)", exemple: { en: "Servus, wie geht's dir?", fr: "Salut, comment vas-tu ?" } },
    { id: "de.gruezi", en: "Grüezi", fr: "bonjour (Suisse)", exemple: { en: "Grüezi, schön Sie zu sehen.", fr: "Bonjour, content de vous voir." } },
    { id: "de.der-janner", en: "der Jänner", fr: "janvier (Autriche)", exemple: { en: "Im Jänner fahren wir Ski.", fr: "En janvier, nous faisons du ski." } },
    { id: "de.das-velo", en: "das Velo", fr: "le vélo (Suisse)", exemple: { en: "Ich komme mit dem Velo.", fr: "Je viens à vélo." } },
    { id: "de.parkieren", en: "parkieren", fr: "se garer (Suisse)", exemple: { en: "Hier darf man nicht parkieren.", fr: "Ici, on n'a pas le droit de se garer." } },
  ],
  grammaire: `## Trois allemands standard
| Français | Allemagne | Autriche | Suisse |
|---|---|---|---|
| pomme de terre | *Kartoffel* | *Erdapfel* | *Kartoffel* |
| tomate | *Tomate* | *Paradeiser* | *Tomate* |
| petit pain | *Brötchen* | *Semmel* | *Brötli* |
| vélo | *Fahrrad* | *Fahrrad* | *Velo* |
| billet | *Fahrkarte* | *Fahrkarte* | *Billett* |
| hôpital | *Krankenhaus* | *Spital* | *Spital* |

## En Autriche
- *heuer* — cette année
- les titres comptent : *Frau Magister, Herr Doktor*
- *ich **bin** gesessen* (Allemagne : *ich habe gesessen*)

## En Suisse
- **pas de ß** : *Strasse, gross*
- mots français : *merci, das Trottoir, der Coiffeur*
- on **parle** le suisse allemand, on **écrit** l'allemand standard`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Paradeiser » en Autriche", options: ["la tomate", "le paradis", "la parade"], reponse: "la tomate" },
    { type: "paires", paires: [["Grüß Gott", "bonjour (sud, Autriche)"], ["Servus", "salut (Bavière, Autriche)"], ["Grüezi", "bonjour (Suisse)"], ["der Jänner", "janvier (Autriche)"], ["das Velo", "le vélo (Suisse)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "En Suisse, « Straße » s'écrit", options: ["Strasse", "Straße", "Strase"], reponse: "Strasse" },
    { type: "ordre", question: "Bonjour, que désirez-vous ?", mots: ["Grüß", "Gott,", "was", "darf", "es", "sein?"], reponses: ["Grüß Gott, was darf es sein?"] },
    { type: "trous", question: "Im ___ fahren wir Ski. (janvier, Autriche)", indice: "janvier", reponses: ["Jänner"] },
    { type: "dictee", audio: "Servus, wie geht's dir?", traduction: "Salut, comment vas-tu ?", reponses: ["Servus, wie geht's dir?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Grüezi » se dit", options: ["à Zurich", "à Vienne", "à Hambourg"], reponse: "à Zurich" },
    { type: "ecoute", audio: "Grüezi, schön Sie zu sehen.", traduction: "Bonjour, content de vous voir.", options: ["Grüezi, schön Sie zu sehen.", "Im Jänner fahren wir Ski.", "Ich komme mit dem Velo."], reponse: "Grüezi, schön Sie zu sehen." },
    { type: "traduction", sens: "fr-en", question: "Je viens à vélo. (Suisse)", reponses: ["Ich komme mit dem Velo."] },
    { type: "ordre", question: "Ici, on n'a pas le droit de se garer.", mots: ["Hier", "darf", "man", "nicht", "parkieren."], reponses: ["Hier darf man nicht parkieren."] },
    { type: "dictee", audio: "Ich komme mit dem Velo.", traduction: "Je viens à vélo.", reponses: ["Ich komme mit dem Velo."] },
  ],
});
