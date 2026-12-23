Cours.lecon("russe", {
  id: "b2-u03-l01",
  titre: "Был построен : formes courtes et passif",
  objectifs: ["Former le passif de résultat", "Employer les adjectifs courts", "Reconnaître le passif en -ся"],
  vocabulaire: [
    { id: "ru.postroyen", en: "построен", fr: "(est) construit", exemple: { en: "Дом был построен в прошлом веке.", fr: "La maison a été construite au siècle dernier." } },
    { id: "ru.otkryt-b2-u03-l01", en: "открыт", fr: "ouvert", exemple: { en: "Магазин открыт до десяти.", fr: "Le magasin est ouvert jusqu'à dix heures." } },
    { id: "ru.zapreshcheno", en: "запрещено", fr: "(il est) interdit", exemple: { en: "Здесь курить запрещено.", fr: "Il est interdit de fumer ici." } },
    { id: "ru.gotov", en: "готов", fr: "prêt", exemple: { en: "Ужин уже готов.", fr: "Le dîner est déjà prêt." } },
    { id: "ru.dolzhen", en: "должен", fr: "(il) doit", exemple: { en: "Она должна вернуться завтра.", fr: "Elle doit rentrer demain." } },
    { id: "ru.zanyat", en: "занят", fr: "occupé", exemple: { en: "Извините, я сейчас занят.", fr: "Excusez-moi, je suis occupé en ce moment." } },
    { id: "ru.stroitsya", en: "строиться", fr: "être en construction", exemple: { en: "Здесь строится новая школа.", fr: "On construit ici une nouvelle école." } },
  ],
  grammaire: `## Le passif de résultat : participe court
On part du **perfectif** : *построить → построен*, *открыть → открыт*, *написать → написан*.

| Masc. | Fém. | Neutre | Pluriel |
|---|---|---|---|
| *построен* | *построен**а*** | *построен**о*** | *построен**ы*** |

- *Письмо **написано**.* — la lettre est écrite
- *Письмо **было написано** вчера.* — elle a été écrite hier
- *Письмо **будет написано** завтра.*

L'auteur se met à l'**instrumental** : *Роман написан **Толстым**.*

## Le passif en cours : -ся
Avec l'imperfectif : *Дом стро**ится**.* — La maison est en construction.

## Le « on » russe
Le plus naturel à l'oral, c'est le verbe à la 3e personne du pluriel sans sujet : *Здесь **строят** школу. Мне **сказали**, что…* — On m'a dit que…

## Adjectifs courts
Un état du moment : *рад, готов, занят, болен, голоден, уверен, нужен*.
- *Он **больной*** — c'est un malade ; *он **болен*** — il est malade en ce moment
- *Эта куртка мне **велика**.* — Cette veste est trop grande pour moi.`,
  exercices: [
    { type: "trous", question: "Книга была ___ (написать) в 1900 году.", indice: "écrite", reponses: ["написана"] },
    { type: "paires", paires: [["построен", "(est) construit"], ["открыт", "ouvert"], ["запрещено", "(il est) interdit"], ["готов", "prêt"], ["должен", "(il) doit"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Un nouvel hôtel est en construction. »", options: ["Строится новая гостиница.", "Построена новая гостиница.", "Строит новая гостиница."], reponse: "Строится новая гостиница." },
    { type: "ordre", question: "La maison a été construite au siècle dernier.", mots: ["Дом", "был", "построен", "в", "прошлом", "веке."], reponses: ["Дом был построен в прошлом веке."] },
    { type: "trous", question: "Роман написан ___ (Чехов).", indice: "par Tchekhov", reponses: ["Чеховым"] },
    { type: "dictee", audio: "Магазин открыт до десяти.", traduction: "Le magasin est ouvert jusqu'à dix heures.", reponses: ["Магазин открыт до десяти."] },
    { type: "traduction", sens: "fr-en", question: "On m'a dit que le magasin est fermé.", reponses: ["Мне сказали, что магазин закрыт."] },
    { type: "ecoute", audio: "Здесь курить запрещено.", traduction: "Il est interdit de fumer ici.", options: ["Здесь курить запрещено.", "Ужин уже готов.", "Она должна вернуться завтра."], reponse: "Здесь курить запрещено." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Cette veste est trop petite pour moi. »", options: ["Эта куртка мне мала.", "Эта куртка маленькая.", "Эта куртка меня мала."], reponse: "Эта куртка мне мала." },
    { type: "ordre", question: "On construit ici une nouvelle école.", mots: ["Здесь", "строится", "новая", "школа."], reponses: ["Здесь строится новая школа."] },
    { type: "dictee", audio: "Извините, я сейчас занят.", traduction: "Excusez-moi, je suis occupé en ce moment.", reponses: ["Извините, я сейчас занят."] },
  ],
});
