Cours.lecon("allemand", {
  id: "a1-u01-l01",
  titre: "Hallo und Tschüss",
  objectifs: ["Saluer quelqu'un à différents moments de la journée", "Prendre congé", "Dire son nom avec « ich heiße »"],
  vocabulaire: [
    { id: "de.hallo", en: "hallo", fr: "bonjour / salut", note: "Neutre et très courant. Le h se prononce : on souffle.", exemple: { en: "Hallo, Anna!", fr: "Salut, Anna !" } },
    { id: "de.guten-morgen", en: "guten Morgen", fr: "bonjour (le matin)", note: "Jusqu'à 10 h ou 11 h environ.", exemple: { en: "Guten Morgen, Frau Müller.", fr: "Bonjour, madame Müller." } },
    { id: "de.guten-tag", en: "guten Tag", fr: "bonjour (la journée)", note: "Formel : en magasin, au bureau, avec un inconnu.", exemple: { en: "Guten Tag, Herr Schmidt.", fr: "Bonjour, monsieur Schmidt." } },
    { id: "de.guten-abend", en: "guten Abend", fr: "bonsoir", note: "Pour saluer en arrivant le soir.", exemple: { en: "Guten Abend, Frau Weber.", fr: "Bonsoir, madame Weber." } },
    { id: "de.gute-nacht", en: "gute Nacht", fr: "bonne nuit", note: "Seulement pour partir le soir ou avant de dormir.", exemple: { en: "Gute Nacht, Mama.", fr: "Bonne nuit, maman." } },
    { id: "de.tschuss", en: "tschüss", fr: "salut / au revoir", note: "Familier, très courant pour partir. Le ü : dites « i » avec les lèvres arrondies.", exemple: { en: "Tschüss, Lukas!", fr: "Salut, Lukas !" } },
    { id: "de.auf-wiedersehen", en: "auf Wiedersehen", fr: "au revoir", note: "Formel. « W » se prononce « v » : « aouf vidérzéen ».", exemple: { en: "Auf Wiedersehen, Herr Schmidt.", fr: "Au revoir, monsieur Schmidt." } },
    { id: "de.bis-spater", en: "bis später", fr: "à plus tard", exemple: { en: "Tschüss, bis später!", fr: "Salut, à plus tard !" } },
    { id: "de.bis-morgen", en: "bis morgen", fr: "à demain", note: "« Morgen » seul = demain ; « der Morgen » = le matin.", exemple: { en: "Gute Nacht, bis morgen!", fr: "Bonne nuit, à demain !" } },
    { id: "de.ich-heisse", en: "ich heiße", fr: "je m'appelle", note: "« ß » = deux s. « ich » : le ch se souffle comme un chat qui crache, langue en haut.", exemple: { en: "Hallo, ich heiße Anna.", fr: "Bonjour, je m'appelle Anna." } },
    { id: "de.wie-heisst-du", en: "wie heißt du?", fr: "comment tu t'appelles ?", exemple: { en: "Hallo, wie heißt du?", fr: "Salut, comment tu t'appelles ?" } },
    { id: "de.herr-frau", en: "Herr / Frau", fr: "monsieur / madame", note: "Toujours avec le nom de famille : « Frau Müller ». « Frau » veut aussi dire « femme ».", exemple: { en: "Guten Tag, Frau Müller.", fr: "Bonjour, madame Müller." } },
  ],
  grammaire: `## Saluer selon le moment de la journée

| Moment | Pour saluer | Pour partir |
|---|---|---|
| Le matin | *Guten Morgen* | *Auf Wiedersehen* / *Tschüss* |
| La journée | *Guten Tag* | *Auf Wiedersehen* / *Tschüss* |
| Le soir | *Guten Abend* | *Auf Wiedersehen* / *Gute Nacht* |
| À tout moment | *Hallo* | *Tschüss* |

**Formel** : *Guten Tag* et *Auf Wiedersehen*. **Familier** : *Hallo* et *Tschüss*. Dans le sud de l'Allemagne et en Autriche, on entend aussi *Grüß Gott*.

## Guten Morgen, gute Nacht : pourquoi « guten » et « gute » ?
L'adjectif s'accorde avec le nom : *der Morgen*, *der Tag*, *der Abend* (masculins) donnent **guten** ; *die Nacht* (féminin) donne **gute**. Pour l'instant, retenez les formules telles quelles.

## Une majuscule à chaque nom
En allemand, **tous les noms** prennent une majuscule : *der Tag*, *die Nacht*, *Herr Schmidt*.

## Dire son nom
- *Ich heiße Anna.* — Je m'appelle Anna.
- *Wie heißt du?* — Comment tu t'appelles ?

Le pronom **ich** (je) est **obligatoire**, comme en français.

## La lettre ß
**ß** se prononce comme **ss** : *heißen* = « haïssen ». En Suisse, on écrit toujours *ss*.`,
  exercices: [
    { type: "paires", paires: [["hallo", "salut"], ["auf Wiedersehen", "au revoir"], ["bis morgen", "à demain"], ["gute Nacht", "bonne nuit"]] },
    { type: "qcm", question: "guten Abend", audio: "guten Abend", options: ["bonsoir", "bonne nuit", "bonjour (le matin)"], reponse: "bonsoir" },
    { type: "qcm", consigne: "Il est 14 h. Vous entrez dans une boulangerie à Munich. Que dites-vous ?", question: "Saluer la vendeuse", options: ["Guten Tag!", "Gute Nacht!", "Tschüss!"], reponse: "Guten Tag!", explication: "En journée, avec un commerçant : « Guten Tag ». « Tschüss » sert à partir." },
    { type: "traduction", sens: "fr-en", question: "Salut, Anna !", reponses: ["Hallo, Anna!"] },
    { type: "traduction", sens: "en-fr", question: "Bis morgen!", reponses: ["À demain !"] },
    { type: "ecoute", audio: "Guten Morgen, Frau Müller.", traduction: "Bonjour, madame Müller.", options: ["Guten Morgen, Frau Müller.", "Guten Abend, Frau Müller.", "Gute Nacht, Frau Müller."], reponse: "Guten Morgen, Frau Müller." },
    { type: "trous", question: "Hallo, ich ___ Lukas.", indice: "m'appelle", reponses: ["heiße / heisse"] },
    { type: "ordre", question: "Salut, comment tu t'appelles ?", mots: ["Hallo,", "wie", "heißt", "du?"], reponses: ["Hallo, wie heißt du?"] },
    { type: "traduction", sens: "fr-en", question: "Au revoir, monsieur Schmidt.", reponses: ["Auf Wiedersehen, Herr Schmidt."], explication: "« Herr » prend une majuscule, comme tous les noms." },
    { type: "dictee", audio: "Tschüss, bis später!", traduction: "Salut, à plus tard !", reponses: ["Tschüss, bis später!"] },
    { type: "qcm", consigne: "Il est 23 h. Vous quittez vos amis. Que dites-vous ?", question: "Prendre congé", options: ["Gute Nacht!", "Guten Abend!", "Guten Tag!"], reponse: "Gute Nacht!", explication: "« Guten Abend » sert à saluer en arrivant ; « Gute Nacht » à partir." },
    { type: "trous", question: "Guten ___, Herr Weber! (la journée)", indice: "jour", reponses: ["Tag"] },
    { type: "traduction", sens: "fr-en", question: "Bonjour, je m'appelle Anna.", reponses: ["Hallo, ich heiße Anna. / Guten Tag, ich heiße Anna."] },
    { type: "dictee", audio: "Guten Abend, Frau Weber.", traduction: "Bonsoir, madame Weber.", reponses: ["Guten Abend, Frau Weber."] },
    { type: "traduction", sens: "en-fr", question: "Gute Nacht, Mama.", reponses: ["Bonne nuit, maman."] },
  ],
});
