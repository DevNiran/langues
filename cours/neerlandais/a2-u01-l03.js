Cours.lecon("neerlandais", {
  id: "a2-u01-l03",
  titre: "Les participes irréguliers",
  objectifs: ["Mémoriser les participes forts", "Les regrouper", "Les réutiliser"],
  vocabulaire: [
    { id: "nl.gegeten", en: "gegeten", fr: "mangé", exemple: { en: "We hebben vis gegeten.", fr: "Nous avons mangé du poisson." } },
    { id: "nl.gedronken", en: "gedronken", fr: "bu", exemple: { en: "Wie heeft mijn koffie gedronken?", fr: "Qui a bu mon café ?" } },
    { id: "nl.geschreven", en: "geschreven", fr: "écrit", exemple: { en: "Zij heeft mij geschreven.", fr: "Elle m'a écrit." } },
    { id: "nl.gezien", en: "gezien", fr: "vu", exemple: { en: "Ik heb hem gisteren gezien.", fr: "Je l'ai vu hier." } },
    { id: "nl.gekocht", en: "gekocht", fr: "acheté", exemple: { en: "Ik heb een jas gekocht.", fr: "J'ai acheté un manteau." } },
    { id: "nl.vergeten", en: "vergeten", fr: "oublié", exemple: { en: "Ik ben je naam vergeten.", fr: "J'ai oublié ton nom." } },
  ],
  grammaire: `## ge- + radical + -en
| Voyelle | Exemples |
|---|---|
| ij → e | *schrijven → geschreven, blijven → gebleven* |
| i → o | *drinken → gedronken, vinden → gevonden, beginnen → begonnen* |
| e → o | *spreken → gesproken, nemen → genomen, helpen → geholpen* |
| ie → o | *kiezen → gekozen, vliegen → gevlogen* |
| aucun | *lezen → gelezen, geven → gegeven, lopen → gelopen* |

## À part
*doen → gedaan, gaan → gegaan, staan → gestaan, zien → gezien, zijn → geweest, hebben → gehad, brengen → gebracht, denken → gedacht, kopen → gekocht, zoeken → gezocht*

## Oublier : deux auxiliaires
*Ik **ben** je naam vergeten.* (sorti de la tête) — *Ik **heb** mijn paraplu vergeten.* (laissé quelque part)`,
  exercices: [
    { type: "trous", question: "Heb je water ___ (drinken)?", indice: "bu", reponses: ["gedronken"] },
    { type: "paires", paires: [["gegeten", "mangé"], ["gedronken", "bu"], ["geschreven", "écrit"], ["gezien", "vu"], ["gekocht", "acheté"]] },
    { type: "trous", question: "Zij heeft een brief ___ (schrijven).", indice: "écrit", reponses: ["geschreven"] },
    { type: "ordre", question: "Nous avons mangé du poisson.", mots: ["We", "hebben", "vis", "gegeten."], reponses: ["We hebben vis gegeten."] },
    { type: "trous", question: "Wat heb je ___ (doen)?", indice: "fait", reponses: ["gedaan"] },
    { type: "dictee", audio: "Wie heeft mijn koffie gedronken?", traduction: "Qui a bu mon café ?", reponses: ["Wie heeft mijn koffie gedronken?"] },
    { type: "traduction", sens: "fr-en", question: "Je l'ai vu hier.", reponses: ["Ik heb hem gisteren gezien."] },
    { type: "ecoute", audio: "Zij heeft mij geschreven.", traduction: "Elle m'a écrit.", options: ["Zij heeft mij geschreven.", "Ik heb hem gisteren gezien.", "Ik heb een jas gekocht."], reponse: "Zij heeft mij geschreven." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "participe de « nemen »", options: ["genomen", "genemen", "genoomd"], reponse: "genomen" },
    { type: "ordre", question: "J'ai oublié ton nom.", mots: ["Ik", "ben", "je", "naam", "vergeten."], reponses: ["Ik ben je naam vergeten."] },
    { type: "dictee", audio: "Ik heb een jas gekocht.", traduction: "J'ai acheté un manteau.", reponses: ["Ik heb een jas gekocht."] },
  ],
});
