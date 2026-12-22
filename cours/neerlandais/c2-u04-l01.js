Cours.lecon("neerlandais", {
  id: "c2-u04-l01",
  titre: "Les derniers détails",
  objectifs: ["Maîtriser d, t et dt", "Former les diminutifs", "Soigner les détails d'écriture"],
  vocabulaire: [
    { id: "nl.hij-wordt", en: "hij wordt", fr: "il devient", exemple: { en: "Hij wordt morgen dertig.", fr: "Il aura trente ans demain." } },
    { id: "nl.het-meisje", en: "het meisje", fr: "la fille", exemple: { en: "Het meisje lacht.", fr: "La fille rit." } },
    { id: "nl.het-biertje", en: "het biertje", fr: "la petite bière", exemple: { en: "We nemen nog een biertje.", fr: "On prend encore une petite bière." } },
    { id: "nl.het-kopje", en: "het kopje", fr: "la tasse", exemple: { en: "Een kopje thee, graag.", fr: "Une tasse de thé, s'il vous plaît." } },
    { id: "nl.het-filmpje", en: "het filmpje", fr: "la petite vidéo", exemple: { en: "Heb je het filmpje gezien?", fr: "Tu as vu la petite vidéo ?" } },
    { id: "nl.de-fout", en: "de fout", fr: "la faute", exemple: { en: "Er staat een fout in de tekst.", fr: "Il y a une faute dans le texte." } },
  ],
  grammaire: `## D, t ou dt ?
| Forme | Règle | Exemple |
|---|---|---|
| *ik* | radical | *ik wor**d*** |
| *jij, hij* | radical + t | *hij wor**dt*** |
| *… jij ?* | radical | *wor**d** jij?* |
| imparfait | -de / -te | *hij antwoor**dde*** |
| participe | -d / -t, jamais **dt** | *gewor**den**, gebeur**d*** |

L'astuce : remplacez par *lopen*. *Hij loop**t*** → *hij word**t*** ; *ik loop* → *ik wor**d***.

Même son, sens différent : *Het **gebeurt** vaak* (présent) / *Het is **gebeurd*** (participe).

## Le diminutif, passion nationale
| Fin du mot | Suffixe | Exemple |
|---|---|---|
| cas général | **-je** | *huisje* |
| voyelle longue, l, n, r | **-tje** | *biertje, stoeltje* |
| voyelle brève + l, m, n, r, ng | **-etje** | *balletje, mannetje* |
| m | **-pje** | *filmpje, boompje* |
| -ing | **-kje** | *koninkje* |

Toujours **het**. Il dit la tendresse, le plaisir, la modestie : *een momentje, een terrasje pakken*.`,
  exercices: [
    { type: "trous", question: "Hij wor___ dertig.", indice: "terminaison", reponses: ["dt"] },
    { type: "paires", paires: [["hij wordt", "il devient"], ["het meisje", "la fille"], ["het biertje", "la petite bière"], ["het kopje", "la tasse"], ["het filmpje", "la petite vidéo"]] },
    { type: "trous", question: "Ik wor___ moe.", indice: "terminaison", reponses: ["d"] },
    { type: "ordre", question: "Il aura trente ans demain.", mots: ["Hij", "wordt", "morgen", "dertig."], reponses: ["Hij wordt morgen dertig."] },
    { type: "trous", question: "Het is gebeur___.", indice: "terminaison", reponses: ["d"] },
    { type: "dictee", audio: "Het meisje lacht.", traduction: "La fille rit.", reponses: ["Het meisje lacht."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "diminutif de « boom »", options: ["boompje", "boomtje", "boometje"], reponse: "boompje" },
    { type: "ecoute", audio: "We nemen nog een biertje.", traduction: "On prend encore une petite bière.", options: ["We nemen nog een biertje.", "Een kopje thee, graag.", "Heb je het filmpje gezien?"], reponse: "We nemen nog een biertje." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "diminutif de « stoel »", options: ["stoeltje", "stoelje", "stoeletje"], reponse: "stoeltje" },
    { type: "ordre", question: "Il y a une faute dans le texte.", mots: ["Er", "staat", "een", "fout", "in", "de", "tekst."], reponses: ["Er staat een fout in de tekst."] },
    { type: "traduction", sens: "fr-en", question: "Une tasse de thé, s'il vous plaît.", reponses: ["Een kopje thee, graag. / Een kopje thee, alstublieft. / Een kopje thee, alsjeblieft."] },
    { type: "dictee", audio: "Heb je het filmpje gezien?", traduction: "Tu as vu la petite vidéo ?", reponses: ["Heb je het filmpje gezien?"] },
  ],
});
