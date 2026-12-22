Cours.lecon("neerlandais", {
  id: "a1-u05-l02",
  titre: "Mijn, jouw, zijn, haar",
  objectifs: ["Dire à qui c'est", "Choisir ons ou onze", "Distinguer zijn et haar"],
  vocabulaire: [
    { id: "nl.mijn-a1-u05-l02", en: "mijn", fr: "mon / ma / mes", exemple: { en: "Dit is mijn kamer.", fr: "C'est ma chambre." } },
    { id: "nl.jouw", en: "jouw", fr: "ton / ta (insistant)", exemple: { en: "Is dat jouw fiets?", fr: "C'est ton vélo ?" } },
    { id: "nl.zijn", en: "zijn", fr: "son (à lui)", exemple: { en: "Zijn auto is nieuw.", fr: "Sa voiture (à lui) est neuve." } },
    { id: "nl.haar", en: "haar", fr: "son (à elle)", exemple: { en: "Haar zoon heet Tim.", fr: "Son fils (à elle) s'appelle Tim." } },
    { id: "nl.ons-huis", en: "ons huis", fr: "notre maison", exemple: { en: "Ons huis is klein.", fr: "Notre maison est petite." } },
    { id: "nl.uw", en: "uw", fr: "votre (poli)", exemple: { en: "Wat is uw naam?", fr: "Quel est votre nom ?" } },
  ],
  grammaire: `## Les possessifs
| | |
|---|---|
| ik | *mijn* (oral : *m'n*) |
| jij | *jouw / je* |
| u | *uw* |
| hij | *zijn* (*z'n*) |
| zij (elle) | *haar* (*d'r*) |
| wij | *ons / onze* |
| jullie | *jullie* |
| zij (ils) | *hun* |

Invariables… sauf un !

## Ons ou onze
- **ons** + nom en *het* singulier : *ons huis*
- **onze** partout ailleurs : *onze auto, onze huizen*

## À qui ?
*Van wie is dit? — Het is **van mij**.* / *Dat is **de mijne**.* Avec un nom : *Annes fiets* ou *de fiets **van** Anne*.`,
  exercices: [
    { type: "trous", question: "___ huis (het)", indice: "notre", reponses: ["Ons"] },
    { type: "paires", paires: [["mijn", "mon / ma / mes"], ["jouw", "ton / ta (insistant)"], ["zijn", "son (à lui)"], ["haar", "son (à elle)"], ["ons huis", "notre maison"]] },
    { type: "trous", question: "___ auto (de)", indice: "notre", reponses: ["Onze"] },
    { type: "ordre", question: "C'est ma chambre.", mots: ["Dit", "is", "mijn", "kamer."], reponses: ["Dit is mijn kamer."] },
    { type: "trous", question: "Anna en ___ broer", indice: "son", reponses: ["haar"] },
    { type: "dictee", audio: "Is dat jouw fiets?", traduction: "C'est ton vélo ?", reponses: ["Is dat jouw fiets?"] },
    { type: "traduction", sens: "fr-en", question: "Quel est votre nom ? (poli)", reponses: ["Wat is uw naam?"] },
    { type: "ecoute", audio: "Zijn auto is nieuw.", traduction: "Sa voiture (à lui) est neuve.", options: ["Zijn auto is nieuw.", "Haar zoon heet Tim.", "Ons huis is klein."], reponse: "Zijn auto is nieuw." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Tim et sa mère : Tim en … moeder", options: ["zijn", "haar", "hun"], reponse: "zijn" },
    { type: "ordre", question: "Quel est votre nom ?", mots: ["Wat", "is", "uw", "naam?"], reponses: ["Wat is uw naam?"] },
    { type: "dictee", audio: "Ons huis is klein.", traduction: "Notre maison est petite.", reponses: ["Ons huis is klein."] },
  ],
});
