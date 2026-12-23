Cours.lecon("allemand", {
  id: "b2-u04-l01",
  titre: "Handschuh, Kühlschrank : les mots composés",
  objectifs: ["Décomposer un mot composé", "Trouver son genre", "Entendre l'accent"],
  vocabulaire: [
    { id: "de.der-handschuh", en: "der Handschuh", fr: "le gant", exemple: { en: "Ich habe einen Handschuh verloren.", fr: "J'ai perdu un gant." } },
    { id: "de.das-krankenhaus", en: "das Krankenhaus", fr: "l'hôpital", exemple: { en: "Das Krankenhaus ist gleich hier.", fr: "L'hôpital est juste ici." } },
    { id: "de.der-kuhlschrank", en: "der Kühlschrank", fr: "le réfrigérateur", exemple: { en: "Der Kühlschrank ist leer.", fr: "Le réfrigérateur est vide." } },
    { id: "de.der-arbeitsplatz", en: "der Arbeitsplatz", fr: "le lieu de travail, l'emploi", exemple: { en: "Mein Arbeitsplatz ist im zweiten Stock.", fr: "Mon poste de travail est au deuxième étage." } },
    { id: "de.die-haustur", en: "die Haustür", fr: "la porte d'entrée", exemple: { en: "Die Haustür ist noch offen.", fr: "La porte d'entrée est encore ouverte." } },
    { id: "de.die-geschwindigkeitsbegrenzung", en: "die Geschwindigkeitsbegrenzung", fr: "la limitation de vitesse", exemple: { en: "Hier gilt eine Geschwindigkeitsbegrenzung.", fr: "Ici, il y a une limitation de vitesse." } },
  ],
  grammaire: `## Lire de droite à gauche
Le **dernier** mot donne le sens principal et le **genre** :
- *die Hand + **der** Schuh = **der** Handschuh* (chaussure de main)
- *kühl + **der** Schrank = **der** Kühlschrank* (armoire fraîche)
- *krank + **das** Haus = **das** Krankenhaus*

## L'ordre change tout
| | |
|---|---|
| *die Haustür* | la porte **de la maison** |
| *das Türhaus* | la maison à portes (n'existe pas !) |
| *der Kartoffelsalat* | la salade **de pommes de terre** |

## La soudure
Un **-s-**, **-n-**, **-en-** ou **-er-** peut relier : *Arbeit**s**platz, Straße**n**bahn, Kind**er**garten*. Toujours **-s-** après *-ung, -heit, -keit, -ion* : *Wohnung**s**tür*.

## L'accent
Il tombe sur le **premier** mot : *HANDschuh*, *KÜHLschrank*.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "genre de « Hausschuh » (das Haus, der Schuh)", options: ["der", "das", "die"], reponse: "der" },
    { type: "paires", paires: [["der Handschuh", "le gant"], ["das Krankenhaus", "l'hôpital"], ["der Kühlschrank", "le réfrigérateur"], ["der Arbeitsplatz", "le lieu de travail, l'emploi"], ["die Haustür", "la porte d'entrée"]] },
    { type: "trous", question: "das Kranken___", indice: "hôpital", reponses: ["haus"] },
    { type: "ordre", question: "J'ai perdu un gant.", mots: ["Ich", "habe", "einen", "Handschuh", "verloren."], reponses: ["Ich habe einen Handschuh verloren."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« der Kartoffelsalat »", options: ["la salade de pommes de terre", "la pomme de terre à la salade", "le champ de pommes de terre"], reponse: "la salade de pommes de terre" },
    { type: "dictee", audio: "Das Krankenhaus ist gleich hier.", traduction: "L'hôpital est juste ici.", reponses: ["Das Krankenhaus ist gleich hier."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quel mot est bien formé ?", options: ["Wohnungstür", "Wohnungtür", "Türwohnungs"], reponse: "Wohnungstür" },
    { type: "ecoute", audio: "Der Kühlschrank ist leer.", traduction: "Le réfrigérateur est vide.", options: ["Der Kühlschrank ist leer.", "Mein Arbeitsplatz ist im zweiten Stock.", "Die Haustür ist noch offen."], reponse: "Der Kühlschrank ist leer." },
    { type: "traduction", sens: "fr-en", question: "Le réfrigérateur est vide.", reponses: ["Der Kühlschrank ist leer."] },
    { type: "ordre", question: "Ici, il y a une limitation de vitesse.", mots: ["Hier", "gilt", "eine", "Geschwindigkeitsbegrenzung."], reponses: ["Hier gilt eine Geschwindigkeitsbegrenzung."] },
    { type: "dictee", audio: "Die Haustür ist noch offen.", traduction: "La porte d'entrée est encore ouverte.", reponses: ["Die Haustür ist noch offen."] },
  ],
});
