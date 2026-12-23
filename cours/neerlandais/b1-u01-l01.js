Cours.lecon("neerlandais", {
  id: "b1-u01-l01",
  titre: "De man die, het boek dat : les relatives",
  objectifs: ["Construire une relative", "Choisir die ou dat", "Employer une préposition"],
  vocabulaire: [
    { id: "nl.die", en: "die", fr: "qui / que (nom en de, pluriel)", exemple: { en: "De man die daar staat, is mijn baas.", fr: "L'homme qui est là-bas est mon patron." } },
    { id: "nl.dat-b1-u01-l01", en: "dat", fr: "qui / que (nom en het)", exemple: { en: "Het boek dat ik lees, is goed.", fr: "Le livre que je lis est bon." } },
    { id: "nl.met-wie", en: "met wie", fr: "avec qui", exemple: { en: "De vrouw met wie ik praat, is arts.", fr: "La femme avec qui je parle est médecin." } },
    { id: "nl.waarin", en: "waarin", fr: "où, dans lequel", exemple: { en: "Het huis waarin ik woon, is oud.", fr: "La maison où j'habite est vieille." } },
    { id: "nl.alles-wat", en: "alles wat", fr: "tout ce que", exemple: { en: "Dat is alles wat ik weet.", fr: "C'est tout ce que je sais." } },
    { id: "nl.degene-die", en: "degene die", fr: "celui qui", exemple: { en: "Degene die wint, krijgt een prijs.", fr: "Celui qui gagne reçoit un prix." } },
  ],
  grammaire: `## Die ou dat
| Nom repris | Pronom |
|---|---|
| **de**, pluriel | ***die*** |
| **het** singulier | ***dat*** |

Sujet ou complément, peu importe. Le verbe va à la **fin**.

## Avec une préposition
- personne : préposition + ***wie*** — *de man **met wie** ik werk*
- chose : ***waar*** + préposition — *het boek **waarover** ik praat*, ou coupé : *het boek **waar** ik **over** praat*

## Wat
Après *alles, iets, niets, veel* et le superlatif : *alles **wat** ik weet*, *het mooiste **wat** ik ooit zag*

## La virgule
Une virgule sépare les deux verbes : *De man die daar **staat, is** mijn baas.*`,
  exercices: [
    { type: "trous", question: "De man ___ daar staat", indice: "qui", reponses: ["die"] },
    { type: "paires", paires: [["die", "qui / que (nom en de, pluriel)"], ["dat", "qui / que (nom en het)"], ["met wie", "avec qui"], ["waarin", "où, dans lequel"], ["alles wat", "tout ce que"]] },
    { type: "trous", question: "Het boek ___ ik lees", indice: "que", reponses: ["dat"] },
    { type: "ordre", question: "L'homme qui est là-bas est mon patron.", mots: ["De", "man", "die", "daar", "staat,", "is", "mijn", "baas."], reponses: ["De man die daar staat, is mijn baas."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« tout ce que je sais »", options: ["alles wat ik weet", "alles wie ik weet", "alles die ik weet"], reponse: "alles wat ik weet" },
    { type: "dictee", audio: "Het boek dat ik lees, is goed.", traduction: "Le livre que je lis est bon.", reponses: ["Het boek dat ik lees, is goed."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« la femme avec qui je parle »", options: ["de vrouw met wie ik praat", "de vrouw met die ik praat", "de vrouw waarmee wie ik praat"], reponse: "de vrouw met wie ik praat" },
    { type: "ecoute", audio: "De vrouw met wie ik praat, is arts.", traduction: "La femme avec qui je parle est médecin.", options: ["De vrouw met wie ik praat, is arts.", "Het huis waarin ik woon, is oud.", "Dat is alles wat ik weet."], reponse: "De vrouw met wie ik praat, is arts." },
    { type: "traduction", sens: "fr-en", question: "Le livre que je lis est bon.", reponses: ["Het boek dat ik lees, is goed. / Het boek dat ik lees is goed."] },
    { type: "ordre", question: "Celui qui gagne reçoit un prix.", mots: ["Degene", "die", "wint,", "krijgt", "een", "prijs."], reponses: ["Degene die wint, krijgt een prijs."] },
    { type: "dictee", audio: "Dat is alles wat ik weet.", traduction: "C'est tout ce que je sais.", reponses: ["Dat is alles wat ik weet."] },
  ],
});
