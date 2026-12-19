Cours.lecon("italien", {
  id: "a1-u01-l01",
  titre: "Ciao e arrivederci",
  objectifs: ["Saluer quelqu'un à différents moments de la journée", "Prendre congé", "Dire son nom avec « mi chiamo »"],
  vocabulaire: [
    { id: "it.ciao", en: "ciao", fr: "salut (en arrivant et en partant)", note: "Familier : amis, famille, jeunes. Se prononce « tchao ».", exemple: { en: "Ciao, Marco!", fr: "Salut, Marco !" } },
    { id: "it.buongiorno", en: "buongiorno", fr: "bonjour", note: "Le matin et jusqu'au milieu de l'après-midi. Formel ou neutre.", exemple: { en: "Buongiorno, signora Rossi.", fr: "Bonjour, madame Rossi." } },
    { id: "it.buonasera", en: "buonasera", fr: "bonsoir", note: "À partir de l'après-midi (vers 16 h ou 17 h), pour saluer en arrivant.", exemple: { en: "Buonasera, signor Bianchi.", fr: "Bonsoir, monsieur Bianchi." } },
    { id: "it.buonanotte", en: "buonanotte", fr: "bonne nuit", note: "Uniquement pour partir le soir ou avant de dormir.", exemple: { en: "Buonanotte, mamma.", fr: "Bonne nuit, maman." } },
    { id: "it.arrivederci", en: "arrivederci", fr: "au revoir", note: "La formule neutre pour partir. Version très polie : « arrivederLa ».", exemple: { en: "Arrivederci, signora.", fr: "Au revoir, madame." } },
    { id: "it.a-dopo", en: "a dopo", fr: "à plus tard / à tout à l'heure", exemple: { en: "Ciao, a dopo!", fr: "Salut, à plus tard !" } },
    { id: "it.a-domani", en: "a domani", fr: "à demain", exemple: { en: "Buonanotte, a domani!", fr: "Bonne nuit, à demain !" } },
    { id: "it.a-presto", en: "a presto", fr: "à bientôt", exemple: { en: "Arrivederci, a presto!", fr: "Au revoir, à bientôt !" } },
    { id: "it.salve", en: "salve", fr: "bonjour (neutre)", note: "Entre « ciao » et « buongiorno » : pratique quand on hésite entre tutoyer et vouvoyer.", exemple: { en: "Salve, come va?", fr: "Bonjour, comment ça va ?" } },
    { id: "it.mi-chiamo", en: "mi chiamo", fr: "je m'appelle", note: "« ch » se prononce « k » en italien : « mi kiamo ».", exemple: { en: "Ciao, mi chiamo Luca.", fr: "Salut, je m'appelle Luca." } },
    { id: "it.come-ti-chiami", en: "come ti chiami?", fr: "comment tu t'appelles ?", exemple: { en: "Ciao, come ti chiami?", fr: "Salut, comment tu t'appelles ?" } },
    { id: "it.piacere", en: "piacere", fr: "enchanté(e)", note: "Mot à mot : « plaisir ». Le même pour un homme et une femme.", exemple: { en: "Mi chiamo Giulia. Piacere!", fr: "Je m'appelle Giulia. Enchantée !" } },
  ],
  grammaire: `## Saluer selon le moment de la journée

| Moment | Pour saluer | Pour partir |
|---|---|---|
| Le matin, le début d'après-midi | *buongiorno* | *arrivederci* |
| Le soir (dès 16 h ou 17 h) | *buonasera* | *buonasera* / *arrivederci* |
| La nuit, avant de dormir | — | *buonanotte* |
| Entre amis, à tout moment | *ciao* | *ciao* |

**Ciao** sert à la fois pour arriver et pour partir, mais seulement avec les personnes qu'on tutoie. Avec un inconnu ou un commerçant : *buongiorno* / *buonasera*. Si vous hésitez : *salve*.

## Dire son nom
- *Mi chiamo Luca.* — Je m'appelle Luca.
- *Come ti chiami?* — Comment tu t'appelles ?
- *Piacere!* — Enchanté(e) !

Comme en espagnol, on dit rarement « io » (je) : la terminaison du verbe suffit.

## Deux sons à connaître tout de suite
- **ch** se dit « k » : *chiamo* = « kiamo ».
- **ci** se dit « tchi » : *ciao* = « tchao ».

Et chaque voyelle se prononce, y compris à la fin : *buonanotte* = « bouona-notté ».`,
  exercices: [
    { type: "paires", paires: [["ciao", "salut"], ["arrivederci", "au revoir"], ["a domani", "à demain"], ["buonanotte", "bonne nuit"]] },
    { type: "qcm", question: "buonasera", audio: "buonasera", options: ["bonsoir", "bonne nuit", "bonjour"], reponse: "bonsoir" },
    { type: "qcm", consigne: "Il est 10 h. Vous entrez dans une boutique à Rome. Que dites-vous ?", question: "Saluer le vendeur", options: ["Buongiorno!", "Buonanotte!", "Ciao!"], reponse: "Buongiorno!", explication: "« Ciao » est réservé aux personnes qu'on tutoie ; avec un commerçant, on dit « buongiorno »." },
    { type: "traduction", sens: "fr-en", question: "Salut, Marco !", reponses: ["Ciao, Marco!"] },
    { type: "traduction", sens: "en-fr", question: "A domani!", reponses: ["À demain !"] },
    { type: "ecoute", audio: "Buonanotte, mamma.", traduction: "Bonne nuit, maman.", options: ["Buonanotte, mamma.", "Buonasera, mamma.", "Buongiorno, mamma."], reponse: "Buonanotte, mamma." },
    { type: "trous", question: "Ciao, mi ___ Luca.", indice: "appelle", reponses: ["chiamo"] },
    { type: "ordre", question: "Salut, comment tu t'appelles ?", mots: ["Ciao,", "come", "ti", "chiami?"], reponses: ["Ciao, come ti chiami?"] },
    { type: "traduction", sens: "fr-en", question: "Au revoir, madame.", reponses: ["Arrivederci, signora."] },
    { type: "dictee", audio: "Ciao, a dopo!", traduction: "Salut, à plus tard !", reponses: ["Ciao, a dopo!"] },
    { type: "qcm", consigne: "Il est 23 h. Vous quittez vos amis. Que dites-vous ?", question: "Prendre congé", options: ["Buonanotte!", "Buongiorno!", "Salve!"], reponse: "Buonanotte!" },
    { type: "trous", question: "Mi chiamo Giulia. ___! (enchantée)", indice: "enchantée", reponses: ["Piacere"] },
    { type: "traduction", sens: "fr-en", question: "Je m'appelle Luca. Enchanté !", reponses: ["Mi chiamo Luca. Piacere!"] },
    { type: "dictee", audio: "Buongiorno, signora Rossi.", traduction: "Bonjour, madame Rossi.", reponses: ["Buongiorno, signora Rossi."] },
    { type: "traduction", sens: "en-fr", question: "Arrivederci, a presto!", reponses: ["Au revoir, à bientôt !"] },
  ],
});
