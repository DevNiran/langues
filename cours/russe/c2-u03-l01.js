Cours.lecon("russe", {
  id: "c2-u03-l01",
  titre: "Une idée, quatre registres",
  objectifs: ["Reformuler selon le public", "Choisir entre synonymes", "Alléger une phrase lourde"],
  vocabulaire: [
    { id: "ru.zhrat", en: "жрать", fr: "bouffer (vulgaire)", exemple: { en: "Хватит жрать, пора работать!", fr: "Arrête de bouffer, il faut travailler !" } },
    { id: "ru.kushat", en: "кушать", fr: "manger (à table, à un enfant)", note: "Un adulte dit « я ем », pas « я кушаю ».", exemple: { en: "Садитесь кушать, дети!", fr: "À table, les enfants !" } },
    { id: "ru.skonchatsya", en: "скончаться", fr: "décéder", exemple: { en: "Писатель скончался в Париже.", fr: "L'écrivain est décédé à Paris." } },
    { id: "ru.priobresti", en: "приобрести", fr: "acquérir", exemple: { en: "Билеты можно приобрести в кассе.", fr: "On peut se procurer les billets à la caisse." } },
    { id: "ru.raspolagat", en: "располагать", fr: "disposer de (+ instrumental)", exemple: { en: "Мы не располагаем такой информацией.", fr: "Nous ne disposons pas de cette information." } },
    { id: "ru.koroche", en: "короче", fr: "bref", exemple: { en: "Короче, мы никуда не поехали.", fr: "Bref, on n'est allés nulle part." } },
  ],
  grammaire: `## Une échelle de synonymes
| Soutenu | Neutre | Familier |
|---|---|---|
| *скончаться* | *умереть* | *помереть* |
| *приобрести* | *купить* | *взять* |
| *супруг, супруга* | *муж, жена* | *муженёк* |
| *денежные средства* | *деньги* | *бабки* |
| *отказать* | *не разрешить* | *послать* |
| *весьма* | *очень* | *жутко, страшно* |

## Le même message
- **Affiche** : *Просьба не шуметь.*
- **À un voisin** : *Извините, не могли бы вы сделать музыку потише?*
- **À son frère** : *Сделай потише, а?*
- **En colère** : *Да выключи ты эту музыку!*

## Alléger
| Lourd | Mieux |
|---|---|
| *осуществлять продажу товаров* | *продавать товары* |
| *книга, которая лежит на столе, который стоит у окна* | *книга на столе у окна* |
| *в настоящее время* | *сейчас* |

## Les faux pas d'un très bon élève
- *надеть* **пальто** (sur soi), mais *одеть* **ребёнка** (quelqu'un)
- *звони́т*, jamais *зво́нит*
- *Я учусь русскому* : on préfère *учу русский* ou *изучаю русский язык*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Dans une nécrologie :", options: ["Он скончался.", "Он помер.", "Он умер, короче."], reponse: "Он скончался." },
    { type: "paires", paires: [["жрать", "bouffer (vulgaire)"], ["кушать", "manger (à table, à un enfant)"], ["скончаться", "décéder"], ["приобрести", "acquérir"], ["располагать", "disposer de (+ instrumental)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« mettre son manteau »", options: ["надеть пальто", "одеть пальто", "положить пальто"], reponse: "надеть пальто" },
    { type: "ordre", question: "Arrête de bouffer, il faut travailler !", mots: ["Хватит", "жрать,", "пора", "работать!"], reponses: ["Хватит жрать, пора работать!"] },
    { type: "trous", question: "Мы не ___ этой информацией.", indice: "disposons (soutenu)", reponses: ["располагаем"] },
    { type: "dictee", audio: "Садитесь кушать, дети!", traduction: "À table, les enfants !", reponses: ["Садитесь кушать, дети!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le plus poli :", options: ["Не могли бы вы сделать музыку потише?", "Сделай потише, а?", "Выключи музыку!"], reponse: "Не могли бы вы сделать музыку потише?" },
    { type: "ecoute", audio: "Писатель скончался в Париже.", traduction: "L'écrivain est décédé à Paris.", options: ["Писатель скончался в Париже.", "Билеты можно приобрести в кассе.", "Мы не располагаем такой информацией."], reponse: "Писатель скончался в Париже." },
    { type: "traduction", sens: "fr-en", question: "Bref, on n'est allés nulle part.", reponses: ["Короче, мы никуда не поехали. / Короче, мы никуда не пошли."] },
    { type: "ordre", question: "Bref, on n'est allés nulle part.", mots: ["Короче,", "мы", "никуда", "не", "поехали."], reponses: ["Короче, мы никуда не поехали."] },
    { type: "dictee", audio: "Мы не располагаем такой информацией.", traduction: "Nous ne disposons pas de cette information.", reponses: ["Мы не располагаем такой информацией."] },
  ],
});
