Cours.lecon("italien", {
  id: "b1-u04-l01",
  titre: "Che, cui, il quale",
  objectifs: ["Relier deux phrases", "Employer che et cui", "Exprimer dont et ce que"],
  vocabulaire: [
    { id: "it.che", en: "che", fr: "qui / que", exemple: { en: "Il ragazzo che canta è mio cugino.", fr: "Le garçon qui chante est mon cousin." } },
    { id: "it.con-cui", en: "con cui", fr: "avec qui / avec lequel", exemple: { en: "L'amica con cui viaggio è svedese.", fr: "L'amie avec qui je voyage est suédoise." } },
    { id: "it.di-cui", en: "di cui", fr: "dont", exemple: { en: "Il libro di cui parlo è raro.", fr: "Le livre dont je parle est rare." } },
    { id: "it.in-cui", en: "in cui", fr: "où / dans lequel", exemple: { en: "La casa in cui vivo è antica.", fr: "La maison où je vis est ancienne." } },
    { id: "it.quello-che", en: "quello che", fr: "ce qui / ce que", exemple: { en: "Non capisco quello che dici.", fr: "Je ne comprends pas ce que tu dis." } },
    { id: "it.il-cui", en: "il cui", fr: "dont le", exemple: { en: "È un autore il cui stile mi piace.", fr: "C'est un auteur dont j'aime le style." } },
  ],
  grammaire: `## Che ou cui ?
| Forme | Emploi |
|---|---|
| **che** | sujet et complément direct |
| préposition + **cui** | tout le reste : *a cui, da cui, per cui, su cui* |

*Il film **che** ho visto* — *l'uomo **a cui** ho parlato*

## Dont
- *la persona **di cui** parlo*
- *l'attore **il cui** figlio canta* — l'acteur dont le fils chante (l'article s'accorde avec *figlio*)

## Il quale
*il quale, la quale, i quali, le quali* : plus soutenu, utile pour lever un doute.

## Chi = celui qui
***Chi** dorme non piglia pesci.*`,
  exercices: [
    { type: "trous", question: "Il film ___ ho visto è bello.", indice: "que", reponses: ["che"] },
    { type: "paires", paires: [["che", "qui / que"], ["con cui", "avec qui / avec lequel"], ["di cui", "dont"], ["in cui", "où / dans lequel"], ["quello che", "ce qui / ce que"]] },
    { type: "trous", question: "La ragazza con ___ esco è spagnola.", indice: "qui", reponses: ["cui"] },
    { type: "ordre", question: "Le garçon qui chante est mon cousin.", mots: ["Il", "ragazzo", "che", "canta", "è", "mio", "cugino."], reponses: ["Il ragazzo che canta è mio cugino."] },
    { type: "trous", question: "Non capisco ___ che dici.", indice: "ce", reponses: ["quello / ciò"] },
    { type: "dictee", audio: "L'amica con cui viaggio è svedese.", traduction: "L'amie avec qui je voyage est suédoise.", reponses: ["L'amica con cui viaggio è svedese."] },
    { type: "traduction", sens: "fr-en", question: "Le livre dont je parle est rare.", reponses: ["Il libro di cui parlo è raro."] },
    { type: "ecoute", audio: "Il libro di cui parlo è raro.", traduction: "Le livre dont je parle est rare.", options: ["Il libro di cui parlo è raro.", "La casa in cui vivo è antica.", "Non capisco quello che dici."], reponse: "Il libro di cui parlo è raro." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« la maison où je vis »", options: ["la casa in cui vivo", "la casa che vivo", "la casa cui vivo in"], reponse: "la casa in cui vivo" },
    { type: "ordre", question: "C'est un auteur dont j'aime le style.", mots: ["È", "un", "autore", "il", "cui", "stile", "mi", "piace."], reponses: ["È un autore il cui stile mi piace."] },
    { type: "dictee", audio: "Non capisco quello che dici.", traduction: "Je ne comprends pas ce que tu dis.", reponses: ["Non capisco quello che dici."] },
  ],
});
