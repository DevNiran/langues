Cours.lecon("espagnol", {
  id: "a1-u01-l01",
  titre: "Hola y adiós",
  objectifs: ["Saluer quelqu'un à différents moments de la journée", "Prendre congé", "Dire son nom avec « me llamo »"],
  vocabulaire: [
    { id: "es.hola", en: "hola", fr: "bonjour / salut", note: "Le « h » ne se prononce jamais en espagnol : on dit « ola ». Convient à tout le monde, à toute heure.", exemple: { en: "¡Hola, Ana!", fr: "Salut, Ana !" } },
    { id: "es.buenos-dias", en: "buenos días", fr: "bonjour (le matin)", note: "Jusqu'à l'heure du déjeuner (vers 14 h en Espagne).", exemple: { en: "Buenos días, señora García.", fr: "Bonjour, madame García." } },
    { id: "es.buenas-tardes", en: "buenas tardes", fr: "bonjour (l'après-midi)", note: "Après le déjeuner et jusqu'à la nuit tombée : en Espagne, « la tarde » dure jusqu'à 20 h ou 21 h.", exemple: { en: "Buenas tardes, señor López.", fr: "Bonjour, monsieur López." } },
    { id: "es.buenas-noches", en: "buenas noches", fr: "bonsoir / bonne nuit", note: "Sert à la fois pour saluer le soir et pour prendre congé.", exemple: { en: "Buenas noches, mamá.", fr: "Bonne nuit, maman." } },
    { id: "es.adios", en: "adiós", fr: "au revoir", note: "Un peu définitif : pour un départ, on dit plus souvent « hasta luego ».", exemple: { en: "Adiós, Pablo.", fr: "Au revoir, Pablo." } },
    { id: "es.hasta-luego", en: "hasta luego", fr: "à plus tard / au revoir", note: "La formule la plus courante pour partir, même si on ne se revoit pas le jour même.", exemple: { en: "¡Hasta luego, Marta!", fr: "À plus tard, Marta !" } },
    { id: "es.hasta-manana", en: "hasta mañana", fr: "à demain", note: "Le « ñ » se dit « gn », comme dans « montagne ».", exemple: { en: "Buenas noches. ¡Hasta mañana!", fr: "Bonne nuit. À demain !" } },
    { id: "es.hasta-pronto", en: "hasta pronto", fr: "à bientôt", exemple: { en: "Adiós, ¡hasta pronto!", fr: "Au revoir, à bientôt !" } },
    { id: "es.me-llamo", en: "me llamo", fr: "je m'appelle", note: "Le « ll » se dit comme le « y » de « yeux ».", exemple: { en: "Hola, me llamo Ana.", fr: "Bonjour, je m'appelle Ana." } },
    { id: "es.como-te-llamas", en: "¿cómo te llamas?", fr: "comment tu t'appelles ?", note: "En espagnol, une question s'ouvre avec « ¿ » et se ferme avec « ? ».", exemple: { en: "Hola, ¿cómo te llamas?", fr: "Salut, comment tu t'appelles ?" } },
    { id: "es.encantado", en: "encantado / encantada", fr: "enchanté / enchantée", note: "Un homme dit « encantado », une femme « encantada ». On peut aussi dire « mucho gusto ».", exemple: { en: "Me llamo Pablo. Encantado.", fr: "Je m'appelle Pablo. Enchanté." } },
    { id: "es.senor-senora", en: "señor / señora", fr: "monsieur / madame", note: "Avec le nom de famille, et sans majuscule au milieu d'une phrase : « buenos días, señor López ».", exemple: { en: "Buenos días, señora.", fr: "Bonjour, madame." } },
  ],
  grammaire: `## Saluer selon le moment de la journée
Comme en anglais, la formule change avec l'heure. Mais les horaires espagnols sont décalés : on déjeune vers 14 h et on dîne vers 21 h.

| Moment | Pour saluer | Pour partir |
|---|---|---|
| Le matin (jusqu'au déjeuner) | *buenos días* | *hasta luego* |
| L'après-midi (jusqu'à la nuit) | *buenas tardes* | *hasta luego* |
| Le soir et la nuit | *buenas noches* | *buenas noches* |
| À tout moment | *hola* | *adiós* |

Remarquez : *buenos* **días** (masculin) mais *buenas* **tardes** et *buenas* **noches** (féminin).

## La ponctuation à l'envers
Une question commence par **¿** et une exclamation par **¡** :
- *¿Cómo te llamas?* — Comment tu t'appelles ?
- *¡Hasta mañana!* — À demain !

## Dire son nom
- *Me llamo Ana.* — Je m'appelle Ana. (mot à mot : « je me appelle »)
- *¿Cómo te llamas?* — Comment tu t'appelles ?

Pas besoin de dire « yo » (je) : la terminaison du verbe suffit.

## Trois sons à connaître tout de suite
- **h** : toujours muet. *hola* se dit « ola ».
- **ll** : comme le « y » de « yeux ». *me llamo* = « mé yamo ».
- **ñ** : comme « gn ». *mañana* = « magnana ».`,
  exercices: [
    { type: "paires", paires: [["hola", "salut"], ["adiós", "au revoir"], ["hasta mañana", "à demain"], ["buenas noches", "bonne nuit"]] },
    { type: "qcm", question: "buenas tardes", audio: "buenas tardes", options: ["bonjour (l'après-midi)", "bonne nuit", "bonjour (le matin)"], reponse: "bonjour (l'après-midi)" },
    { type: "qcm", consigne: "Il est 9 h du matin. Vous entrez dans une boulangerie à Madrid. Que dites-vous ?", question: "Saluer la vendeuse", options: ["¡Buenos días!", "¡Buenas noches!", "¡Hasta luego!"], reponse: "¡Buenos días!", explication: "Le matin, on dit « buenos días ». « Hasta luego » sert à partir." },
    { type: "traduction", sens: "fr-en", question: "Salut, Ana !", reponses: ["¡Hola, Ana!"], explication: "« Hola » : le h ne se prononce pas." },
    { type: "traduction", sens: "en-fr", question: "¡Hasta mañana!", reponses: ["À demain !"] },
    { type: "ecoute", audio: "Buenas tardes.", traduction: "Bonjour (l'après-midi).", options: ["Buenas tardes.", "Buenas noches.", "Buenos días."], reponse: "Buenas tardes." },
    { type: "trous", question: "Buenos ___, señora García. (le matin)", indice: "jours", reponses: ["días"] },
    { type: "ordre", question: "Bonjour, je m'appelle Ana.", mots: ["Hola,", "me", "llamo", "Ana."], reponses: ["Hola, me llamo Ana."] },
    { type: "traduction", sens: "fr-en", question: "Comment tu t'appelles ?", reponses: ["¿Cómo te llamas?"], explication: "La question s'ouvre avec « ¿ ». Si vous ne pouvez pas le taper, la réponse est quand même acceptée." },
    { type: "dictee", audio: "¡Hasta luego!", traduction: "À plus tard !", reponses: ["¡Hasta luego!"] },
    { type: "qcm", consigne: "Il est 23 h. Vous quittez vos amis. Que dites-vous ?", question: "Prendre congé", options: ["¡Buenas noches!", "¡Buenas tardes!", "¡Buenos días!"], reponse: "¡Buenas noches!", explication: "« Buenas noches » sert à saluer le soir ET à partir." },
    { type: "trous", question: "Hola, me ___ Pablo.", indice: "appelle", reponses: ["llamo"] },
    { type: "traduction", sens: "fr-en", question: "Je m'appelle Marta. Enchantée.", reponses: ["Me llamo Marta. Encantada."], explication: "Une femme dit « encantada », avec un a." },
    { type: "dictee", audio: "Buenos días, señor López.", traduction: "Bonjour, monsieur López.", reponses: ["Buenos días, señor López."] },
    { type: "traduction", sens: "en-fr", question: "Adiós, ¡hasta pronto!", reponses: ["Au revoir, à bientôt !"] },
  ],
});
