Cours.lecon("italien", {
  id: "a1-u05-l01",
  titre: "Les verbes en -are",
  objectifs: ["Conjuguer les verbes en -are", "Parler de ses activités", "Accentuer correctement"],
  vocabulaire: [
    { id: "it.parlare", en: "parlare", fr: "parler", exemple: { en: "Parlo un po' di italiano.", fr: "Je parle un peu italien." } },
    { id: "it.lavorare", en: "lavorare", fr: "travailler", exemple: { en: "Mio padre lavora in banca.", fr: "Mon père travaille dans une banque." } },
    { id: "it.mangiare", en: "mangiare", fr: "manger", exemple: { en: "Mangiamo sempre tardi.", fr: "Nous mangeons toujours tard." } },
    { id: "it.studiare", en: "studiare", fr: "étudier", exemple: { en: "Studi medicina?", fr: "Tu étudies la médecine ?" } },
    { id: "it.ascoltare", en: "ascoltare", fr: "écouter", exemple: { en: "Ascoltano la musica.", fr: "Ils écoutent de la musique." } },
    { id: "it.cercare", en: "cercare", fr: "chercher", exemple: { en: "Cerco le mie chiavi.", fr: "Je cherche mes clés." } },
  ],
  grammaire: `## Parlare
| | |
|---|---|
| io | *parl**o*** |
| tu | *parl**i*** |
| lui, lei | *parl**a*** |
| noi | *parl**iamo*** |
| voi | *parl**ate*** |
| loro | *parl**ano*** |

## L'accent
À la 3ᵉ personne du pluriel, il reste **tôt** : *PARlano*, *asCOLtano*, *Abitano*.

## Garder le son
- *cercare → tu cerc**hi**, noi cerc**hi**amo* ; *pagare → tu pag**hi*** : le **h** garde le son dur
- *mangiare → tu mang**i*** : un seul i`,
  exercices: [
    { type: "trous", question: "Noi ___ (parlare) italiano.", indice: "parlons", reponses: ["parliamo"] },
    { type: "paires", paires: [["parlare", "parler"], ["lavorare", "travailler"], ["mangiare", "manger"], ["studiare", "étudier"], ["ascoltare", "écouter"]] },
    { type: "trous", question: "Loro ___ (lavorare) molto.", indice: "travaillent", reponses: ["lavorano"] },
    { type: "ordre", question: "Je parle un peu italien.", mots: ["Parlo", "un", "po'", "di", "italiano."], reponses: ["Parlo un po' di italiano."] },
    { type: "trous", question: "Tu ___ (cercare) le chiavi?", indice: "cherches", reponses: ["cerchi"] },
    { type: "dictee", audio: "Mio padre lavora in banca.", traduction: "Mon père travaille dans une banque.", reponses: ["Mio padre lavora in banca."] },
    { type: "traduction", sens: "fr-en", question: "Je parle un peu italien.", reponses: ["Parlo un po' di italiano. / Parlo un po' d'italiano. / Parlo un po' italiano."] },
    { type: "ecoute", audio: "Mangiamo sempre tardi.", traduction: "Nous mangeons toujours tard.", options: ["Mangiamo sempre tardi.", "Ascoltano la musica.", "Cerco le mie chiavi."], reponse: "Mangiamo sempre tardi." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« vous mangez » (voi)", options: ["mangiate", "mangiamo", "mangiano"], reponse: "mangiate" },
    { type: "ordre", question: "Je cherche mes clés.", mots: ["Cerco", "le", "mie", "chiavi."], reponses: ["Cerco le mie chiavi."] },
    { type: "dictee", audio: "Ascoltano la musica.", traduction: "Ils écoutent de la musique.", reponses: ["Ascoltano la musica."] },
  ],
});
