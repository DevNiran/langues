Cours.lecon("anglais", {
  id: "b2-u06-l01",
  titre: "Un-, mis-, re- : les préfixes",
  objectifs: ["Former le contraire", "Deviner un mot inconnu", "Choisir entre un-, in- et dis-"],
  vocabulaire: [
    { id: "en.unhappy", en: "unhappy", fr: "malheureux", exemple: { en: "She looks unhappy today.", fr: "Elle a l'air malheureuse aujourd'hui." } },
    { id: "en.impossible", en: "impossible", fr: "impossible", exemple: { en: "Nothing is impossible with time.", fr: "Rien n'est impossible avec du temps." } },
    { id: "en.misunderstand", en: "misunderstand", fr: "mal comprendre", exemple: { en: "I think you misunderstood me.", fr: "Je crois que tu m'as mal compris." } },
    { id: "en.rewrite", en: "rewrite", fr: "réécrire", exemple: { en: "I had to rewrite the whole page.", fr: "J'ai dû réécrire toute la page." } },
    { id: "en.disappear", en: "disappear", fr: "disparaître", exemple: { en: "My keys have disappeared again.", fr: "Mes clés ont encore disparu." } },
    { id: "en.underestimate", en: "underestimate", fr: "sous-estimer", exemple: { en: "Never underestimate your opponent.", fr: "Ne sous-estime jamais ton adversaire." } },
  ],
  grammaire: `## Les préfixes changent le sens
| Préfixe | Idée | Exemples |
|---|---|---|
| un- | contraire | *unhappy*, *unlock* (déverrouiller) |
| dis- | contraire | *disagree*, *disappear* |
| mis- | mal | *misunderstand*, *mislead* (induire en erreur) |
| re- | à nouveau | *rewrite*, *rebuild* |
| over- | trop | *overwork*, *overcooked* |
| under- | pas assez | *underpaid*, *underestimate* |
| pre- | avant | *preview*, *prepaid* |

## In- s'adapte à la lettre suivante
| Devant | Forme | Exemple |
|---|---|---|
| cas général | in- | *incorrect* |
| m, p | im- | *impossible* |
| l | il- | *illegal* |
| r | ir- | *irregular* |

## L'accent ne bouge pas
Le préfixe est léger ; l'accent reste sur le mot de base : *unHAPpy, misunderSTAND*.

## Faux contraires
*invaluable* = inestimable, **pas** « sans valeur » ; *flammable* = *inflammable*, inflammable !`,
  exercices: [
    { type: "trous", question: "The opposite of happy is ___.", indice: "malheureux", reponses: ["unhappy"] },
    { type: "paires", paires: [["unhappy", "malheureux"], ["impossible", "impossible"], ["misunderstand", "mal comprendre"], ["rewrite", "réécrire"], ["disappear", "disparaître"]] },
    { type: "traduction", sens: "fr-en", question: "Je crois que tu m'as mal compris.", reponses: ["I think you misunderstood me. / I think you've misunderstood me. / I think you misunderstood. / I think you have misunderstood me."] },
    { type: "ordre", question: "Elle a l'air malheureuse aujourd'hui.", mots: ["She", "looks", "unhappy", "today."], reponses: ["She looks unhappy today."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "contraire de « legal »", options: ["illegal", "unlegal", "dislegal"], reponse: "illegal" },
    { type: "dictee", audio: "Nothing is impossible with time.", traduction: "Rien n'est impossible avec du temps.", reponses: ["Nothing is impossible with time."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "contraire de « agree »", options: ["disagree", "unagree", "misagree"], reponse: "disagree" },
    { type: "ecoute", audio: "I think you misunderstood me.", traduction: "Je crois que tu m'as mal compris.", options: ["I think you misunderstood me.", "I had to rewrite the whole page.", "My keys have disappeared again."], reponse: "I think you misunderstood me." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« underpaid »", options: ["sous-payé", "payé en dessous de la table", "impayé"], reponse: "sous-payé" },
    { type: "ordre", question: "Ne sous-estime jamais ton adversaire.", mots: ["Never", "underestimate", "your", "opponent."], reponses: ["Never underestimate your opponent."] },
    { type: "dictee", audio: "My keys have disappeared again.", traduction: "Mes clés ont encore disparu.", reponses: ["My keys have disappeared again."] },
  ],
});
