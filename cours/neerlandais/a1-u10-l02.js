Cours.lecon("neerlandais", {
  id: "a1-u10-l02",
  titre: "Met de fiets : les transports",
  objectifs: ["Dire comment on se déplace", "Prendre le train", "Respecter la piste cyclable"],
  vocabulaire: [
    { id: "nl.met-de-fiets", en: "met de fiets", fr: "à vélo", exemple: { en: "Ik ga met de fiets.", fr: "J'y vais à vélo." } },
    { id: "nl.fietsen", en: "fietsen", fr: "faire du vélo", exemple: { en: "Wij fietsen elke dag.", fr: "Nous faisons du vélo tous les jours." } },
    { id: "nl.de-trein", en: "de trein", fr: "le train", exemple: { en: "De trein heeft vertraging.", fr: "Le train a du retard." } },
    { id: "nl.de-halte", en: "de halte", fr: "l'arrêt", exemple: { en: "De halte is hier dichtbij.", fr: "L'arrêt est tout près d'ici." } },
    { id: "nl.overstappen", en: "overstappen", fr: "changer (de train)", exemple: { en: "U moet in Utrecht overstappen.", fr: "Vous devez changer à Utrecht." } },
    { id: "nl.te-voet", en: "te voet", fr: "à pied", note: "Aussi : lopend.", exemple: { en: "We gaan te voet.", fr: "Nous y allons à pied." } },
  ],
  grammaire: `## Met + article
*met **de** fiets, met **de** auto, met **de** trein, met **het** vliegtuig* (avion) — mais *te voet, lopend*

## À la gare
| Néerlandais | Français |
|---|---|
| *enkele reis* | aller simple |
| *retour* | aller-retour |
| *het spoor / perron* | la voie / le quai |
| *in- en uitchecken* | valider en entrant **et** en sortant |
| *vertrekken / aankomen* | partir / arriver |

## Demander
- *Hoe laat vertrekt de trein naar Gent?*
- *Van welk spoor?* — De quelle voie ?
- *Is deze plaats vrij?* — Cette place est libre ?

## La règle de survie
Ne marchez jamais sur le *fietspad* (piste cyclable, souvent rouge) !`,
  exercices: [
    { type: "trous", question: "Ik ga ___ de fiets.", indice: "à", reponses: ["met"] },
    { type: "paires", paires: [["met de fiets", "à vélo"], ["fietsen", "faire du vélo"], ["de trein", "le train"], ["de halte", "l'arrêt"], ["overstappen", "changer (de train)"]] },
    { type: "traduction", sens: "fr-en", question: "Le train a du retard.", reponses: ["De trein heeft vertraging."] },
    { type: "ordre", question: "J'y vais à vélo.", mots: ["Ik", "ga", "met", "de", "fiets."], reponses: ["Ik ga met de fiets."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« enkele reis »", options: ["aller simple", "plusieurs voyages", "voyage organisé"], reponse: "aller simple" },
    { type: "dictee", audio: "Wij fietsen elke dag.", traduction: "Nous faisons du vélo tous les jours.", reponses: ["Wij fietsen elke dag."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Van welk spoor? »", options: ["De quelle voie ?", "De quel sport ?", "Avec quel billet ?"], reponse: "De quelle voie ?" },
    { type: "ecoute", audio: "De trein heeft vertraging.", traduction: "Le train a du retard.", options: ["De trein heeft vertraging.", "De halte is hier dichtbij.", "U moet in Utrecht overstappen."], reponse: "De trein heeft vertraging." },
    { type: "trous", question: "U moet in Utrecht ___.", indice: "changer (de train)", reponses: ["overstappen"] },
    { type: "ordre", question: "Nous y allons à pied.", mots: ["We", "gaan", "te", "voet."], reponses: ["We gaan te voet."] },
    { type: "dictee", audio: "U moet in Utrecht overstappen.", traduction: "Vous devez changer à Utrecht.", reponses: ["U moet in Utrecht overstappen."] },
  ],
});
