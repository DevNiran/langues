Cours.lecon("russe", {
  id: "b1-u01-l01",
  titre: "Les six cas au pluriel",
  objectifs: ["Former les cas au pluriel", "Les reconnaître dans une phrase", "Accorder l'adjectif"],
  vocabulaire: [
    { id: "ru.druzyam", en: "друзьям", fr: "aux amis (datif)", exemple: { en: "Я пишу друзьям.", fr: "J'écris à des amis." } },
    { id: "ru.s-druzyami", en: "с друзьями", fr: "avec des amis", exemple: { en: "Мы отдыхаем с друзьями.", fr: "Nous passons nos vacances avec des amis." } },
    { id: "ru.o-detyakh", en: "о детях", fr: "des enfants (à propos)", exemple: { en: "Они говорят о детях.", fr: "Ils parlent des enfants." } },
    { id: "ru.novykh-domov", en: "новых домов", fr: "de nouvelles maisons", exemple: { en: "Здесь много новых домов.", fr: "Il y a beaucoup de maisons neuves ici." } },
    { id: "ru.v-bolshikh-gorodakh", en: "в больших городах", fr: "dans les grandes villes", exemple: { en: "Они живут в больших городах.", fr: "Ils vivent dans de grandes villes." } },
    { id: "ru.lyudey", en: "людей", fr: "gens (génitif, accusatif)", exemple: { en: "Я вижу этих людей каждый день.", fr: "Je vois ces gens tous les jours." } },
  ],
  grammaire: `## Trois cas très réguliers, pour tous les genres
| Cas | Fin | Exemple |
|---|---|---|
| datif | **-ам / -ям** | *студентам, книгам* |
| instrumental | **-ами / -ями** | *студентами, книгами* |
| prépositionnel | **-ах / -ях** | *студентах, книгах* |

## Les trois autres
| Cas | Forme |
|---|---|
| nominatif | *-ы, -и, -а, -я* |
| génitif | *-ов, -ей*, ou rien |
| accusatif | chose = nominatif ; être vivant = **génitif** |

*Я вижу дома.* / *Я вижу студент**ов**.*

## L'adjectif
| Nom. | Gén., Prép. | Dat. | Instr. |
|---|---|---|---|
| *нов**ые*** | *нов**ых*** | *нов**ым*** | *нов**ыми*** |

## Les irréguliers
*друзья : друзей, друзьям, друзьями, друзьях* ; *дети : детей, детям, **детьми**, детях* ; *люди : людей, людям, **людьми**, людях*`,
  exercices: [
    { type: "trous", question: "Я пишу ___ (друзья).", indice: "aux amis", reponses: ["друзьям"] },
    { type: "paires", paires: [["друзьям", "aux amis (datif)"], ["с друзьями", "avec des amis"], ["о детях", "des enfants (à propos)"], ["новых домов", "de nouvelles maisons"], ["в больших городах", "dans les grandes villes"]] },
    { type: "trous", question: "Мы говорим о ___ (книги).", indice: "livres", reponses: ["книгах"] },
    { type: "ordre", question: "J'écris à des amis.", mots: ["Я", "пишу", "друзьям."], reponses: ["Я пишу друзьям."] },
    { type: "trous", question: "Я говорю со ___ (студенты).", indice: "étudiants", reponses: ["студентами"] },
    { type: "dictee", audio: "Мы отдыхаем с друзьями.", traduction: "Nous passons nos vacances avec des amis.", reponses: ["Мы отдыхаем с друзьями."] },
    { type: "trous", question: "Много нов___ домов", indice: "terminaison", reponses: ["ых"] },
    { type: "ecoute", audio: "Они говорят о детях.", traduction: "Ils parlent des enfants.", options: ["Они говорят о детях.", "Здесь много новых домов.", "Они живут в больших городах."], reponse: "Они говорят о детях." },
    { type: "traduction", sens: "fr-en", question: "Je vois des étudiants.", reponses: ["Я вижу студентов."] },
    { type: "ordre", question: "Je vois ces gens tous les jours.", mots: ["Я", "вижу", "этих", "людей", "каждый", "день."], reponses: ["Я вижу этих людей каждый день."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« avec des enfants »", options: ["с детьми", "с детями", "с детей"], reponse: "с детьми" },
    { type: "dictee", audio: "Они живут в больших городах.", traduction: "Ils vivent dans de grandes villes.", reponses: ["Они живут в больших городах."] },
  ],
});
