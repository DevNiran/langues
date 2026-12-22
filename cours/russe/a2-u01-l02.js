Cours.lecon("russe", {
  id: "a2-u01-l02",
  titre: "Сколько ? Les quantités",
  objectifs: ["Employer le génitif pluriel", "Exprimer une quantité", "Demander combien"],
  vocabulaire: [
    { id: "ru.mnogo", en: "много", fr: "beaucoup (de)", exemple: { en: "Здесь много людей.", fr: "Il y a beaucoup de gens ici." } },
    { id: "ru.malo", en: "мало", fr: "peu (de)", exemple: { en: "У нас мало времени.", fr: "Nous avons peu de temps." } },
    { id: "ru.neskolko", en: "несколько", fr: "quelques", exemple: { en: "Я знаю несколько слов.", fr: "Je connais quelques mots." } },
    { id: "ru.butylka", en: "бутылка", fr: "bouteille", exemple: { en: "Бутылка воды стоит сто рублей.", fr: "La bouteille d'eau coûte cent roubles." } },
    { id: "ru.kilogramm", en: "килограмм", fr: "kilo", exemple: { en: "Дайте килограмм яблок.", fr: "Donnez-moi un kilo de pommes." } },
    { id: "ru.dengi", en: "деньги", fr: "argent", note: "Toujours au pluriel.", exemple: { en: "У меня нет денег.", fr: "Je n'ai pas d'argent." } },
  ],
  grammaire: `## Après une quantité : génitif
- indénombrable : **singulier** — *много вод**ы**, стакан ча**я***
- dénombrable : **pluriel** — *много студент**ов***

## Le génitif pluriel
| Type | Fin | Exemple |
|---|---|---|
| masculin (consonne) | **-ов** | *студентов, часов* |
| masculin -ж, -ш, -ч, -щ, et -ь | **-ей** | *врачей, рублей, ночей* |
| féminin **-а**, neutre **-о** | **rien** | *книг, слов, минут* |
| avec voyelle ajoutée | | *окно → окон, девушка → девушек* |

À part : *люди → людей, дети → детей, год → лет, друзья → друзей*

## Avec un nombre
| | |
|---|---|
| 1 | *один студент* |
| 2, 3, 4 | *два студент**а*** (gén. sing.) |
| 5 et plus | *пять студент**ов*** (gén. plur.) |`,
  exercices: [
    { type: "trous", question: "Много ___ (студент)", indice: "étudiants", reponses: ["студентов"] },
    { type: "paires", paires: [["много", "beaucoup (de)"], ["мало", "peu (de)"], ["несколько", "quelques"], ["бутылка", "bouteille"], ["килограмм", "kilo"]] },
    { type: "trous", question: "Пять ___ (книга)", indice: "livres", reponses: ["книг"] },
    { type: "ordre", question: "Il y a beaucoup de gens ici.", mots: ["Здесь", "много", "людей."], reponses: ["Здесь много людей."] },
    { type: "trous", question: "Два ___ (студент)", indice: "étudiants", reponses: ["студента"] },
    { type: "dictee", audio: "У нас мало времени.", traduction: "Nous avons peu de temps.", reponses: ["У нас мало времени."] },
    { type: "traduction", sens: "fr-en", question: "Je n'ai pas d'argent.", reponses: ["У меня нет денег."] },
    { type: "ecoute", audio: "Я знаю несколько слов.", traduction: "Je connais quelques mots.", options: ["Я знаю несколько слов.", "Бутылка воды стоит сто рублей.", "Дайте килограмм яблок."], reponse: "Я знаю несколько слов." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« beaucoup de gens »", options: ["много людей", "много люди", "много людям"], reponse: "много людей" },
    { type: "ordre", question: "Je n'ai pas d'argent.", mots: ["У", "меня", "нет", "денег."], reponses: ["У меня нет денег."] },
    { type: "dictee", audio: "Дайте килограмм яблок.", traduction: "Donnez-moi un kilo de pommes.", reponses: ["Дайте килограмм яблок."] },
  ],
});
