Cours.lecon("neerlandais", {
  id: "a1-u06-l01",
  titre: "Ik werk, jij werkt",
  objectifs: ["Conjuguer au présent", "Respecter l'orthographe", "Parler de ses activités"],
  vocabulaire: [
    { id: "nl.werken", en: "werken", fr: "travailler", exemple: { en: "Ik werk in een winkel.", fr: "Je travaille dans un magasin." } },
    { id: "nl.maken", en: "maken", fr: "faire / fabriquer", exemple: { en: "Zij maakt een taart.", fr: "Elle fait un gâteau." } },
    { id: "nl.lopen", en: "lopen", fr: "marcher", exemple: { en: "Wij lopen naar school.", fr: "Nous allons à l'école à pied." } },
    { id: "nl.eten", en: "eten", fr: "manger", exemple: { en: "Eet je vlees?", fr: "Tu manges de la viande ?" } },
    { id: "nl.drinken", en: "drinken", fr: "boire", exemple: { en: "Hij drinkt graag thee.", fr: "Il aime boire du thé." } },
    { id: "nl.kopen", en: "kopen", fr: "acheter", exemple: { en: "Ik koop brood en melk.", fr: "J'achète du pain et du lait." } },
  ],
  grammaire: `## Trois formes seulement
| | werken | maken |
|---|---|---|
| ik | *werk* | *maak* |
| jij, u, hij, zij | *werk**t*** | *maak**t*** |
| wij, jullie, zij | *werk**en*** | *mak**en*** |

## Trouver le radical (forme « ik »)
On retire **-en**, puis on ajuste :
- son long → deux voyelles : *maken → ik m**aa**k, lopen → ik l**oo**p*
- consonne double → une : *zeggen → ik ze**g***
- jamais **v** ni **z** à la fin : *leven → ik lee**f**, reizen → ik rei**s***

## Je après le verbe : pas de -t
*Jij werk**t**.* → ***Werk** je?*

## Quatre à part
*gaan : ik ga, hij gaat* ; *komen : ik kom, hij komt* ; *doen : ik doe, hij doet* ; *zien : ik zie, hij ziet*`,
  exercices: [
    { type: "trous", question: "Hij ___ (werken) hier.", indice: "travaille", reponses: ["werkt"] },
    { type: "paires", paires: [["werken", "travailler"], ["maken", "faire / fabriquer"], ["lopen", "marcher"], ["eten", "manger"], ["drinken", "boire"]] },
    { type: "trous", question: "Ik ___ (maken) een taart.", indice: "fais", reponses: ["maak"] },
    { type: "ordre", question: "Je travaille dans un magasin.", mots: ["Ik", "werk", "in", "een", "winkel."], reponses: ["Ik werk in een winkel."] },
    { type: "trous", question: "___ (drinken) je koffie?", indice: "bois", reponses: ["Drink"] },
    { type: "dictee", audio: "Zij maakt een taart.", traduction: "Elle fait un gâteau.", reponses: ["Zij maakt een taart."] },
    { type: "traduction", sens: "fr-en", question: "Nous mangeons du pain.", reponses: ["Wij eten brood. / We eten brood."] },
    { type: "ecoute", audio: "Wij lopen naar school.", traduction: "Nous allons à l'école à pied.", options: ["Wij lopen naar school.", "Eet je vlees?", "Hij drinkt graag thee."], reponse: "Wij lopen naar school." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« je vis » (leven)", options: ["ik leef", "ik leev", "ik leven"], reponse: "ik leef" },
    { type: "ordre", question: "J'achète du pain et du lait.", mots: ["Ik", "koop", "brood", "en", "melk."], reponses: ["Ik koop brood en melk."] },
    { type: "dictee", audio: "Hij drinkt graag thee.", traduction: "Il aime boire du thé.", reponses: ["Hij drinkt graag thee."] },
  ],
});
