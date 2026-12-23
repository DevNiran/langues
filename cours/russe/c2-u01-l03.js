Cours.lecon("russe", {
  id: "c2-u01-l03",
  titre: "La prononciation fine",
  objectifs: ["Prononcer les mots qui ne s'écrivent pas comme ils se disent", "Placer l'intonation d'une question", "Suivre un russe rapide"],
  vocabulaire: [
    { id: "ru.konechno", en: "конечно", fr: "bien sûr", note: "« ka-NIECH-na » : чн se dit « chn ».", exemple: { en: "Конечно, я вам помогу.", fr: "Bien sûr, je vous aiderai." } },
    { id: "ru.segodnya", en: "сегодня", fr: "aujourd'hui", note: "г se dit « v ».", exemple: { en: "Сегодня очень тепло.", fr: "Aujourd'hui, il fait très doux." } },
    { id: "ru.solntse", en: "солнце", fr: "soleil", note: "Le л ne se dit pas.", exemple: { en: "Солнце уже встало.", fr: "Le soleil s'est déjà levé." } },
    { id: "ru.serdtse", en: "сердце", fr: "cœur", note: "Le premier д ne se dit pas.", exemple: { en: "У неё доброе сердце.", fr: "Elle a bon cœur." } },
    { id: "ru.uchitsya", en: "учиться", fr: "étudier", note: "-ться se dit « tsa ».", exemple: { en: "Я хочу учиться в Москве.", fr: "Je veux étudier à Moscou." } },
    { id: "ru.skuchno", en: "скучно", fr: "ennuyeux", note: "« SKOUCH-na ».", exemple: { en: "Мне здесь очень скучно.", fr: "Je m'ennuie beaucoup ici." } },
  ],
  grammaire: `## Écrit et dit
| Écrit | Se dit |
|---|---|
| *здравствуйте* | « ZDRAST-vouy-tié », vite : « zdrasté » |
| *сейчас* | « chtchas » (familier) |
| *что, конечно* | « chto », « ka-NIECH-na » |
| *его, сегодня* | г → « v » |
| *-ться, -тся* | « tsa » |
| *солнце, сердце* | le л, le д ne se disent pas |

## Les consonnes se contaminent
| Règle | Exemple |
|---|---|
| devant une sourde, la consonne devient sourde | *водка* « VOT-ka » |
| devant une sonore, la consonne devient sonore | *сделать* « ZDIÉ-lat' » |
| même entre deux mots | *в парке* « F PAR-kié » |

## L'intonation
- question oui/non : monte **d'un coup** sur le mot clé puis retombe : *Ты **РАБОТАЕШЬ**?*
- question avec un mot interrogatif : l'accent est sur ce mot, puis la voix descend : ***Где** ты живёшь?*
- phrase inachevée : la voix monte à la fin du premier morceau : *Когда я приду **домой**, …*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« конечно » se dit", options: ["ka-NIECH-na", "ko-NIET-chno", "ka-NIEK-na"], reponse: "ka-NIECH-na" },
    { type: "paires", paires: [["конечно", "bien sûr"], ["сегодня", "aujourd'hui"], ["солнце", "soleil"], ["сердце", "cœur"], ["учиться", "étudier"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« водка » se dit", options: ["VOT-ka", "VOD-ka", "va-DKA"], reponse: "VOT-ka" },
    { type: "ordre", question: "Bien sûr, je vous aiderai.", mots: ["Конечно,", "я", "вам", "помогу."], reponses: ["Конечно, я вам помогу."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Dans « солнце », on ne dit pas", options: ["le л", "le н", "le ц"], reponse: "le л" },
    { type: "dictee", audio: "Сегодня очень тепло.", traduction: "Aujourd'hui, il fait très doux.", reponses: ["Сегодня очень тепло."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Dans « Ты работаешь? », la voix monte sur", options: ["работаешь", "ты", "aucun mot"], reponse: "работаешь" },
    { type: "ecoute", audio: "Солнце уже встало.", traduction: "Le soleil s'est déjà levé.", options: ["Солнце уже встало.", "У неё доброе сердце.", "Я хочу учиться в Москве."], reponse: "Солнце уже встало." },
    { type: "traduction", sens: "fr-en", question: "Bien sûr, je vous aiderai.", reponses: ["Конечно, я вам помогу. / Конечно, я помогу вам."] },
    { type: "ordre", question: "Je m'ennuie beaucoup ici.", mots: ["Мне", "здесь", "очень", "скучно."], reponses: ["Мне здесь очень скучно."] },
    { type: "dictee", audio: "Я хочу учиться в Москве.", traduction: "Je veux étudier à Moscou.", reponses: ["Я хочу учиться в Москве."] },
  ],
});
