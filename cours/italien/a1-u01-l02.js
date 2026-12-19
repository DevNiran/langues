Cours.lecon("italien", {
  id: "a1-u01-l02",
  titre: "Come stai? Tu et Lei",
  objectifs: ["Demander comment ça va et répondre", "Vouvoyer avec « Lei »", "Renvoyer la question : e tu?"],
  vocabulaire: [
    { id: "it.come-stai", en: "come stai?", fr: "comment vas-tu ?", note: "Avec « tu » : amis, famille, personnes de votre âge.", exemple: { en: "Ciao, Marco, come stai?", fr: "Salut, Marco, comment vas-tu ?" } },
    { id: "it.come-sta", en: "come sta?", fr: "comment allez-vous ?", note: "Avec « Lei » : le vouvoiement italien se conjugue comme « il / elle ».", exemple: { en: "Buongiorno, signora, come sta?", fr: "Bonjour, madame, comment allez-vous ?" } },
    { id: "it.come-va", en: "come va?", fr: "ça va ?", note: "Neutre : convient à tout le monde.", exemple: { en: "Salve, come va?", fr: "Bonjour, ça va ?" } },
    { id: "it.bene", en: "bene", fr: "bien", note: "Le e final se prononce : « bèné ».", exemple: { en: "Sto bene, grazie.", fr: "Je vais bien, merci." } },
    { id: "it.molto-bene", en: "molto bene", fr: "très bien", exemple: { en: "Molto bene, e tu?", fr: "Très bien, et toi ?" } },
    { id: "it.benissimo", en: "benissimo", fr: "très très bien", note: "La terminaison -issimo renforce : bello → bellissimo.", exemple: { en: "Sto benissimo!", fr: "Je vais super bien !" } },
    { id: "it.cosi-cosi", en: "così così", fr: "comme ci, comme ça", exemple: { en: "Come stai? Così così.", fr: "Comment vas-tu ? Comme ci, comme ça." } },
    { id: "it.male", en: "male", fr: "mal", note: "Faux ami de forme : « male » veut dire « mal », pas « mâle ».", exemple: { en: "Sto male.", fr: "Je ne vais pas bien." } },
    { id: "it.grazie", en: "grazie", fr: "merci", note: "Trois syllabes : « gra-tsi-é ». Le e final se prononce.", exemple: { en: "Bene, grazie.", fr: "Bien, merci." } },
    { id: "it.e-tu", en: "e tu?", fr: "et toi ?", exemple: { en: "Bene, grazie. E tu?", fr: "Bien, merci. Et toi ?" } },
    { id: "it.e-lei", en: "e Lei?", fr: "et vous ?", note: "« Lei » (vous de politesse) prend souvent une majuscule à l'écrit.", exemple: { en: "Molto bene, grazie. E Lei?", fr: "Très bien, merci. Et vous ?" } },
    { id: "it.anche-io", en: "anche io", fr: "moi aussi", exemple: { en: "Sto bene. Anche io!", fr: "Je vais bien. Moi aussi !" } },
  ],
  grammaire: `## Demander comment ça va
- *Come stai?* — Comment vas-tu ? (tu)
- *Come sta?* — Comment allez-vous ? (Lei)
- *Come va?* — Ça va ? (avec tout le monde)

Pour répondre, on utilise le verbe **stare** : *sto bene* (je vais bien), *sto male* (je ne vais pas bien). Puis on renvoie la question : *e tu?* / *e Lei?*

## Le vouvoiement : Lei
En italien, on ne vouvoie pas avec « voi » mais avec **Lei** (mot à mot « elle »), et le verbe se conjugue comme pour **il / elle** :

| | Tutoiement | Vouvoiement |
|---|---|---|
| Comment vas-tu / allez-vous ? | *Come stai?* | *Come sta?* |
| Et toi / et vous ? | *e tu?* | *e Lei?* |

On utilise **Lei** avec les inconnus, les commerçants, les personnes plus âgées, au travail. Les Italiens passent au **tu** assez vite entre personnes du même âge.

## Plus ou moins bien
*male* → *così così* → *bene* → *molto bene* → *benissimo*`,
  exercices: [
    { type: "paires", paires: [["bene", "bien"], ["male", "mal"], ["così così", "comme ci, comme ça"], ["anche io", "moi aussi"]] },
    { type: "qcm", question: "come stai?", audio: "come stai?", options: ["comment vas-tu ?", "comment allez-vous ?", "comment tu t'appelles ?"], reponse: "comment vas-tu ?" },
    { type: "qcm", consigne: "Vous saluez votre voisine âgée. Que dites-vous ?", question: "Demander comment elle va", options: ["Come sta?", "Come stai?", "E tu?"], reponse: "Come sta?", explication: "Avec une personne âgée, on vouvoie avec « Lei » : « come sta? »." },
    { type: "traduction", sens: "fr-en", question: "Bien, merci. Et toi ?", reponses: ["Bene, grazie. E tu?"] },
    { type: "traduction", sens: "en-fr", question: "Così così, e tu?", reponses: ["Comme ci, comme ça, et toi ? / Bof, et toi ?"] },
    { type: "ecoute", audio: "Molto bene, grazie. E Lei?", traduction: "Très bien, merci. Et vous ?", options: ["Molto bene, grazie. E Lei?", "Molto bene, grazie. E tu?", "Molto male, grazie. E Lei?"], reponse: "Molto bene, grazie. E Lei?" },
    { type: "trous", question: "Ciao, Marco, come ___? (tutoiement)", indice: "vas-tu", reponses: ["stai"] },
    { type: "ordre", question: "Je vais bien, merci.", mots: ["Sto", "bene,", "grazie."], reponses: ["Sto bene, grazie."] },
    { type: "traduction", sens: "fr-en", question: "Moi aussi !", reponses: ["Anche io!"] },
    { type: "dictee", audio: "Sto benissimo!", traduction: "Je vais super bien !", reponses: ["Sto benissimo!"] },
    { type: "trous", question: "Buongiorno, signora, come ___? (vouvoiement)", indice: "allez-vous", reponses: ["sta"] },
    { type: "qcm", consigne: "« Sto male » veut dire…", question: "Sto male.", audio: "Sto male.", options: ["Je ne vais pas bien.", "Je vais bien.", "Je suis un homme."], reponse: "Je ne vais pas bien.", explication: "« male » = mal. Le mot « mâle » se dit « maschio »." },
    { type: "traduction", sens: "fr-en", question: "Bonjour, madame, comment allez-vous ?", reponses: ["Buongiorno, signora, come sta?"] },
    { type: "dictee", audio: "Salve, come va?", traduction: "Bonjour, ça va ?", reponses: ["Salve, come va?"] },
    { type: "traduction", sens: "en-fr", question: "Sto bene, grazie.", reponses: ["Je vais bien, merci."] },
  ],
});
