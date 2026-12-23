Cours.lecon("russe", {
  id: "a2-u07-l04",
  titre: "Мыться, учиться : les verbes en -ся",
  objectifs: ["Reconnaître un verbe en -ся", "Le conjuguer", "Parler de sa routine"],
  vocabulaire: [
    { id: "ru.prosypatsya", en: "просыпаться", fr: "se réveiller", exemple: { en: "Я просыпаюсь в семь часов.", fr: "Je me réveille à sept heures." } },
    { id: "ru.mytsya", en: "мыться", fr: "se laver", exemple: { en: "Он моется каждое утро.", fr: "Il se lave chaque matin." } },
    { id: "ru.odevatsya", en: "одеваться", fr: "s'habiller", exemple: { en: "Дети одеваются сами.", fr: "Les enfants s'habillent tout seuls." } },
    { id: "ru.uchitsya-a2-u07-l04", en: "учиться", fr: "étudier / faire ses études", exemple: { en: "Она учится в университете.", fr: "Elle étudie à l'université." } },
    { id: "ru.zanimatsya-a2-u07-l04", en: "заниматься", fr: "s'occuper de / pratiquer", note: "+ instrumental", exemple: { en: "Я занимаюсь спортом.", fr: "Je fais du sport." } },
    { id: "ru.boyatsya-a2-u07-l04", en: "бояться", fr: "avoir peur", note: "+ génitif", exemple: { en: "Моя сестра боится собак.", fr: "Ma sœur a peur des chiens." } },
    { id: "ru.lozhitsya-spat", en: "ложиться спать", fr: "aller se coucher", exemple: { en: "Мы ложимся спать поздно.", fr: "Nous nous couchons tard." } },
  ],
  grammaire: `## -ся ou -сь ?
Le verbe se conjugue normalement, puis on ajoute :
- **-ся** après une consonne : *он мо**ет**ся, мы мо**ем**ся*
- **-сь** après une voyelle : *я мо**ю**сь, вы мо**ете**сь*

| | мыться |
|---|---|
| *я* | *моюсь* |
| *ты* | *моешься* |
| *он* | *моется* |
| *мы* | *моемся* |
| *вы* | *моетесь* |
| *они* | *моются* |

Prononciation : *-ться* et *-тся* se disent tous deux « -tsa ».

## Trois emplois
| Emploi | Exemple |
|---|---|
| sur soi | *мыться* — se laver |
| l'un l'autre | *встречаться* — se retrouver |
| sans raison visible | *бояться* (avoir peur), *смеяться* (rire) |

## Avec ou sans -ся
- *Я **мою** машину.* — Je lave la voiture.
- *Я **моюсь**.* — Je me lave.`,
  exercices: [
    { type: "trous", question: "Я занимаю___ спортом.", indice: "terminaison", reponses: ["сь"] },
    { type: "paires", paires: [["просыпаться", "se réveiller"], ["мыться", "se laver"], ["одеваться", "s'habiller"], ["учиться", "étudier / faire ses études"], ["заниматься", "s'occuper de / pratiquer"]] },
    { type: "trous", question: "Он моет___ каждое утро.", indice: "terminaison", reponses: ["ся"] },
    { type: "ordre", question: "Je me réveille à sept heures.", mots: ["Я", "просыпаюсь", "в", "семь", "часов."], reponses: ["Я просыпаюсь в семь часов."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je lave la voiture. »", options: ["Я мою машину.", "Я моюсь машину.", "Я моюсь машиной."], reponse: "Я мою машину." },
    { type: "dictee", audio: "Он моется каждое утро.", traduction: "Il se lave chaque matin.", reponses: ["Он моется каждое утро."] },
    { type: "traduction", sens: "fr-en", question: "Elle étudie à l'université.", reponses: ["Она учится в университете."] },
    { type: "ecoute", audio: "Дети одеваются сами.", traduction: "Les enfants s'habillent tout seuls.", options: ["Дети одеваются сами.", "Она учится в университете.", "Я занимаюсь спортом."], reponse: "Дети одеваются сами." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ma sœur a peur des chiens. »", options: ["Моя сестра боится собак.", "Моя сестра боит собак.", "Моя сестра боится собаки быть."], reponse: "Моя сестра боится собак." },
    { type: "ordre", question: "Nous nous couchons tard.", mots: ["Мы", "ложимся", "спать", "поздно."], reponses: ["Мы ложимся спать поздно."] },
    { type: "dictee", audio: "Моя сестра боится собак.", traduction: "Ma sœur a peur des chiens.", reponses: ["Моя сестра боится собак."] },
  ],
});
