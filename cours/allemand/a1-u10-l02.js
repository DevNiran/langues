Cours.lecon("allemand", {
  id: "a1-u10-l02",
  titre: "Wo ist…?",
  objectifs: ["Demander son chemin", "Comprendre les indications", "Situer un lieu"],
  vocabulaire: [
    { id: "de.wo-ist", en: "wo ist", fr: "où est", exemple: { en: "Entschuldigung, wo ist der Bahnhof?", fr: "Excusez-moi, où est la gare ?" } },
    { id: "de.links", en: "links", fr: "à gauche", exemple: { en: "Gehen Sie hier links.", fr: "Allez à gauche ici." } },
    { id: "de.rechts", en: "rechts", fr: "à droite", exemple: { en: "Die Bank ist rechts.", fr: "La banque est à droite." } },
    { id: "de.geradeaus", en: "geradeaus", fr: "tout droit", exemple: { en: "Immer geradeaus bis zur Kirche.", fr: "Toujours tout droit jusqu'à l'église." } },
    { id: "de.neben", en: "neben", fr: "à côté de", exemple: { en: "Die Apotheke ist neben dem Café.", fr: "La pharmacie est à côté du café." } },
    { id: "de.weit", en: "weit", fr: "loin", exemple: { en: "Ist es weit von hier?", fr: "C'est loin d'ici ?" } },
  ],
  grammaire: `## Demander
- *Entschuldigung, wie komme ich **zum** Bahnhof?* — Comment aller à la gare ?
- *Gibt es hier in der Nähe **eine** Apotheke?*

## Indiquer
| Allemand | Français |
|---|---|
| *Gehen Sie geradeaus.* | Allez tout droit. |
| *Biegen Sie links ab.* | Tournez à gauche. |
| *die erste Straße rechts* | la première rue à droite |
| *an der Ampel* | au feu |
| *über die Brücke* | par le pont |

## Situer (+ datif)
*neben* (à côté), *gegenüber* (en face), *vor* (devant), *hinter* (derrière), *zwischen* (entre), *an der Ecke* (au coin)

## Les transports
*die Haltestelle* (arrêt), *das Gleis* (voie), *die Fahrkarte* (billet), *hin und zurück* (aller-retour), *umsteigen* (changer)`,
  exercices: [
    { type: "trous", question: "Wie komme ich ___ Bahnhof?", indice: "à la (masculin en allemand)", reponses: ["zum"] },
    { type: "paires", paires: [["wo ist", "où est"], ["links", "à gauche"], ["rechts", "à droite"], ["geradeaus", "tout droit"], ["neben", "à côté de"]] },
    { type: "trous", question: "Immer ___ bis zur Kirche.", indice: "tout droit", reponses: ["geradeaus"] },
    { type: "ordre", question: "Excusez-moi, où est la gare ?", mots: ["Entschuldigung,", "wo", "ist", "der", "Bahnhof?"], reponses: ["Entschuldigung, wo ist der Bahnhof?"] },
    { type: "traduction", sens: "fr-en", question: "Où est la gare ?", reponses: ["Wo ist der Bahnhof?"] },
    { type: "dictee", audio: "Gehen Sie hier links.", traduction: "Allez à gauche ici.", reponses: ["Gehen Sie hier links."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« rechts »", options: ["à droite", "à gauche", "tout droit"], reponse: "à droite" },
    { type: "ecoute", audio: "Die Bank ist rechts.", traduction: "La banque est à droite.", options: ["Die Bank ist rechts.", "Immer geradeaus bis zur Kirche.", "Die Apotheke ist neben dem Café."], reponse: "Die Bank ist rechts." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« hin und zurück »", options: ["aller-retour", "aller simple", "ici et là"], reponse: "aller-retour" },
    { type: "ordre", question: "C'est loin d'ici ?", mots: ["Ist", "es", "weit", "von", "hier?"], reponses: ["Ist es weit von hier?"] },
    { type: "dictee", audio: "Die Apotheke ist neben dem Café.", traduction: "La pharmacie est à côté du café.", reponses: ["Die Apotheke ist neben dem Café."] },
  ],
});
