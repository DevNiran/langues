Cours.lecon("anglais", {
  id: "b2-u06-l01",
  titre: "Construire les mots : préfixes et suffixes",
  objectifs: ["Deviner un mot inconnu", "Former le contraire", "Passer du verbe au nom et à l'adjectif"],
  vocabulaire: [
    { id: "en.unhappy", en: "unhappy", fr: "malheureux", exemple: { en: "She looks unhappy today.", fr: "Elle a l'air malheureuse aujourd'hui." } },
    { id: "en.impossible", en: "impossible", fr: "impossible", exemple: { en: "Nothing is impossible with time.", fr: "Rien n'est impossible avec du temps." } },
    { id: "en.misunderstand", en: "misunderstand", fr: "mal comprendre", exemple: { en: "I think you misunderstood me.", fr: "Je crois que tu m'as mal compris." } },
    { id: "en.useless", en: "useless", fr: "inutile", exemple: { en: "This map is completely useless.", fr: "Cette carte est complètement inutile." } },
    { id: "en.careful-b2-u06-l01", en: "careful", fr: "prudent", exemple: { en: "Be careful on the stairs.", fr: "Fais attention dans l'escalier." } },
    { id: "en.improvement", en: "improvement", fr: "amélioration", exemple: { en: "There has been a great improvement.", fr: "Il y a eu une grande amélioration." } },
    { id: "en.rewrite", en: "rewrite", fr: "réécrire", exemple: { en: "I had to rewrite the whole page.", fr: "J'ai dû réécrire toute la page." } },
    { id: "en.ability", en: "ability", fr: "capacité", exemple: { en: "He has the ability to listen.", fr: "Il a la capacité d'écouter." } },
  ],
  grammaire: `## Les préfixes changent le sens
| Préfixe | Idée | Exemples |
|---|---|---|
| un- | contraire | *unhappy*, *unlock* |
| in-, im-, il-, ir- | contraire | *incorrect*, *impossible*, *illegal*, *irregular* |
| dis- | contraire | *disagree*, *disappear* |
| mis- | mal | *misunderstand* |
| re- | à nouveau | *rewrite* |
| over- / under- | trop / pas assez | *overwork*, *underpaid* |

## Les suffixes changent la nature
| Suffixe | Donne | Exemples |
|---|---|---|
| -ment, -tion, -ness, -ity | un nom | *improvement*, *kindness*, *ability* |
| -er, -or | la personne | *teacher*, *actor* |
| -ful / -less | avec / sans | *careful*, *careless* |
| -able | qu'on peut | *readable* |
| -ly | un adverbe | *slowly* |

## Une famille entière
*success* (nom), *succeed* (verbe), *successful* (adjectif), *successfully* (adverbe), *unsuccessful*`,
  exercices: [
    { type: "trous", question: "The opposite of happy is ___.", indice: "malheureux", reponses: ["unhappy"] },
    { type: "paires", paires: [["unhappy", "malheureux"], ["impossible", "impossible"], ["misunderstand", "mal comprendre"], ["useless", "inutile"], ["careful", "prudent"]] },
    { type: "trous", question: "Be ___ (care)! The floor is wet.", indice: "prudent", reponses: ["careful"] },
    { type: "ordre", question: "Elle a l'air malheureuse aujourd'hui.", mots: ["She", "looks", "unhappy", "today."], reponses: ["She looks unhappy today."] },
    { type: "trous", question: "He failed. He wasn't ___ (success).", indice: "qui réussit", reponses: ["successful"] },
    { type: "dictee", audio: "Nothing is impossible with time.", traduction: "Rien n'est impossible avec du temps.", reponses: ["Nothing is impossible with time."] },
    { type: "traduction", sens: "fr-en", question: "Je crois que tu m'as mal compris.", reponses: ["I think you misunderstood me. / I think you've misunderstood me. / I think you misunderstood. / I think you have misunderstood me."] },
    { type: "ecoute", audio: "I think you misunderstood me.", traduction: "Je crois que tu m'as mal compris.", options: ["I think you misunderstood me.", "This map is completely useless.", "Be careful on the stairs."], reponse: "I think you misunderstood me." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "contraire de « legal »", options: ["illegal", "unlegal", "dislegal"], reponse: "illegal" },
    { type: "ordre", question: "Il a la capacité d'écouter.", mots: ["He", "has", "the", "ability", "to", "listen."], reponses: ["He has the ability to listen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« careless » veut dire", options: ["négligent", "prudent", "affectueux"], reponse: "négligent" },
    { type: "dictee", audio: "I had to rewrite the whole page.", traduction: "J'ai dû réécrire toute la page.", reponses: ["I had to rewrite the whole page."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "nom formé sur « kind »", options: ["kindness", "kindment", "kindity"], reponse: "kindness" },
  ],
});
