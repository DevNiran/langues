Cours.lecon("anglais", {
  id: "b2-u05-l02",
  titre: "I'll have finished by Friday : le futur antérieur",
  objectifs: ["Dire ce qui sera terminé", "Distinguer by et until", "Annoncer un délai"],
  vocabulaire: [
    { id: "en.will-have-done", en: "will have done", fr: "aura fait", exemple: { en: "I'll have finished by Friday.", fr: "J'aurai fini d'ici vendredi." } },
    { id: "en.by-b2-u05-l01", en: "by", fr: "d'ici / avant", exemple: { en: "We must reply by Monday.", fr: "Nous devons répondre d'ici lundi." } },
    { id: "en.deadline", en: "deadline", fr: "date limite", exemple: { en: "The deadline is next Thursday.", fr: "La date limite est jeudi prochain." } },
    { id: "en.until-b2-u05-l02", en: "until", fr: "jusqu'à", exemple: { en: "I'm working until six tonight.", fr: "Je travaille jusqu'à six heures ce soir." } },
    { id: "en.by-then", en: "by then", fr: "d'ici là", exemple: { en: "We'll have moved house by then.", fr: "Nous aurons déménagé d'ici là." } },
    { id: "en.meet-a-deadline", en: "meet a deadline", fr: "respecter un délai", exemple: { en: "We won't meet the deadline.", fr: "Nous ne respecterons pas le délai." } },
  ],
  grammaire: `## Will have + participe passé
**Terminé** avant un moment futur :
- *By 2030, they**'ll have built** the bridge.*
- *When you arrive, I**'ll have left**.*

## Avec une durée : will have been + -ing
*In June, I**'ll have been working** here for ten years.* — En juin, cela fera dix ans que je travaille ici.

## By ou until ?
| Mot | Sens | Exemple |
|---|---|---|
| by | au plus tard | *Finish it **by** Friday.* |
| until | en continu jusqu'à | *Work **until** Friday.* |

## Pas de will après when
| Français | Anglais |
|---|---|
| quand tu **arriveras** | *when you **arrive*** |
| quand j'**aurai fini** | *when I **have finished*** |

## Une supposition
*He**'ll have arrived** by now.* — Il doit être arrivé, à l'heure qu'il est.`,
  exercices: [
    { type: "trous", question: "I'll ___ finished by Friday.", indice: "auxiliaire", reponses: ["have"] },
    { type: "paires", paires: [["will have done", "aura fait"], ["by", "d'ici / avant"], ["deadline", "date limite"], ["until", "jusqu'à"], ["by then", "d'ici là"]] },
    { type: "trous", question: "Please reply ___ Monday. (au plus tard)", indice: "d'ici", reponses: ["by"] },
    { type: "ordre", question: "J'aurai fini d'ici vendredi.", mots: ["I'll", "have", "finished", "by", "Friday."], reponses: ["I'll have finished by Friday."] },
    { type: "traduction", sens: "fr-en", question: "J'aurai fini d'ici lundi.", reponses: ["I'll have finished by Monday. / I'll be finished by Monday. / I'll be done by Monday. / I will have finished by Monday. / I will be finished by Monday. / I will be done by Monday."] },
    { type: "dictee", audio: "We must reply by Monday.", traduction: "Nous devons répondre d'ici lundi.", reponses: ["We must reply by Monday."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Reste jusqu'à vendredi. »", options: ["Stay until Friday.", "Stay by Friday.", "Stay for Friday."], reponse: "Stay until Friday." },
    { type: "ecoute", audio: "The deadline is next Thursday.", traduction: "La date limite est jeudi prochain.", options: ["The deadline is next Thursday.", "I'm working until six tonight.", "We'll have moved house by then."], reponse: "The deadline is next Thursday." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Quand tu arriveras, je serai parti. »", options: ["When you arrive, I'll have left.", "When you'll arrive, I'll have left.", "When you arrive, I have left."], reponse: "When you arrive, I'll have left." },
    { type: "ordre", question: "Nous ne respecterons pas le délai.", mots: ["We", "won't", "meet", "the", "deadline."], reponses: ["We won't meet the deadline."] },
    { type: "dictee", audio: "We'll have moved house by then.", traduction: "Nous aurons déménagé d'ici là.", reponses: ["We'll have moved house by then. / We will have moved house by then."] },
  ],
});
