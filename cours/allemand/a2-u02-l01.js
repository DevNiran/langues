Cours.lecon("allemand", {
  id: "a2-u02-l01",
  titre: "War et hatte",
  objectifs: ["Dire j'étais et j'avais", "Dire il y avait", "Choisir le bon passé"],
  vocabulaire: [
    { id: "de.ich-war", en: "ich war", fr: "j'étais / j'ai été", exemple: { en: "Ich war gestern krank.", fr: "J'étais malade hier." } },
    { id: "de.ich-hatte", en: "ich hatte", fr: "j'avais / j'ai eu", exemple: { en: "Wir hatten keine Zeit.", fr: "Nous n'avions pas le temps." } },
    { id: "de.es-gab", en: "es gab", fr: "il y avait", exemple: { en: "Es gab kein Brot mehr.", fr: "Il n'y avait plus de pain." } },
    { id: "de.damals", en: "damals", fr: "à l'époque", exemple: { en: "Damals wohnten wir in Bonn.", fr: "À l'époque, nous habitions à Bonn." } },
    { id: "de.fruher", en: "früher", fr: "autrefois, avant", exemple: { en: "Früher war hier ein Park.", fr: "Avant, il y avait un parc ici." } },
    { id: "de.der-urlaub", en: "der Urlaub", fr: "les vacances", exemple: { en: "Wie war dein Urlaub?", fr: "Comment étaient tes vacances ?" } },
  ],
  grammaire: `## Le prétérit de sein et haben
| | sein | haben |
|---|---|---|
| ich, er, sie | *war* | *hatte* |
| du | *warst* | *hattest* |
| wir, sie, Sie | *waren* | *hatten* |
| ihr | *wart* | *hattet* |

*ich* et *er* sont identiques.

## Parfait ou prétérit ?
À l'oral, on dit *ich habe gemacht*… **sauf** pour *sein* et *haben* : *Ich **war** in Rom* est plus naturel que *Ich bin in Rom gewesen*.

## Pas d'imparfait à part
*ich war* = j'étais, je fus, j'ai été.

## Raconter ses vacances
*Das Wetter **war** toll, wir **hatten** viel Spaß, und **es gab** jeden Tag Fisch.*`,
  exercices: [
    { type: "trous", question: "Ich ___ gestern krank.", indice: "étais", reponses: ["war"] },
    { type: "paires", paires: [["ich war", "j'étais / j'ai été"], ["ich hatte", "j'avais / j'ai eu"], ["es gab", "il y avait"], ["damals", "à l'époque"], ["früher", "autrefois, avant"]] },
    { type: "trous", question: "Wir ___ keine Zeit.", indice: "avions", reponses: ["hatten"] },
    { type: "ordre", question: "J'étais malade hier.", mots: ["Ich", "war", "gestern", "krank."], reponses: ["Ich war gestern krank."] },
    { type: "traduction", sens: "fr-en", question: "Où étais-tu hier ?", reponses: ["Wo warst du gestern?"] },
    { type: "dictee", audio: "Wir hatten keine Zeit.", traduction: "Nous n'avions pas le temps.", reponses: ["Wir hatten keine Zeit."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il y avait »", options: ["es gab", "es gibt", "es war"], reponse: "es gab" },
    { type: "ecoute", audio: "Es gab kein Brot mehr.", traduction: "Il n'y avait plus de pain.", options: ["Es gab kein Brot mehr.", "Damals wohnten wir in Bonn.", "Früher war hier ein Park."], reponse: "Es gab kein Brot mehr." },
    { type: "trous", question: "Ihr ___ sehr nett.", indice: "étiez", reponses: ["wart"] },
    { type: "ordre", question: "Comment étaient tes vacances ?", mots: ["Wie", "war", "dein", "Urlaub?"], reponses: ["Wie war dein Urlaub?"] },
    { type: "dictee", audio: "Früher war hier ein Park.", traduction: "Avant, il y avait un parc ici.", reponses: ["Früher war hier ein Park."] },
  ],
});
