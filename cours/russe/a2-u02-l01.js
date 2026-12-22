Cours.lecon("russe", {
  id: "a2-u02-l01",
  titre: "Мне нравится : le datif",
  objectifs: ["Former le datif", "Dire ce qui plaît", "Exprimer un état"],
  vocabulaire: [
    { id: "ru.mne-nravitsya", en: "мне нравится", fr: "ça me plaît / j'aime", exemple: { en: "Мне нравится этот город.", fr: "Cette ville me plaît." } },
    { id: "ru.mne-kholodno", en: "мне холодно", fr: "j'ai froid", exemple: { en: "Закрой окно, мне холодно.", fr: "Ferme la fenêtre, j'ai froid." } },
    { id: "ru.nuzhno", en: "нужно", fr: "il faut / avoir besoin", exemple: { en: "Мне нужно идти.", fr: "Il faut que j'y aille." } },
    { id: "ru.pomogat", en: "помогать", fr: "aider", exemple: { en: "Я помогаю брату.", fr: "J'aide mon frère." } },
    { id: "ru.zvonit", en: "звонить", fr: "téléphoner", exemple: { en: "Она звонит подруге.", fr: "Elle téléphone à une amie." } },
    { id: "ru.po", en: "по", fr: "dans / le long de / par", exemple: { en: "Мы гуляем по городу.", fr: "Nous nous promenons dans la ville." } },
  ],
  grammaire: `## À qui ?
| Nom | Datif |
|---|---|
| m., n. *брат* | *брат**у*** |
| m. *учитель* | *учител**ю*** |
| f. *сестра* | *сестр**е*** |

Pronoms : *мне, тебе, ему, ей, нам, вам, им*

## « À moi froid »
| Russe | Français |
|---|---|
| *Мне холодно / жарко.* | J'ai froid / chaud. |
| *Мне скучно.* | Je m'ennuie. |
| *Мне двадцать лет.* | J'ai vingt ans. |
| *Мне нужно / надо…* | Il me faut… |
| *Мне можно?* | J'ai le droit ? |

## Нравиться
- une chose : *Мне нрав**ится** фильм.*
- plusieurs : *Мне нрав**ятся** фильмы.*

*любить* = aimer (en général, profondément) ; *нравиться* = plaire, trouver bien`,
  exercices: [
    { type: "trous", question: "___ холодно.", indice: "j'ai (à moi)", reponses: ["Мне"] },
    { type: "paires", paires: [["мне нравится", "ça me plaît / j'aime"], ["мне холодно", "j'ai froid"], ["нужно", "il faut / avoir besoin"], ["помогать", "aider"], ["звонить", "téléphoner"]] },
    { type: "trous", question: "Я помогаю ___ (брат).", indice: "frère", reponses: ["брату"] },
    { type: "ordre", question: "Cette ville me plaît.", mots: ["Мне", "нравится", "этот", "город."], reponses: ["Мне нравится этот город."] },
    { type: "trous", question: "Мне ___ эти фильмы.", indice: "plaisent", reponses: ["нравятся"] },
    { type: "dictee", audio: "Закрой окно, мне холодно.", traduction: "Ferme la fenêtre, j'ai froid.", reponses: ["Закрой окно, мне холодно."] },
    { type: "traduction", sens: "fr-en", question: "Cette ville me plaît.", reponses: ["Мне нравится этот город."] },
    { type: "ecoute", audio: "Мне нужно идти.", traduction: "Il faut que j'y aille.", options: ["Мне нужно идти.", "Я помогаю брату.", "Она звонит подруге."], reponse: "Мне нужно идти." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Elle a chaud. »", options: ["Ей жарко.", "Она жарко.", "Её жарко."], reponse: "Ей жарко." },
    { type: "ordre", question: "Nous nous promenons dans la ville.", mots: ["Мы", "гуляем", "по", "городу."], reponses: ["Мы гуляем по городу."] },
    { type: "dictee", audio: "Она звонит подруге.", traduction: "Elle téléphone à une amie.", reponses: ["Она звонит подруге."] },
  ],
});
