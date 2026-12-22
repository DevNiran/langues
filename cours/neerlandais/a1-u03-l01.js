Cours.lecon("neerlandais", {
  id: "a1-u03-l01",
  titre: "Les nombres de 0 à 20",
  objectifs: ["Compter de 0 à 20", "Donner son numéro", "Bien prononcer acht et vijf"],
  vocabulaire: [
    { id: "nl.een", en: "een", fr: "un", exemple: { en: "Een, twee, drie!", fr: "Un, deux, trois !" } },
    { id: "nl.vijf", en: "vijf", fr: "cinq", exemple: { en: "Ik heb vijf euro.", fr: "J'ai cinq euros." } },
    { id: "nl.acht", en: "acht", fr: "huit", exemple: { en: "De trein vertrekt om acht uur.", fr: "Le train part à huit heures." } },
    { id: "nl.tien", en: "tien", fr: "dix", exemple: { en: "De bus komt over tien minuten.", fr: "Le bus arrive dans dix minutes." } },
    { id: "nl.twintig", en: "twintig", fr: "vingt", exemple: { en: "Er zijn twintig mensen.", fr: "Il y a vingt personnes." } },
    { id: "nl.het-nummer", en: "het nummer", fr: "le numéro", exemple: { en: "Wat is je nummer?", fr: "Quel est ton numéro ?" } },
  ],
  grammaire: `## De 0 à 12
| | | | |
|---|---|---|---|
| 0 *nul* | 1 *een* | 2 *twee* | 3 *drie* |
| 4 *vier* | 5 *vijf* | 6 *zes* | 7 *zeven* |
| 8 *acht* | 9 *negen* | 10 *tien* | 11 *elf* |
| 12 *twaalf* | | | |

## De 13 à 19 : + tien
***der**tien, **veer**tien, vijftien, zestien, zeventien, achttien, negentien* — 13 et 14 changent.

20 se dit *twintig*.

## Een ou één ?
*een* (« eun ») = un, une ; ***één*** (« én ») = le chiffre 1, avec accents pour insister.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "13", options: ["dertien", "drietien", "dertig"], reponse: "dertien" },
    { type: "paires", paires: [["een", "un"], ["vijf", "cinq"], ["acht", "huit"], ["tien", "dix"], ["twintig", "vingt"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "14", options: ["veertien", "viertien", "veertig"], reponse: "veertien" },
    { type: "ordre", question: "Un, deux, trois !", mots: ["Een,", "twee,", "drie!"], reponses: ["Een, twee, drie!"] },
    { type: "trous", question: "Twee en drie is ___.", indice: "5", reponses: ["vijf"] },
    { type: "dictee", audio: "Ik heb vijf euro.", traduction: "J'ai cinq euros.", reponses: ["Ik heb vijf euro."] },
    { type: "traduction", sens: "fr-en", question: "J'ai dix euros.", reponses: ["Ik heb tien euro."] },
    { type: "ecoute", audio: "De trein vertrekt om acht uur.", traduction: "Le train part à huit heures.", options: ["De trein vertrekt om acht uur.", "De bus komt over tien minuten.", "Er zijn twintig mensen."], reponse: "De trein vertrekt om acht uur." },
    { type: "traduction", sens: "fr-en", question: "onze, douze, treize", reponses: ["elf, twaalf, dertien"] },
    { type: "ordre", question: "Quel est ton numéro ?", mots: ["Wat", "is", "je", "nummer?"], reponses: ["Wat is je nummer?"] },
    { type: "dictee", audio: "Er zijn twintig mensen.", traduction: "Il y a vingt personnes.", reponses: ["Er zijn twintig mensen."] },
  ],
});
