Cours.lecon("allemand", {
  id: "b1-u02-l03",
  titre: "Den Kollegen, dem Herrn : la déclinaison faible",
  objectifs: ["Repérer les noms qui prennent -n", "Les décliner", "Ne pas se tromper avec Herr et Name"],
  vocabulaire: [
    { id: "de.der-kollege", en: "der Kollege", fr: "le collègue", exemple: { en: "Ich frage meinen Kollegen.", fr: "Je demande à mon collègue." } },
    { id: "de.der-herr", en: "der Herr", fr: "le monsieur", exemple: { en: "Kennen Sie Herrn Müller?", fr: "Connaissez-vous Monsieur Müller ?" } },
    { id: "de.der-kunde", en: "der Kunde", fr: "le client", exemple: { en: "Wir helfen dem Kunden gern.", fr: "Nous aidons volontiers le client." } },
    { id: "de.der-nachbar", en: "der Nachbar", fr: "le voisin", exemple: { en: "Das ist das Auto des Nachbarn.", fr: "C'est la voiture du voisin." } },
    { id: "de.der-student", en: "der Student", fr: "l'étudiant", exemple: { en: "Ich kenne diesen Studenten gut.", fr: "Je connais bien cet étudiant." } },
    { id: "de.der-name", en: "der Name", fr: "le nom", exemple: { en: "Wie schreibt man Ihren Namen?", fr: "Comment écrit-on votre nom ?" } },
  ],
  grammaire: `## Des masculins qui prennent -(e)n
Partout, **sauf au nominatif singulier** :
| Cas | |
|---|---|
| nominatif | *der Kollege* |
| accusatif | *den Kolleg**en*** |
| datif | *dem Kolleg**en*** |
| génitif | *des Kolleg**en*** |

## Lesquels ?
- masculins en **-e**, personnes et animaux : *der Junge, der Kunde, der Franzose, der Löwe*
- masculins étrangers en **-ent, -ant, -ist, -at** : *Student, Tourist, Polizist, Soldat*
- à part : *der Herr, der Nachbar, der Mensch, der Bauer* (paysan)

## Herr : -n au singulier, -en au pluriel
*Herr**n** Müller* ; *die Herr**en*** — d'où l'adresse : ***Herrn** Max Müller*.

## Quelques cas mixtes
*der Name, der Gedanke* (pensée) : aussi **-ns** au génitif — *des Name**ns***. *Das Herz* : *dem Herz**en***.`,
  exercices: [
    { type: "trous", question: "Kennen Sie Herr___ Müller?", indice: "terminaison", reponses: ["n"] },
    { type: "paires", paires: [["der Kollege", "le collègue"], ["der Herr", "le monsieur"], ["der Kunde", "le client"], ["der Nachbar", "le voisin"], ["der Student", "l'étudiant"]] },
    { type: "trous", question: "Ich frage meinen Kolleg___.", indice: "terminaison", reponses: ["en"] },
    { type: "ordre", question: "Je demande à mon collègue.", mots: ["Ich", "frage", "meinen", "Kollegen."], reponses: ["Ich frage meinen Kollegen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« der Student » à l'accusatif", options: ["den Studenten", "den Student", "der Studenten"], reponse: "den Studenten" },
    { type: "dictee", audio: "Kennen Sie Herrn Müller?", traduction: "Connaissez-vous Monsieur Müller ?", reponses: ["Kennen Sie Herrn Müller?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Lequel est faible ?", options: ["der Kunde", "der Tisch", "der Vater"], reponse: "der Kunde" },
    { type: "ecoute", audio: "Wir helfen dem Kunden gern.", traduction: "Nous aidons volontiers le client.", options: ["Wir helfen dem Kunden gern.", "Das ist das Auto des Nachbarn.", "Ich kenne diesen Studenten gut."], reponse: "Wir helfen dem Kunden gern." },
    { type: "traduction", sens: "fr-en", question: "Comment écrit-on votre nom ?", reponses: ["Wie schreibt man Ihren Namen?"] },
    { type: "ordre", question: "Comment écrit-on votre nom ?", mots: ["Wie", "schreibt", "man", "Ihren", "Namen?"], reponses: ["Wie schreibt man Ihren Namen?"] },
    { type: "dictee", audio: "Ich kenne diesen Studenten gut.", traduction: "Je connais bien cet étudiant.", reponses: ["Ich kenne diesen Studenten gut."] },
  ],
});
