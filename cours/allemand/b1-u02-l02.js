Cours.lecon("allemand", {
  id: "b1-u02-l02",
  titre: "Wegen, trotz, während",
  objectifs: ["Dire à cause de et malgré", "Situer pendant", "Placer ces groupes"],
  vocabulaire: [
    { id: "de.wegen", en: "wegen", fr: "à cause de", exemple: { en: "Wegen des Regens bleiben wir hier.", fr: "À cause de la pluie, nous restons ici." } },
    { id: "de.trotz", en: "trotz", fr: "malgré", exemple: { en: "Trotz der Kälte geht er spazieren.", fr: "Malgré le froid, il se promène." } },
    { id: "de.wahrend", en: "während", fr: "pendant", exemple: { en: "Während des Essens spricht niemand.", fr: "Pendant le repas, personne ne parle." } },
    { id: "de.statt", en: "statt", fr: "au lieu de", exemple: { en: "Ich nehme Tee statt Kaffee.", fr: "Je prends du thé au lieu du café." } },
    { id: "de.innerhalb", en: "innerhalb", fr: "en l'espace de, à l'intérieur de", exemple: { en: "Antworten Sie innerhalb einer Woche.", fr: "Répondez sous une semaine." } },
    { id: "de.meinetwegen", en: "meinetwegen", fr: "pour moi, si tu veux", exemple: { en: "Meinetwegen können wir gehen.", fr: "Si tu veux, on peut y aller." } },
  ],
  grammaire: `## Les prépositions du génitif
| Mot | Sens | Exemple |
|---|---|---|
| *wegen* | à cause de | *wegen **des** Wetter**s*** |
| *trotz* | malgré | *trotz **des** Regen**s*** |
| *während* | pendant | *während **der** Woche* |
| *(an)statt* | au lieu de | *statt **eines** Brief**es*** |
| *innerhalb / außerhalb* | dans / hors de | *außerhalb **der** Stadt* |

## En tête, le verbe suit
*Wegen des Regens **bleiben** wir hier.*

## À l'oral : le datif
*wegen **dem** Regen* s'entend partout ; l'écrit préfère *des Regens*.

## Avec une personne
*wegen **mir*** ou *mein**etwegen***, *dein**etwegen*** (à cause de toi).

## Während a deux emplois
- + génitif : *während **des Essens*** — pendant le repas
- + phrase, verbe à la fin : *während wir **essen*** — pendant que nous mangeons`,
  exercices: [
    { type: "trous", question: "___ der Kälte geht er spazieren.", indice: "malgré", reponses: ["Trotz"] },
    { type: "paires", paires: [["wegen", "à cause de"], ["trotz", "malgré"], ["während", "pendant"], ["statt", "au lieu de"], ["innerhalb", "en l'espace de, à l'intérieur de"]] },
    { type: "traduction", sens: "fr-en", question: "À cause de la pluie, je reste ici.", reponses: ["Wegen des Regens bleibe ich hier. / Ich bleibe wegen des Regens hier. / Wegen dem Regen bleibe ich hier."] },
    { type: "ordre", question: "À cause de la pluie, nous restons ici.", mots: ["Wegen", "des", "Regens", "bleiben", "wir", "hier."], reponses: ["Wegen des Regens bleiben wir hier."] },
    { type: "trous", question: "Während ___ Essens spricht niemand. (das)", indice: "du", reponses: ["des"] },
    { type: "dictee", audio: "Trotz der Kälte geht er spazieren.", traduction: "Malgré le froid, il se promène.", reponses: ["Trotz der Kälte geht er spazieren."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« hors de la ville »", options: ["außerhalb der Stadt", "außerhalb die Stadt", "trotz der Stadt"], reponse: "außerhalb der Stadt" },
    { type: "ecoute", audio: "Während des Essens spricht niemand.", traduction: "Pendant le repas, personne ne parle.", options: ["Während des Essens spricht niemand.", "Ich nehme Tee statt Kaffee.", "Antworten Sie innerhalb einer Woche."], reponse: "Während des Essens spricht niemand." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Meinetwegen! »", options: ["Si tu veux, ça me va.", "C'est mon chemin !", "Jamais de la vie !"], reponse: "Si tu veux, ça me va." },
    { type: "ordre", question: "Si tu veux, on peut y aller.", mots: ["Meinetwegen", "können", "wir", "gehen."], reponses: ["Meinetwegen können wir gehen."] },
    { type: "dictee", audio: "Antworten Sie innerhalb einer Woche.", traduction: "Répondez sous une semaine.", reponses: ["Antworten Sie innerhalb einer Woche."] },
  ],
});
