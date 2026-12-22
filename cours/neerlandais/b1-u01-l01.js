Cours.lecon("neerlandais", {
  id: "b1-u01-l01",
  titre: "Les relatives et subordonnées",
  objectifs: ["Construire une relative", "Choisir die ou dat", "Relier dans le temps et l'opposition"],
  vocabulaire: [
    { id: "nl.die", en: "die", fr: "qui / que (nom en de, pluriel)", exemple: { en: "De man die daar staat, is mijn baas.", fr: "L'homme qui est là-bas est mon patron." } },
    { id: "nl.dat-b1-u01-l01", en: "dat", fr: "qui / que (nom en het)", exemple: { en: "Het boek dat ik lees, is goed.", fr: "Le livre que je lis est bon." } },
    { id: "nl.met-wie", en: "met wie", fr: "avec qui", exemple: { en: "De vrouw met wie ik praat, is arts.", fr: "La femme avec qui je parle est médecin." } },
    { id: "nl.hoewel", en: "hoewel", fr: "bien que", exemple: { en: "Hoewel het regent, ga ik uit.", fr: "Bien qu'il pleuve, je sors." } },
    { id: "nl.toen", en: "toen", fr: "quand (passé) / alors", exemple: { en: "Toen ik jong was, woonde ik hier.", fr: "Quand j'étais jeune, j'habitais ici." } },
    { id: "nl.nadat", en: "nadat", fr: "après que", exemple: { en: "Nadat hij gegeten had, sliep hij.", fr: "Après avoir mangé, il dormit." } },
  ],
  grammaire: `## Die ou dat
| Nom repris | Pronom |
|---|---|
| **de**, pluriel | ***die*** |
| **het** | ***dat*** |

Sujet ou complément, peu importe. Verbe à la **fin**.

## Avec une préposition
- personne : préposition + ***wie*** — *de man **met wie** ik werk*
- chose : ***waar*** + préposition — *het boek **waarover** ik praat* / *het boek **waar** ik **over** praat*

## Wat
Après *alles, iets, niets, dat* : *alles **wat** ik weet*

## Toen, als, wanneer
| Mot | Emploi |
|---|---|
| **toen** | un moment du **passé** |
| **als** | présent, futur, répétition |
| **wanneer** | question |

Autres : *terwijl* (pendant que), *zodra* (dès que), *totdat* (jusqu'à ce que), *zodat* (si bien que)`,
  exercices: [
    { type: "trous", question: "De man ___ daar staat", indice: "qui", reponses: ["die"] },
    { type: "paires", paires: [["die", "qui / que (nom en de, pluriel)"], ["dat", "qui / que (nom en het)"], ["met wie", "avec qui"], ["hoewel", "bien que"], ["toen", "quand (passé) / alors"]] },
    { type: "trous", question: "Het boek ___ ik lees", indice: "que", reponses: ["dat"] },
    { type: "ordre", question: "L'homme qui est là-bas est mon patron.", mots: ["De", "man", "die", "daar", "staat,", "is", "mijn", "baas."], reponses: ["De man die daar staat, is mijn baas."] },
    { type: "trous", question: "___ ik jong was, woonde ik hier.", indice: "quand", reponses: ["Toen"] },
    { type: "dictee", audio: "Het boek dat ik lees, is goed.", traduction: "Le livre que je lis est bon.", reponses: ["Het boek dat ik lees, is goed."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« tout ce que je sais »", options: ["alles wat ik weet", "alles wie ik weet", "alles die ik weet"], reponse: "alles wat ik weet" },
    { type: "ecoute", audio: "De vrouw met wie ik praat, is arts.", traduction: "La femme avec qui je parle est médecin.", options: ["De vrouw met wie ik praat, is arts.", "Hoewel het regent, ga ik uit.", "Toen ik jong was, woonde ik hier."], reponse: "De vrouw met wie ik praat, is arts." },
    { type: "traduction", sens: "fr-en", question: "Bien qu'il pleuve, je sors.", reponses: ["Hoewel het regent, ga ik uit. / Hoewel het regent, ga ik naar buiten."] },
    { type: "ordre", question: "Après avoir mangé, il dormit.", mots: ["Nadat", "hij", "gegeten", "had,", "sliep", "hij."], reponses: ["Nadat hij gegeten had, sliep hij."] },
    { type: "dictee", audio: "Toen ik jong was, woonde ik hier.", traduction: "Quand j'étais jeune, j'habitais ici.", reponses: ["Toen ik jong was, woonde ik hier."] },
  ],
});
