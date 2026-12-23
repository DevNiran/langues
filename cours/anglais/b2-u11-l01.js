Cours.lecon("anglais", {
  id: "b2-u11-l01",
  titre: "Walking home, having eaten",
  objectifs: ["Raccourcir une relative", "Relier deux actions", "Éviter le participe « orphelin »"],
  vocabulaire: [
    { id: "en.walking-home", en: "walking home", fr: "en rentrant à pied", exemple: { en: "Walking home, I met an old friend.", fr: "En rentrant à pied, j'ai croisé un vieil ami." } },
    { id: "en.having-finished", en: "having finished", fr: "ayant fini", exemple: { en: "Having finished her work, she left.", fr: "Ayant fini son travail, elle est partie." } },
    { id: "en.not-knowing", en: "not knowing", fr: "ne sachant pas", exemple: { en: "Not knowing what to say, I smiled.", fr: "Ne sachant que dire, j'ai souri." } },
    { id: "en.made-in", en: "made in", fr: "fabriqué en", exemple: { en: "I bought a watch made in Japan.", fr: "J'ai acheté une montre fabriquée au Japon." } },
    { id: "en.after-leaving", en: "after leaving", fr: "après avoir quitté", exemple: { en: "After leaving school, he moved to Leeds.", fr: "Après avoir quitté l'école, il est parti à Leeds." } },
    { id: "en.without-thinking", en: "without thinking", fr: "sans réfléchir", exemple: { en: "I said it without thinking.", fr: "Je l'ai dit sans réfléchir." } },
  ],
  grammaire: `## Raccourcir une relative
| Longue | Courte |
|---|---|
| *the man **who is sitting** there* | *the man **sitting** there* |
| *the house **which was built** in 1900* | *the house **built** in 1900* |
| *anyone **who wants** to come* | *anyone **wanting** to come* |

*-ing* : sens actif. *-ed* (participe passé) : sens passif.

## Relier deux actions, même sujet
| Forme | Sens |
|---|---|
| ***Walking** home, I saw her.* | en même temps |
| ***Having eaten**, we left.* | avant |
| ***Feeling** tired, I went to bed.* | parce que |
| ***Seen** from above, it looks tiny.* | passif : vue d'en haut |
| ***Not wanting** to be late, he ran.* | négation devant |

## Après une préposition ou un mot de temps
*before **leaving**, after **eating**, while **driving**, by **working** hard* (en travaillant dur), *instead of **waiting**, without **looking***

## Le piège du participe orphelin
Le sujet doit être le même : « Walking home, **the rain** started » voudrait dire que la pluie rentrait à pied ! Correct : *While I was walking home, the rain started.*`,
  exercices: [
    { type: "trous", question: "___ (finish) her work, she left.", indice: "ayant fini (deux mots)", reponses: ["Having finished"] },
    { type: "paires", paires: [["walking home", "en rentrant à pied"], ["having finished", "ayant fini"], ["not knowing", "ne sachant pas"], ["made in", "fabriqué en"], ["after leaving", "après avoir quitté"]] },
    { type: "trous", question: "I bought a watch ___ in Japan.", indice: "fabriquée", reponses: ["made"] },
    { type: "ordre", question: "En rentrant à pied, j'ai croisé un vieil ami.", mots: ["Walking", "home,", "I", "met", "an", "old", "friend."], reponses: ["Walking home, I met an old friend."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Correct :", options: ["Walking home, I got wet.", "Walking home, the rain started.", "Walked home, I got wet."], reponse: "Walking home, I got wet." },
    { type: "dictee", audio: "Having finished her work, she left.", traduction: "Ayant fini son travail, elle est partie.", reponses: ["Having finished her work, she left."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« en travaillant dur » (moyen)", options: ["by working hard", "in working hard", "with working hard"], reponse: "by working hard" },
    { type: "ecoute", audio: "Not knowing what to say, I smiled.", traduction: "Ne sachant que dire, j'ai souri.", options: ["Not knowing what to say, I smiled.", "I bought a watch made in Japan.", "After leaving school, he moved to Leeds."], reponse: "Not knowing what to say, I smiled." },
    { type: "traduction", sens: "fr-en", question: "Je l'ai dit sans réfléchir.", reponses: ["I said it without thinking."] },
    { type: "ordre", question: "Je l'ai dit sans réfléchir.", mots: ["I", "said", "it", "without", "thinking."], reponses: ["I said it without thinking."] },
    { type: "dictee", audio: "After leaving school, he moved to Leeds.", traduction: "Après avoir quitté l'école, il est parti à Leeds.", reponses: ["After leaving school, he moved to Leeds."] },
  ],
});
