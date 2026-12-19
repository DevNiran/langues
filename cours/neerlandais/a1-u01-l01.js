Cours.lecon("neerlandais", {
  id: "a1-u01-l01",
  titre: "Hallo en doei",
  objectifs: ["Saluer quelqu'un à différents moments de la journée", "Prendre congé", "Dire son nom avec « ik heet »"],
  vocabulaire: [
    { id: "nl.hallo", en: "hallo", fr: "bonjour / salut", note: "Neutre et très courant, avec tout le monde.", exemple: { en: "Hallo, Sanne!", fr: "Salut, Sanne !" } },
    { id: "nl.hoi", en: "hoi", fr: "salut", note: "Familier, entre amis. Se prononce « hoï ».", exemple: { en: "Hoi, Daan!", fr: "Salut, Daan !" } },
    { id: "nl.goedemorgen", en: "goedemorgen", fr: "bonjour (le matin)", note: "« oe » = « ou », et le g est raclé au fond de la gorge : « khoudemorkhe ».", exemple: { en: "Goedemorgen, mevrouw De Vries.", fr: "Bonjour, madame De Vries." } },
    { id: "nl.goedemiddag", en: "goedemiddag", fr: "bonjour (l'après-midi)", exemple: { en: "Goedemiddag, meneer Jansen.", fr: "Bonjour, monsieur Jansen." } },
    { id: "nl.goedenavond", en: "goedenavond", fr: "bonsoir", exemple: { en: "Goedenavond, meneer Bakker.", fr: "Bonsoir, monsieur Bakker." } },
    { id: "nl.welterusten", en: "welterusten", fr: "bonne nuit", note: "Avant d'aller dormir. Mot à mot : « bien reposez-vous ».", exemple: { en: "Welterusten, mama.", fr: "Bonne nuit, maman." } },
    { id: "nl.doei", en: "doei", fr: "salut / au revoir", note: "Familier, très courant pour partir. Souvent doublé : « doei doei! ».", exemple: { en: "Doei, Sanne!", fr: "Salut, Sanne !" } },
    { id: "nl.dag", en: "dag", fr: "au revoir / bonjour", note: "Neutre, pour arriver ou partir. Le a court et le g raclé.", exemple: { en: "Dag, meneer Jansen!", fr: "Au revoir, monsieur Jansen !" } },
    { id: "nl.tot-ziens", en: "tot ziens", fr: "au revoir", note: "Plus formel. « ie » = « i » : « tot zins ».", exemple: { en: "Tot ziens, mevrouw.", fr: "Au revoir, madame." } },
    { id: "nl.tot-straks", en: "tot straks", fr: "à tout à l'heure", exemple: { en: "Doei, tot straks!", fr: "Salut, à tout à l'heure !" } },
    { id: "nl.tot-morgen", en: "tot morgen", fr: "à demain", exemple: { en: "Welterusten, tot morgen!", fr: "Bonne nuit, à demain !" } },
    { id: "nl.ik-heet", en: "ik heet", fr: "je m'appelle", note: "« ee » = « é » long : « ik hét ».", exemple: { en: "Hallo, ik heet Sanne.", fr: "Bonjour, je m'appelle Sanne." } },
  ],
  grammaire: `## Saluer selon le moment de la journée

| Moment | Pour saluer | Pour partir |
|---|---|---|
| Le matin | *goedemorgen* | *dag* / *tot ziens* |
| L'après-midi | *goedemiddag* | *dag* / *tot ziens* |
| Le soir | *goedenavond* | *dag* / *tot ziens* |
| Avant de dormir | — | *welterusten* |
| Entre amis | *hoi* / *hallo* | *doei* |

**Formel** : *goedemorgen*, *tot ziens*. **Familier** : *hoi*, *doei*. **Partout** : *hallo* et *dag*.

En Flandre (Belgique), on entend souvent *goeiemorgen* et *salut* !

## Dire son nom
- *Ik heet Sanne.* — Je m'appelle Sanne.
- *Hoe heet jij?* — Comment tu t'appelles ?

Le pronom **ik** (je) est obligatoire, comme en français.

## Deux sons à connaître tout de suite
- **g** : raclé au fond de la gorge, comme la jota espagnole. *goedemorgen*, *dag*.
- **oe** : « ou ». *goed* = « khout ».

Le **-en** final se réduit souvent à un simple **e** à l'oral : *goedemorgen* sonne « khoudemorkhe ».`,
  exercices: [
    { type: "paires", paires: [["hoi", "salut"], ["tot ziens", "au revoir"], ["tot morgen", "à demain"], ["welterusten", "bonne nuit"]] },
    { type: "qcm", question: "goedenavond", audio: "goedenavond", options: ["bonsoir", "bonne nuit", "bonjour (le matin)"], reponse: "bonsoir" },
    { type: "qcm", consigne: "Il est 9 h. Vous entrez dans une boulangerie à Amsterdam. Que dites-vous ?", question: "Saluer le vendeur", options: ["Goedemorgen!", "Welterusten!", "Doei!"], reponse: "Goedemorgen!", explication: "Le matin, on dit « goedemorgen ». « Doei » sert à partir." },
    { type: "traduction", sens: "fr-en", question: "Salut, Sanne !", reponses: ["Hallo, Sanne! / Hoi, Sanne!"] },
    { type: "traduction", sens: "en-fr", question: "Tot morgen!", reponses: ["À demain !"] },
    { type: "ecoute", audio: "Goedemiddag, meneer Jansen.", traduction: "Bonjour, monsieur Jansen.", options: ["Goedemiddag, meneer Jansen.", "Goedenavond, meneer Jansen.", "Goedemorgen, meneer Jansen."], reponse: "Goedemiddag, meneer Jansen." },
    { type: "trous", question: "Hallo, ik ___ Daan.", indice: "m'appelle", reponses: ["heet"] },
    { type: "ordre", question: "Bonjour, je m'appelle Sanne.", mots: ["Hallo,", "ik", "heet", "Sanne."], reponses: ["Hallo, ik heet Sanne."] },
    { type: "traduction", sens: "fr-en", question: "Au revoir, madame.", reponses: ["Tot ziens, mevrouw. / Dag, mevrouw."] },
    { type: "dictee", audio: "Doei, tot straks!", traduction: "Salut, à tout à l'heure !", reponses: ["Doei, tot straks!"] },
    { type: "qcm", consigne: "Il est 23 h. Votre enfant va se coucher. Que dites-vous ?", question: "Bonne nuit", options: ["Welterusten!", "Goedenavond!", "Goedemiddag!"], reponse: "Welterusten!", explication: "« Goedenavond » sert à saluer le soir ; « welterusten » se dit avant de dormir." },
    { type: "trous", question: "Goede___, mevrouw De Vries! (le matin)", indice: "matin", reponses: ["morgen"] },
    { type: "traduction", sens: "fr-en", question: "Je m'appelle Daan.", reponses: ["Ik heet Daan."] },
    { type: "dictee", audio: "Goedemorgen, mevrouw De Vries.", traduction: "Bonjour, madame De Vries.", reponses: ["Goedemorgen, mevrouw De Vries."] },
    { type: "traduction", sens: "en-fr", question: "Welterusten, mama.", reponses: ["Bonne nuit, maman."] },
  ],
});
