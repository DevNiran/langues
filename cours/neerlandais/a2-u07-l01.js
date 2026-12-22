Cours.lecon("neerlandais", {
  id: "a2-u07-l01",
  titre: "Er",
  objectifs: ["Comprendre les emplois de er", "Compter avec er", "Remplacer une chose après une préposition"],
  vocabulaire: [
    { id: "nl.er-zijn", en: "er zijn", fr: "il y a (pluriel)", exemple: { en: "Er zijn veel toeristen.", fr: "Il y a beaucoup de touristes." } },
    { id: "nl.er-twee", en: "er … twee", fr: "en … deux", exemple: { en: "Ik heb er twee.", fr: "J'en ai deux." } },
    { id: "nl.erover", en: "erover", fr: "en / à ce sujet", exemple: { en: "Wij praten erover.", fr: "Nous en parlons." } },
    { id: "nl.er", en: "er", fr: "y / là", exemple: { en: "Ik ben er nog nooit geweest.", fr: "Je n'y suis encore jamais allé." } },
    { id: "nl.eraan", en: "eraan", fr: "y (penser à)", exemple: { en: "Denk eraan, morgen om acht!", fr: "Penses-y, demain à huit heures !" } },
    { id: "nl.er-wordt", en: "er wordt", fr: "on (+ verbe)", exemple: { en: "Er wordt gebeld.", fr: "On sonne." } },
  ],
  grammaire: `## Cinq emplois
| Emploi | Exemple | Français |
|---|---|---|
| sujet indéfini | ***Er** staat een man buiten.* | **Il y a** un homme dehors |
| lieu | *Ik woon **er** al lang.* | **y** |
| quantité | *Ik heb **er** drie.* | **en** |
| préposition | *Ik hou **ervan**.* | **ça, en, y** |
| passif | ***Er** wordt gedanst.* | **on** |

## Er + préposition
*over het boek → **erover*** ; *met de pen → **ermee*** (met → **mee**) ; *tot → **toe***

Souvent coupé en deux : *Ik denk **er** nooit **aan**.*

Pour une **personne**, pas de er : *Ik denk aan **hem**.*

## Er ou daar ?
*daar* insiste : ***Daar** hou ik niet van!*`,
  exercices: [
    { type: "trous", question: "Hoeveel appels heb je? Ik heb ___ drie.", indice: "en", reponses: ["er"] },
    { type: "paires", paires: [["er zijn", "il y a (pluriel)"], ["er … twee", "en … deux"], ["erover", "en / à ce sujet"], ["er", "y / là"], ["eraan", "y (penser à)"]] },
    { type: "trous", question: "___ staat een man buiten.", indice: "il y a", reponses: ["Er"] },
    { type: "ordre", question: "Il y a beaucoup de touristes.", mots: ["Er", "zijn", "veel", "toeristen."], reponses: ["Er zijn veel toeristen."] },
    { type: "trous", question: "Ik denk er nooit ___.", indice: "à (penser à)", reponses: ["aan"] },
    { type: "dictee", audio: "Ik heb er twee.", traduction: "J'en ai deux.", reponses: ["Ik heb er twee."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'y pense. » (chose)", options: ["Ik denk eraan.", "Ik denk aan er.", "Ik denk aan hem."], reponse: "Ik denk eraan." },
    { type: "ecoute", audio: "Wij praten erover.", traduction: "Nous en parlons.", options: ["Wij praten erover.", "Ik ben er nog nooit geweest.", "Denk eraan, morgen om acht!"], reponse: "Wij praten erover." },
    { type: "traduction", sens: "fr-en", question: "Il y a beaucoup de touristes.", reponses: ["Er zijn veel toeristen."] },
    { type: "ordre", question: "On sonne.", mots: ["Er", "wordt", "gebeld."], reponses: ["Er wordt gebeld."] },
    { type: "dictee", audio: "Denk eraan, morgen om acht!", traduction: "Penses-y, demain à huit heures !", reponses: ["Denk eraan, morgen om acht!"] },
  ],
});
