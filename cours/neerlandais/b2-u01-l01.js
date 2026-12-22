Cours.lecon("neerlandais", {
  id: "b2-u01-l01",
  titre: "Le passif",
  objectifs: ["Former le passif", "Distinguer action et résultat", "Employer er wordt"],
  vocabulaire: [
    { id: "nl.wordt-gebouwd", en: "wordt gebouwd", fr: "est construit (en cours)", exemple: { en: "Hier wordt een school gebouwd.", fr: "On construit une école ici." } },
    { id: "nl.werd-uitgevonden", en: "werd uitgevonden", fr: "fut inventé", exemple: { en: "De telefoon werd in 1876 uitgevonden.", fr: "Le téléphone fut inventé en 1876." } },
    { id: "nl.is-gemaakt", en: "is gemaakt", fr: "a été fait", exemple: { en: "Deze stoel is in België gemaakt.", fr: "Cette chaise a été fabriquée en Belgique." } },
    { id: "nl.door", en: "door", fr: "par", exemple: { en: "Het boek is door haar geschreven.", fr: "Le livre a été écrit par elle." } },
    { id: "nl.moet-worden", en: "moet worden", fr: "doit être", exemple: { en: "Dit moet vandaag worden gedaan.", fr: "Ça doit être fait aujourd'hui." } },
    { id: "nl.men", en: "men", fr: "on (soutenu)", exemple: { en: "Men zegt dat het waar is.", fr: "On dit que c'est vrai." } },
  ],
  grammaire: `## Worden ou zijn
| Temps | Auxiliaire | Exemple |
|---|---|---|
| présent | *wordt* | *Het huis **wordt** verkocht.* (on le vend) |
| imparfait | *werd* | *Het huis **werd** verkocht.* |
| parfait | *is* | *Het huis **is** verkocht.* (il est vendu) |

Au parfait, on **n'ajoute pas** « geworden ».

## Par = door
*geschreven **door** Multatuli*

## Le passif sans sujet
***Er wordt** gelachen.* — On rit. *Er werd hard gewerkt.*

## « On » à l'oral
*je* ou *ze* : *Hier kun **je** lekker eten.* — *Ze zeggen dat…*`,
  exercices: [
    { type: "trous", question: "Hier ___ een school gebouwd.", indice: "est (en cours)", reponses: ["wordt"] },
    { type: "paires", paires: [["wordt gebouwd", "est construit (en cours)"], ["werd uitgevonden", "fut inventé"], ["is gemaakt", "a été fait"], ["door", "par"], ["moet worden", "doit être"]] },
    { type: "trous", question: "Het boek is ___ haar geschreven.", indice: "par", reponses: ["door"] },
    { type: "ordre", question: "On construit une école ici.", mots: ["Hier", "wordt", "een", "school", "gebouwd."], reponses: ["Hier wordt een school gebouwd."] },
    { type: "trous", question: "___ wordt gelachen.", indice: "on", reponses: ["Er"] },
    { type: "dictee", audio: "De telefoon werd in 1876 uitgevonden.", traduction: "Le téléphone fut inventé en 1876.", reponses: ["De telefoon werd in 1876 uitgevonden."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« La maison est vendue. » (c'est fait)", options: ["Het huis is verkocht.", "Het huis wordt verkocht.", "Het huis is verkocht geworden."], reponse: "Het huis is verkocht." },
    { type: "ecoute", audio: "Deze stoel is in België gemaakt.", traduction: "Cette chaise a été fabriquée en Belgique.", options: ["Deze stoel is in België gemaakt.", "Het boek is door haar geschreven.", "Dit moet vandaag worden gedaan."], reponse: "Deze stoel is in België gemaakt." },
    { type: "traduction", sens: "fr-en", question: "Cette chaise a été fabriquée en Belgique.", reponses: ["Deze stoel is in België gemaakt. / Deze stoel is gemaakt in België."] },
    { type: "ordre", question: "On dit que c'est vrai.", mots: ["Men", "zegt", "dat", "het", "waar", "is."], reponses: ["Men zegt dat het waar is."] },
    { type: "dictee", audio: "Dit moet vandaag worden gedaan.", traduction: "Ça doit être fait aujourd'hui.", reponses: ["Dit moet vandaag worden gedaan."] },
  ],
});
