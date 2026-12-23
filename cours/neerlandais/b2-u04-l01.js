Cours.lecon("neerlandais", {
  id: "b2-u04-l01",
  titre: "Ziekenhuis, handschoen : les mots composés",
  objectifs: ["Décomposer un mot composé", "Trouver son article", "L'écrire en un mot"],
  vocabulaire: [
    { id: "nl.het-ziekenhuis", en: "het ziekenhuis", fr: "l'hôpital", exemple: { en: "Het ziekenhuis is vlakbij.", fr: "L'hôpital est tout près." } },
    { id: "nl.de-handschoen", en: "de handschoen", fr: "le gant", exemple: { en: "Ik ben een handschoen kwijt.", fr: "J'ai perdu un gant." } },
    { id: "nl.de-stofzuiger", en: "de stofzuiger", fr: "l'aspirateur", exemple: { en: "De stofzuiger maakt veel lawaai.", fr: "L'aspirateur fait beaucoup de bruit." } },
    { id: "nl.de-koelkast", en: "de koelkast", fr: "le réfrigérateur", exemple: { en: "De melk staat in de koelkast.", fr: "Le lait est au réfrigérateur." } },
    { id: "nl.de-voordeur", en: "de voordeur", fr: "la porte d'entrée", exemple: { en: "De voordeur is op slot.", fr: "La porte d'entrée est fermée à clé." } },
    { id: "nl.het-stadhuis", en: "het stadhuis", fr: "la mairie", exemple: { en: "Het stadhuis ligt aan de markt.", fr: "La mairie est sur la place du marché." } },
  ],
  grammaire: `## Le dernier mot commande
Il donne le sens principal et l'**article** :
- *hand + **de** schoen = **de** handschoen* (chaussure de main)
- *ziek + **het** huis = **het** ziekenhuis*
- *stof + zuigen → stofzuiger* : « suceur de poussière »

## La soudure
| Lettre | Exemple |
|---|---|
| rien | *koelkast* |
| **-en-** | *boekenkast* (bibliothèque) |
| **-s-** | *stationsplein* (place de la gare) |

## Tout en un seul mot
*langeafstandsloper* (coureur de fond), *zorgverzekering* (assurance maladie). L'écrire en deux est une faute fréquente… et parfois drôle.

## L'ordre change tout
*de huisdeur* (la porte de la maison) ; *het fruitsap* (le jus de fruits) ; *het sapfruit* (des fruits à jus)

## L'accent
Sur le **premier** mot : *ZIEkenhuis*, *HANDschoen*.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "article de « huisdeur » (het huis, de deur)", options: ["de", "het", "les deux"], reponse: "de" },
    { type: "paires", paires: [["het ziekenhuis", "l'hôpital"], ["de handschoen", "le gant"], ["de stofzuiger", "l'aspirateur"], ["de koelkast", "le réfrigérateur"], ["de voordeur", "la porte d'entrée"]] },
    { type: "trous", question: "het zieken___", indice: "hôpital", reponses: ["huis"] },
    { type: "ordre", question: "L'hôpital est tout près.", mots: ["Het", "ziekenhuis", "is", "vlakbij."], reponses: ["Het ziekenhuis is vlakbij."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« het fruitsap »", options: ["le jus de fruits", "le fruit à jus", "la salade de fruits"], reponse: "le jus de fruits" },
    { type: "dictee", audio: "Ik ben een handschoen kwijt.", traduction: "J'ai perdu un gant.", reponses: ["Ik ben een handschoen kwijt."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quel mot est bien écrit ?", options: ["boekenkast", "boeken kast", "boeken-kast"], reponse: "boekenkast" },
    { type: "ecoute", audio: "De stofzuiger maakt veel lawaai.", traduction: "L'aspirateur fait beaucoup de bruit.", options: ["De stofzuiger maakt veel lawaai.", "De melk staat in de koelkast.", "De voordeur is op slot."], reponse: "De stofzuiger maakt veel lawaai." },
    { type: "traduction", sens: "fr-en", question: "J'ai perdu un gant.", reponses: ["Ik ben een handschoen kwijt. / Ik heb een handschoen verloren."] },
    { type: "ordre", question: "La mairie est sur la place du marché.", mots: ["Het", "stadhuis", "ligt", "aan", "de", "markt."], reponses: ["Het stadhuis ligt aan de markt."] },
    { type: "dictee", audio: "De voordeur is op slot.", traduction: "La porte d'entrée est fermée à clé.", reponses: ["De voordeur is op slot."] },
  ],
});
