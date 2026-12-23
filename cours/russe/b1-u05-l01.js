Cours.lecon("russe", {
  id: "b1-u05-l01",
  titre: "Два стола, пять столов",
  objectifs: ["Choisir le cas après un nombre", "Dire une date et une année", "Exprimer un âge ou une durée"],
  vocabulaire: [
    { id: "ru.dva-goda", en: "два года", fr: "deux ans", exemple: { en: "Я живу здесь два года.", fr: "J'habite ici depuis deux ans." } },
    { id: "ru.pyat-let", en: "пять лет", fr: "cinq ans", exemple: { en: "Ей было пять лет.", fr: "Elle avait cinq ans." } },
    { id: "ru.dvadtsat-odin", en: "двадцать один", fr: "vingt et un", exemple: { en: "В группе двадцать один студент.", fr: "Il y a vingt et un étudiants dans le groupe." } },
    { id: "ru.v-dve-tysyachi-dvadtsatom-godu", en: "в две тысячи двадцатом году", fr: "en 2020", exemple: { en: "Мы познакомились в две тысячи двадцатом году.", fr: "Nous nous sommes rencontrés en 2020." } },
    { id: "ru.pervoye-maya", en: "первое мая", fr: "le 1er mai", exemple: { en: "Сегодня первое мая.", fr: "Aujourd'hui, c'est le 1er mai." } },
    { id: "ru.cherez-nedelyu", en: "через неделю", fr: "dans une semaine", exemple: { en: "Экзамен будет через неделю.", fr: "L'examen aura lieu dans une semaine." } },
    { id: "ru.nedelyu-nazad", en: "неделю назад", fr: "il y a une semaine", exemple: { en: "Он приехал неделю назад.", fr: "Il est arrivé il y a une semaine." } },
  ],
  grammaire: `## Le nombre commande le cas
| Nombre (dernier mot) | Cas | Exemple |
|---|---|---|
| 1, 21, 31… | nominatif singulier | *один стол, двадцать один стол* |
| 2, 3, 4, 22… | **génitif singulier** | *два стола, три книги* |
| 5 à 20, 25… | **génitif pluriel** | *пять столов, десять книг* |

11, 12, 13 et 14 suivent la règle de 5 : *одиннадцать столов*.

*Два* devient *две* au féminin : *две книги*.

## Année et âge
*Год* change complètement : *один год*, *два года*, *пять **лет***.

## Les dates
- **C'est le…** : ordinal neutre + mois au génitif : *первое мая*
- **Le… (il s'est passé)** : ordinal au génitif : *Он родился **первого** мая.*
- **En quelle année** : *в* + prépositionnel, seul le dernier mot se décline : *в две тысячи двадцат**ом** году*

## Avant, après
- *через неделю* — dans une semaine
- *неделю назад* — il y a une semaine (après le nom)
- *за неделю* — en une semaine : *Я прочитал книгу за неделю.*`,
  exercices: [
    { type: "trous", question: "У меня два ___ (брат).", indice: "frères", reponses: ["брата"], explication: "Après 2, 3 et 4 : génitif singulier." },
    { type: "paires", paires: [["два года", "deux ans"], ["пять лет", "cinq ans"], ["двадцать один", "vingt et un"], ["в две тысячи двадцатом году", "en 2020"], ["первое мая", "le 1er mai"]] },
    { type: "trous", question: "Здесь двенадцать ___ (стол).", indice: "tables", reponses: ["столов"] },
    { type: "ordre", question: "J'habite ici depuis deux ans.", mots: ["Я", "живу", "здесь", "два", "года."], reponses: ["Я живу здесь два года."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Elle a vingt et un ans. »", options: ["Ей двадцать один год.", "Ей двадцать один лет.", "Ей двадцать один года."], reponse: "Ей двадцать один год." },
    { type: "dictee", audio: "Ей было пять лет.", traduction: "Elle avait cinq ans.", reponses: ["Ей было пять лет."] },
    { type: "traduction", sens: "fr-en", question: "Il est né le 1er mai.", reponses: ["Он родился первого мая."] },
    { type: "ecoute", audio: "В группе двадцать один студент.", traduction: "Il y a vingt et un étudiants dans le groupe.", options: ["В группе двадцать один студент.", "Мы познакомились в две тысячи двадцатом году.", "Сегодня первое мая."], reponse: "В группе двадцать один студент." },
    { type: "trous", question: "Экзамен будет ___ неделю.", indice: "dans", reponses: ["через"] },
    { type: "ordre", question: "Il est arrivé il y a une semaine.", mots: ["Он", "приехал", "неделю", "назад."], reponses: ["Он приехал неделю назад."] },
    { type: "traduction", sens: "fr-en", question: "J'ai cinq livres.", reponses: ["У меня пять книг."] },
    { type: "dictee", audio: "Экзамен будет через неделю.", traduction: "L'examen aura lieu dans une semaine.", reponses: ["Экзамен будет через неделю."] },
  ],
});
