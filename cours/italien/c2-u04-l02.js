Cours.lecon("italien", {
  id: "c2-u04-l02",
  titre: "Arroma, evvero : la consonne qui double",
  objectifs: ["Entendre le raddoppiamento", "Savoir quels mots le déclenchent", "Expliquer l'orthographe de certains mots"],
  vocabulaire: [
    { id: "it.a-roma", en: "a Roma", fr: "à Rome", note: "Au centre et au sud : « arroma ».", exemple: { en: "Domani andiamo a Roma.", fr: "Demain, nous allons à Rome." } },
    { id: "it.davvero", en: "davvero", fr: "vraiment", note: "Da + vero : la double est passée dans l'écriture.", exemple: { en: "Sei davvero gentile.", fr: "Tu es vraiment gentil." } },
    { id: "it.soprattutto", en: "soprattutto", fr: "surtout", note: "Sopra + tutto.", exemple: { en: "Mi piace soprattutto il mare.", fr: "J'aime surtout la mer." } },
    { id: "it.eccome", en: "eccome", fr: "et comment", exemple: { en: "Se mi piace? Eccome!", fr: "Si ça me plaît ? Et comment !" } },
    { id: "it.piu", en: "più", fr: "plus", note: "On entend « piuccaldo ».", exemple: { en: "Oggi fa più caldo.", fr: "Aujourd'hui, il fait plus chaud." } },
    { id: "it.la-consonante", en: "la consonante", fr: "la consonne", exemple: { en: "La consonante si raddoppia.", fr: "La consonne se double." } },
  ],
  grammaire: `## Le raddoppiamento sintattico
Après certains mots, la consonne suivante se **double** à l'oral (centre et sud) :
| Écrit | Entendu |
|---|---|
| *a Roma* | « arroma » |
| *è vero* | « evvero » |
| *che bello* | « chebbello » |
| *più tardi* | « piuttardi » |

## Les mots qui le déclenchent
- les mots d'une syllabe : *a, e, è, o, ma, che, chi, se, già, più, tre, va, fa, sta, ho*
- les mots à accent final : *città **b**ella* → « cittabbella »

*di, il, un, in, con, per* et les articles ne doublent **jamais** rien.

## Parfois, l'écriture l'a gardé
*da + vero → da**vv**ero*, *sopra + tutto → sopra**tt**utto*, *e + come → e**cc**ome*, *a + presso → a**pp**resso*

## Et au nord ?
On ne double pas : *a Roma* reste « a Roma ». Les deux sont acceptés.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« chebbello » =", options: ["che bello", "c'è bello", "qui bello"], reponse: "che bello" },
    { type: "paires", paires: [["a Roma", "à Rome"], ["davvero", "vraiment"], ["soprattutto", "surtout"], ["eccome", "et comment"], ["più", "plus"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Ce mot ne double rien :", options: ["di", "a", "è"], reponse: "di" },
    { type: "ordre", question: "Demain, nous allons à Rome.", mots: ["Domani", "andiamo", "a", "Roma."], reponses: ["Domani andiamo a Roma."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le raddoppiamento s'entend surtout", options: ["au centre et au sud", "au nord", "dans les chansons seulement"], reponse: "au centre et au sud" },
    { type: "dictee", audio: "Sei davvero gentile.", traduction: "Tu es vraiment gentil.", reponses: ["Sei davvero gentile."] },
    { type: "trous", question: "Se mi piace? ___!", indice: "et comment", reponses: ["Eccome"] },
    { type: "ecoute", audio: "Mi piace soprattutto il mare.", traduction: "J'aime surtout la mer.", options: ["Mi piace soprattutto il mare.", "Se mi piace? Eccome!", "Oggi fa più caldo."], reponse: "Mi piace soprattutto il mare." },
    { type: "traduction", sens: "fr-en", question: "Tu es vraiment gentil.", reponses: ["Sei davvero gentile. / Sei proprio gentile. / Sei veramente gentile."] },
    { type: "ordre", question: "La consonne se double.", mots: ["La", "consonante", "si", "raddoppia."], reponses: ["La consonante si raddoppia."] },
    { type: "dictee", audio: "Oggi fa più caldo.", traduction: "Aujourd'hui, il fait plus chaud.", reponses: ["Oggi fa più caldo."] },
  ],
});
