Cours.lecon("allemand", {
  id: "b2-u05-l01",
  titre: "Argumenter",
  objectifs: ["Enchaîner des arguments", "Placer le verbe après un connecteur", "Employer les connecteurs doubles"],
  vocabulaire: [
    { id: "de.deshalb", en: "deshalb", fr: "c'est pourquoi", exemple: { en: "Er ist krank, deshalb fehlt er.", fr: "Il est malade, c'est pourquoi il est absent." } },
    { id: "de.trotzdem", en: "trotzdem", fr: "malgré tout", exemple: { en: "Es regnet, trotzdem gehen wir.", fr: "Il pleut, nous y allons quand même." } },
    { id: "de.au-erdem", en: "außerdem", fr: "en outre", exemple: { en: "Außerdem ist es zu teuer.", fr: "En outre, c'est trop cher." } },
    { id: "de.je-desto", en: "je … desto", fr: "plus … plus", exemple: { en: "Je mehr ich lese, desto mehr lerne ich.", fr: "Plus je lis, plus j'apprends." } },
    { id: "de.meiner-meinung-nach", en: "meiner Meinung nach", fr: "à mon avis", exemple: { en: "Meiner Meinung nach ist das falsch.", fr: "À mon avis, c'est faux." } },
    { id: "de.sowohl-als-auch", en: "sowohl … als auch", fr: "aussi bien … que", exemple: { en: "Er spricht sowohl Deutsch als auch Russisch.", fr: "Il parle aussi bien allemand que russe." } },
  ],
  grammaire: `## Trois familles, trois ordres
| Famille | Verbe | Exemples |
|---|---|---|
| adverbes | **juste après** | *deshalb, trotzdem, außerdem, jedoch* |
| subordonnants | **à la fin** | *weil, obwohl, da* |
| coordonnants | ordre normal | *und, aber, denn, sondern* |

*…, **trotzdem gehe** ich.* / *…, **obwohl** es **regnet**.*

## Les doubles
| Allemand | Français |
|---|---|
| *je mehr…, desto besser* | plus… mieux c'est |
| *nicht nur…, sondern auch* | non seulement… mais aussi |
| *entweder… oder* | ou bien… ou bien |
| *weder… noch* | ni… ni |
| *zwar…, aber* | certes… mais |

*Je* + verbe à la fin, *desto* + verbe en 2 : *Je älter er **wird**, desto ruhiger **ist** er.*

## Aber ou sondern ?
Après une négation corrigée : *nicht rot, **sondern** blau*`,
  exercices: [
    { type: "trous", question: "Es regnet, ___ gehen wir.", indice: "quand même", reponses: ["trotzdem"] },
    { type: "paires", paires: [["deshalb", "c'est pourquoi"], ["trotzdem", "malgré tout"], ["außerdem", "en outre"], ["je … desto", "plus … plus"], ["meiner Meinung nach", "à mon avis"]] },
    { type: "trous", question: "Nicht rot, ___ blau.", indice: "mais", reponses: ["sondern"] },
    { type: "ordre", question: "Il est malade, c'est pourquoi il est absent.", mots: ["Er", "ist", "krank,", "deshalb", "fehlt", "er."], reponses: ["Er ist krank, deshalb fehlt er."] },
    { type: "trous", question: "Je mehr, ___ besser.", indice: "plus (mieux)", reponses: ["desto / umso"] },
    { type: "dictee", audio: "Es regnet, trotzdem gehen wir.", traduction: "Il pleut, nous y allons quand même.", reponses: ["Es regnet, trotzdem gehen wir."] },
    { type: "traduction", sens: "fr-en", question: "À mon avis, c'est faux.", reponses: ["Meiner Meinung nach ist das falsch."] },
    { type: "ecoute", audio: "Außerdem ist es zu teuer.", traduction: "En outre, c'est trop cher.", options: ["Außerdem ist es zu teuer.", "Je mehr ich lese, desto mehr lerne ich.", "Meiner Meinung nach ist das falsch."], reponse: "Außerdem ist es zu teuer." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ni… ni »", options: ["weder… noch", "entweder… oder", "nicht… nicht"], reponse: "weder… noch" },
    { type: "ordre", question: "Il parle aussi bien allemand que russe.", mots: ["Er", "spricht", "sowohl", "Deutsch", "als", "auch", "Russisch."], reponses: ["Er spricht sowohl Deutsch als auch Russisch."] },
    { type: "dictee", audio: "Meiner Meinung nach ist das falsch.", traduction: "À mon avis, c'est faux.", reponses: ["Meiner Meinung nach ist das falsch."] },
  ],
});
