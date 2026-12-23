Cours.lecon("neerlandais", {
  id: "a2-u05-l02",
  titre: "Het grootst : le superlatif",
  objectifs: ["Former le superlatif", "L'employer devant un nom", "Retenir les irréguliers"],
  vocabulaire: [
    { id: "nl.het-best", en: "het best", fr: "le mieux", exemple: { en: "Deze taart smaakt het best.", fr: "C'est ce gâteau qui est le meilleur." } },
    { id: "nl.de-grootste", en: "de grootste", fr: "le plus grand", exemple: { en: "Amsterdam is de grootste stad.", fr: "Amsterdam est la plus grande ville." } },
    { id: "nl.de-beste", en: "de beste", fr: "le meilleur", exemple: { en: "Jij bent mijn beste vriend.", fr: "Tu es mon meilleur ami." } },
    { id: "nl.het-meest", en: "het meest", fr: "le plus", exemple: { en: "Wie werkt het meest?", fr: "Qui travaille le plus ?" } },
    { id: "nl.de-meeste", en: "de meeste", fr: "la plupart des", exemple: { en: "De meeste mensen fietsen hier.", fr: "La plupart des gens font du vélo ici." } },
    { id: "nl.het-liefst", en: "het liefst", fr: "le plus volontiers", exemple: { en: "Wat doe je het liefst?", fr: "Que préfères-tu faire ?" } },
  ],
  grammaire: `## Adjectif + -st
| Emploi | Forme | Exemple |
|---|---|---|
| avec un verbe | ***het** …**st*** | *Hij loopt **het snelst**.* |
| devant un nom en de | ***de** …**ste*** | *de **grootste** stad* |
| devant un nom en het | ***het** …**ste*** | *het **beste** idee* |

Devant un nom, toujours un **-e** : *snelst**e***.

## Irréguliers
| | | |
|---|---|---|
| *goed* | *beter* | ***best*** |
| *veel* | *meer* | ***meest*** |
| *weinig* | *minder* | ***minst*** |
| *graag* | *liever* | ***liefst*** |

## Adjectifs longs ou en -s, -st : meest
*het **meest** praktische idee, de **meest** logische oplossing*

## Un des plus…
*een van de **mooiste** dagen* — un des plus beaux jours`,
  exercices: [
    { type: "traduction", sens: "fr-en", question: "C'est la meilleure idée.", reponses: ["Dat is het beste idee. / Dit is het beste idee. / Het is het beste idee."] },
    { type: "paires", paires: [["het best", "le mieux"], ["de grootste", "le plus grand"], ["de beste", "le meilleur"], ["het meest", "le plus"], ["de meeste", "la plupart des"]] },
    { type: "trous", question: "de groot___ stad", indice: "terminaison", reponses: ["ste"] },
    { type: "ordre", question: "C'est ce gâteau qui est le meilleur.", mots: ["Deze", "taart", "smaakt", "het", "best."], reponses: ["Deze taart smaakt het best."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "superlatif de « weinig »", options: ["minst", "weinigst", "minder"], reponse: "minst" },
    { type: "dictee", audio: "Amsterdam is de grootste stad.", traduction: "Amsterdam est la plus grande ville.", reponses: ["Amsterdam is de grootste stad."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« la plupart des gens »", options: ["de meeste mensen", "het meest mensen", "de meer mensen"], reponse: "de meeste mensen" },
    { type: "ecoute", audio: "Jij bent mijn beste vriend.", traduction: "Tu es mon meilleur ami.", options: ["Jij bent mijn beste vriend.", "Wie werkt het meest?", "De meeste mensen fietsen hier."], reponse: "Jij bent mijn beste vriend." },
    { type: "trous", question: "Hij loopt ___ snelst.", indice: "le", reponses: ["het"] },
    { type: "ordre", question: "Que préfères-tu faire ?", mots: ["Wat", "doe", "je", "het", "liefst?"], reponses: ["Wat doe je het liefst?"] },
    { type: "dictee", audio: "De meeste mensen fietsen hier.", traduction: "La plupart des gens font du vélo ici.", reponses: ["De meeste mensen fietsen hier."] },
  ],
});
