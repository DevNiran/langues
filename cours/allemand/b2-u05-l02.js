Cours.lecon("allemand", {
  id: "b2-u05-l02",
  titre: "Je… desto, weder… noch : les doubles",
  objectifs: ["Employer les connecteurs doubles", "Dire plus… plus", "Placer les verbes"],
  vocabulaire: [
    { id: "de.je-desto", en: "je … desto", fr: "plus … plus", exemple: { en: "Je mehr ich lese, desto mehr lerne ich.", fr: "Plus je lis, plus j'apprends." } },
    { id: "de.sowohl-als-auch", en: "sowohl … als auch", fr: "aussi bien … que", exemple: { en: "Er spricht sowohl Deutsch als auch Russisch.", fr: "Il parle aussi bien allemand que russe." } },
    { id: "de.nicht-nur-sondern-auch", en: "nicht nur … sondern auch", fr: "non seulement … mais aussi", exemple: { en: "Sie ist nicht nur klug, sondern auch nett.", fr: "Elle est non seulement intelligente, mais aussi gentille." } },
    { id: "de.entweder-oder", en: "entweder … oder", fr: "ou bien … ou bien", exemple: { en: "Entweder du kommst, oder ich gehe.", fr: "Ou bien tu viens, ou bien je pars." } },
    { id: "de.weder-noch", en: "weder … noch", fr: "ni … ni", exemple: { en: "Ich habe weder Zeit noch Geld.", fr: "Je n'ai ni temps ni argent." } },
    { id: "de.zwar-aber", en: "zwar … aber", fr: "certes … mais", exemple: { en: "Es ist zwar teuer, aber gut.", fr: "C'est cher, certes, mais bon." } },
  ],
  grammaire: `## Le tableau
| Allemand | Français |
|---|---|
| *nicht nur…, sondern auch* | non seulement… mais aussi |
| *sowohl… als auch* | aussi bien… que |
| *entweder… oder* | ou bien… ou bien |
| *weder… noch* | ni… ni |
| *zwar…, aber* | certes… mais |
| *einerseits…, andererseits* | d'un côté… de l'autre |
| *je…, desto / umso* | plus… plus |

## Je… desto : deux ordres différents
| je + comparatif | , | desto + comparatif + verbe |
|---|---|---|
| *Je **älter** er **wird*** (fin) | , | *desto **ruhiger ist** er.* |

En raccourci : *Je mehr, desto besser!* — Plus il y en a, mieux c'est !

## Weder… noch : pas d'autre négation
*Ich habe **weder** Zeit **noch** Geld.* : ni *nicht*, ni *kein*.`,
  exercices: [
    { type: "trous", question: "Je mehr, ___ besser.", indice: "plus (mieux)", reponses: ["desto / umso"] },
    { type: "paires", paires: [["je … desto", "plus … plus"], ["sowohl … als auch", "aussi bien … que"], ["nicht nur … sondern auch", "non seulement … mais aussi"], ["entweder … oder", "ou bien … ou bien"], ["weder … noch", "ni … ni"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ni… ni »", options: ["weder… noch", "entweder… oder", "nicht… nicht"], reponse: "weder… noch" },
    { type: "ordre", question: "Plus je lis, plus j'apprends.", mots: ["Je", "mehr", "ich", "lese,", "desto", "mehr", "lerne", "ich."], reponses: ["Je mehr ich lese, desto mehr lerne ich."] },
    { type: "trous", question: "Entweder du kommst, ___ ich gehe.", indice: "ou bien", reponses: ["oder"] },
    { type: "dictee", audio: "Er spricht sowohl Deutsch als auch Russisch.", traduction: "Il parle aussi bien allemand que russe.", reponses: ["Er spricht sowohl Deutsch als auch Russisch."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je älter er wird, … »", options: ["desto ruhiger ist er", "desto er ist ruhiger", "desto ruhiger er ist"], reponse: "desto ruhiger ist er" },
    { type: "ecoute", audio: "Sie ist nicht nur klug, sondern auch nett.", traduction: "Elle est non seulement intelligente, mais aussi gentille.", options: ["Sie ist nicht nur klug, sondern auch nett.", "Entweder du kommst, oder ich gehe.", "Ich habe weder Zeit noch Geld."], reponse: "Sie ist nicht nur klug, sondern auch nett." },
    { type: "traduction", sens: "fr-en", question: "Je n'ai ni temps ni argent.", reponses: ["Ich habe weder Zeit noch Geld."] },
    { type: "ordre", question: "C'est cher, certes, mais bon.", mots: ["Es", "ist", "zwar", "teuer,", "aber", "gut."], reponses: ["Es ist zwar teuer, aber gut."] },
    { type: "dictee", audio: "Ich habe weder Zeit noch Geld.", traduction: "Je n'ai ni temps ni argent.", reponses: ["Ich habe weder Zeit noch Geld."] },
  ],
});
