Cours.lecon("russe", {
  id: "b1-u06-l01",
  titre: "Свой, себя, сам",
  objectifs: ["Dire « son propre »", "Employer себя à tous les cas", "Insister avec сам"],
  vocabulaire: [
    { id: "ru.svoy", en: "свой", fr: "son (propre), mon, ton…", exemple: { en: "Он любит свою работу.", fr: "Il aime son travail." } },
    { id: "ru.sebya", en: "себя", fr: "soi, se, moi-même…", exemple: { en: "Расскажите о себе.", fr: "Parlez-moi de vous." } },
    { id: "ru.sam", en: "сам", fr: "lui-même, tout seul", exemple: { en: "Я сделаю это сам.", fr: "Je le ferai moi-même." } },
    { id: "ru.drug-druga", en: "друг друга", fr: "l'un l'autre", exemple: { en: "Они хорошо знают друг друга.", fr: "Ils se connaissent bien." } },
    { id: "ru.chuvstvovat-sebya", en: "чувствовать себя", fr: "se sentir", exemple: { en: "Как ты себя чувствуешь?", fr: "Comment te sens-tu ?" } },
    { id: "ru.vesti-sebya", en: "вести себя", fr: "se comporter", exemple: { en: "Дети хорошо вели себя.", fr: "Les enfants se sont bien comportés." } },
    { id: "ru.s-soboy", en: "с собой", fr: "avec soi (emporter)", exemple: { en: "Возьми с собой паспорт.", fr: "Prends ton passeport avec toi." } },
  ],
  grammaire: `## Свой : le possesseur est le sujet
- *Он любит **свою** жену.* — Il aime sa femme (la sienne).
- *Он любит **его** жену.* — Il aime sa femme (celle d'un autre !).

Avec *я* et *ты*, les deux sont possibles : *Я люблю **мою / свою** работу.* Avec *он, она, они*, le choix change le sens.

*Свой* ne peut pas être au sujet : *Он сказал, что **его** брат болен.*

## Себя, sans nominatif
| Gén., Acc. | Dat., Prép. | Instr. |
|---|---|---|
| *себя* | *себе* | *собой* |

La même forme sert à toutes les personnes : *Я купил **себе** куртку. Она купила **себе** куртку.*

## Сам : j'insiste
Il s'accorde : *сам, сама, само, сами*.
- *Она **сама** всё сделала.* — Elle a tout fait elle-même.

## Друг друга
Seul le deuxième mot se décline, la préposition se met **au milieu** : *друг **с** другом*, *друг **о** друге*.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Anna aime son mari (le sien). »", options: ["Анна любит своего мужа.", "Анна любит её мужа.", "Анна любит свой муж."], reponse: "Анна любит своего мужа." },
    { type: "paires", paires: [["свой", "son (propre), mon, ton…"], ["себя", "soi, se, moi-même…"], ["сам", "lui-même, tout seul"], ["друг друга", "l'un l'autre"], ["чувствовать себя", "se sentir"]] },
    { type: "trous", question: "Я купил ___ новый телефон.", indice: "à moi-même", reponses: ["себе"] },
    { type: "ordre", question: "Il aime son travail.", mots: ["Он", "любит", "свою", "работу."], reponses: ["Он любит свою работу."] },
    { type: "trous", question: "Она всё сделала ___.", indice: "elle-même", reponses: ["сама"] },
    { type: "dictee", audio: "Расскажите о себе.", traduction: "Parlez-moi de vous.", reponses: ["Расскажите о себе."] },
    { type: "traduction", sens: "fr-en", question: "Comment te sens-tu ?", reponses: ["Как ты себя чувствуешь? / Как ты чувствуешь себя?"] },
    { type: "ecoute", audio: "Я сделаю это сам.", traduction: "Je le ferai moi-même.", options: ["Я сделаю это сам.", "Они хорошо знают друг друга.", "Как ты себя чувствуешь?"], reponse: "Я сделаю это сам." },
    { type: "trous", question: "Мы часто говорим друг ___ другом.", indice: "avec", reponses: ["с"] },
    { type: "ordre", question: "Prends ton passeport avec toi.", mots: ["Возьми", "с", "собой", "паспорт."], reponses: ["Возьми с собой паспорт."] },
    { type: "dictee", audio: "Дети хорошо вели себя.", traduction: "Les enfants se sont bien comportés.", reponses: ["Дети хорошо вели себя."] },
  ],
});
