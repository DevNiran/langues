Cours.lecon("allemand", {
  id: "a1-u04-l03",
  titre: "Den, einen : l'accusatif",
  objectifs: ["Trouver le complément direct", "Changer der en den", "Changer ein en einen"],
  vocabulaire: [
    { id: "de.den-schlussel", en: "den Schlüssel", fr: "la clé (accusatif)", note: "der Schlüssel au nominatif.", exemple: { en: "Ich suche den Schlüssel.", fr: "Je cherche la clé." } },
    { id: "de.einen-hund", en: "einen Hund", fr: "un chien (accusatif)", exemple: { en: "Wir haben einen Hund.", fr: "Nous avons un chien." } },
    { id: "de.brauchen", en: "brauchen", fr: "avoir besoin de", exemple: { en: "Sie braucht einen Arzt.", fr: "Elle a besoin d'un médecin." } },
    { id: "de.suchen", en: "suchen", fr: "chercher", exemple: { en: "Suchst du den Bahnhof?", fr: "Tu cherches la gare ?" } },
    { id: "de.der-tisch", en: "der Tisch", fr: "la table", exemple: { en: "Wir kaufen einen Tisch.", fr: "Nous achetons une table." } },
    { id: "de.finden", en: "finden", fr: "trouver", exemple: { en: "Ich finde den Film gut.", fr: "Je trouve le film bon." } },
  ],
  grammaire: `## Sujet ou complément ?
- Qui fait l'action ? → **nominatif** : ***Der Hund** schläft.*
- Qui, quoi la reçoit ? → **accusatif** : *Ich sehe **den Hund**.*

## Seul le masculin change
| | Nominatif | Accusatif |
|---|---|---|
| masculin | *der, ein* | ***den, einen*** |
| féminin | *die, eine* | *die, eine* |
| neutre | *das, ein* | *das, ein* |
| pluriel | *die* | *die* |

De même : *mein**en** Bruder, kein**en** Hund, dies**en** Mann*.

## Après presque tous les verbes d'action
*haben, sehen, suchen, kaufen, brauchen, nehmen, trinken, essen, es gibt*

## Jamais après sein
*Das ist **ein** Hund.* : *sein* relie deux nominatifs.`,
  exercices: [
    { type: "trous", question: "Ich habe ___ Bruder.", indice: "un", reponses: ["einen"] },
    { type: "paires", paires: [["den Schlüssel", "la clé (accusatif)"], ["einen Hund", "un chien (accusatif)"], ["brauchen", "avoir besoin de"], ["suchen", "chercher"], ["der Tisch", "la table"]] },
    { type: "trous", question: "Ich suche ___ Schlüssel. (der)", indice: "la", reponses: ["den"] },
    { type: "ordre", question: "Je cherche la clé.", mots: ["Ich", "suche", "den", "Schlüssel."], reponses: ["Ich suche den Schlüssel."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« C'est un chien. »", options: ["Das ist ein Hund.", "Das ist einen Hund.", "Das ist den Hund."], reponse: "Das ist ein Hund." },
    { type: "dictee", audio: "Wir haben einen Hund.", traduction: "Nous avons un chien.", reponses: ["Wir haben einen Hund."] },
    { type: "traduction", sens: "fr-en", question: "Nous avons un chien.", reponses: ["Wir haben einen Hund."] },
    { type: "ecoute", audio: "Sie braucht einen Arzt.", traduction: "Elle a besoin d'un médecin.", options: ["Sie braucht einen Arzt.", "Suchst du den Bahnhof?", "Wir kaufen einen Tisch."], reponse: "Sie braucht einen Arzt." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai une sœur. »", options: ["Ich habe eine Schwester.", "Ich habe einen Schwester.", "Ich bin eine Schwester."], reponse: "Ich habe eine Schwester." },
    { type: "ordre", question: "Je trouve le film bon.", mots: ["Ich", "finde", "den", "Film", "gut."], reponses: ["Ich finde den Film gut."] },
    { type: "dictee", audio: "Wir kaufen einen Tisch.", traduction: "Nous achetons une table.", reponses: ["Wir kaufen einen Tisch."] },
  ],
});
