Cours.lecon("italien", {
  id: "a1-u02-l01",
  titre: "Sono, sei, è",
  objectifs: ["Dire qui l'on est", "Conjuguer essere au singulier", "Oublier le pronom sujet"],
  vocabulaire: [
    { id: "it.sono", en: "sono", fr: "je suis", exemple: { en: "Sono uno studente.", fr: "Je suis un étudiant." } },
    { id: "it.sei", en: "sei", fr: "tu es", exemple: { en: "Sei di qui?", fr: "Tu es d'ici ?" } },
    { id: "it.e", en: "è", fr: "il est / elle est", exemple: { en: "Marta è molto simpatica.", fr: "Marta est très sympathique." } },
    { id: "it.mi-chiamo", en: "mi chiamo", fr: "je m'appelle", exemple: { en: "Mi chiamo Paolo Rossi.", fr: "Je m'appelle Paolo Rossi." } },
    { id: "it.l-amico", en: "l'amico", fr: "l'ami", exemple: { en: "Luca è un mio amico.", fr: "Luca est un ami à moi." } },
    { id: "it.anche", en: "anche", fr: "aussi", exemple: { en: "Anche io sono francese.", fr: "Moi aussi, je suis français." } },
  ],
  grammaire: `## Essere au singulier
| Pronom | Verbe |
|---|---|
| (io) | *sono* |
| (tu) | *sei* |
| (lui, lei, Lei) | *è* |

Le pronom est **facultatif** : *Sono Anna.* On le garde pour insister : ***Io** sono Anna, **lei** è Marta.*

## È ou e ?
- ***è*** avec accent = est
- ***e*** sans accent = et

## Question et négation
- La voix suffit : *Sei italiano?*
- ***non*** devant le verbe : *Non sono italiano.*`,
  exercices: [
    { type: "trous", question: "Io ___ Marco.", indice: "suis", reponses: ["sono"] },
    { type: "paires", paires: [["sono", "je suis"], ["sei", "tu es"], ["è", "il est / elle est"], ["mi chiamo", "je m'appelle"], ["l'amico", "l'ami"]] },
    { type: "trous", question: "Tu ___ di Roma?", indice: "es", reponses: ["sei"] },
    { type: "ordre", question: "Je suis un étudiant.", mots: ["Sono", "uno", "studente."], reponses: ["Sono uno studente."] },
    { type: "traduction", sens: "fr-en", question: "Il n'est pas d'ici.", reponses: ["Non è di qui. / Lui non è di qui."] },
    { type: "dictee", audio: "Sei di qui?", traduction: "Tu es d'ici ?", reponses: ["Sei di qui?"] },
    { type: "traduction", sens: "fr-en", question: "Moi aussi, je suis étudiant.", reponses: ["Anche io sono uno studente. / Anche io sono studente. / Anch'io sono uno studente. / Anch'io sono studente."] },
    { type: "ecoute", audio: "Marta è molto simpatica.", traduction: "Marta est très sympathique.", options: ["Marta è molto simpatica.", "Mi chiamo Paolo Rossi.", "Luca è un mio amico."], reponse: "Marta è molto simpatica." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« et » s'écrit", options: ["e", "è", "ai"], reponse: "e" },
    { type: "ordre", question: "Moi aussi, je suis français.", mots: ["Anche", "io", "sono", "francese."], reponses: ["Anche io sono francese."] },
    { type: "dictee", audio: "Luca è un mio amico.", traduction: "Luca est un ami à moi.", reponses: ["Luca è un mio amico."] },
  ],
});
