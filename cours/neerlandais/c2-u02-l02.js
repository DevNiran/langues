Cours.lecon("neerlandais", {
  id: "c2-u02-l02",
  titre: "La presse",
  objectifs: ["Décoder les titres", "Repérer l'information non confirmée", "Distinguer les genres d'articles"],
  vocabulaire: [
    { id: "nl.de-kop", en: "de kop", fr: "le titre de presse / la tête (animal)", exemple: { en: "Ik las alleen de kop.", fr: "Je n'ai lu que le titre." } },
    { id: "nl.vermoedelijk", en: "vermoedelijk", fr: "présumé / vraisemblablement", exemple: { en: "De vermoedelijke dader is gepakt.", fr: "L'auteur présumé a été arrêté." } },
    { id: "nl.aanhouden", en: "aanhouden", fr: "arrêter (police)", exemple: { en: "De politie heeft een man aangehouden.", fr: "La police a arrêté un homme." } },
    { id: "nl.de-bron", en: "de bron", fr: "la source", exemple: { en: "De krant noemt haar bronnen niet.", fr: "Le journal ne cite pas ses sources." } },
    { id: "nl.aftreden", en: "aftreden", fr: "démissionner (politique)", exemple: { en: "De minister is gisteren afgetreden.", fr: "Le ministre a démissionné hier." } },
    { id: "nl.het-hoofdartikel", en: "het hoofdartikel", fr: "l'éditorial", exemple: { en: "Het hoofdartikel is erg kritisch.", fr: "L'éditorial est très critique." } },
  ],
  grammaire: `## Les titres suppriment
| Titre | Phrase complète |
|---|---|
| *Man aangehouden na inbraak* | ***Er is een** man aangehouden na **een** inbraak.* |
| *Minister onder druk* | ***De** minister **staat** onder druk.* |
| *Prijzen weer omhoog* | ***De** prijzen **gaan** weer omhoog.* |

## La prudence du journaliste
| Forme | Sens |
|---|---|
| ***zou*** | dit-on : *De minister **zou** aftreden.* |
| *vermoedelijk* | présumé |
| *naar verluidt* | selon la rumeur |
| *volgens bronnen rond…* | selon des sources proches de… |

## Les genres
*het nieuwsbericht* (information), *de reportage*, *het interview*, *de column* (billet d'humeur, genre roi aux Pays-Bas), *het hoofdartikel* (éditorial), *de ingezonden brief* (courrier des lecteurs)`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Man aangehouden »", options: ["un homme a été arrêté", "un homme s'est arrêté", "l'homme tient bon"], reponse: "un homme a été arrêté" },
    { type: "paires", paires: [["de kop", "le titre de presse / la tête (animal)"], ["vermoedelijk", "présumé / vraisemblablement"], ["aanhouden", "arrêter (police)"], ["de bron", "la source"], ["aftreden", "démissionner (politique)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« De minister zou aftreden. »", options: ["Le ministre démissionnerait, dit-on.", "Le ministre a démissionné.", "Le ministre refuse de partir."], reponse: "Le ministre démissionnerait, dit-on." },
    { type: "ordre", question: "Je n'ai lu que le titre.", mots: ["Ik", "las", "alleen", "de", "kop."], reponses: ["Ik las alleen de kop."] },
    { type: "trous", question: "de ___ dader", indice: "présumé", reponses: ["vermoedelijke"] },
    { type: "dictee", audio: "De vermoedelijke dader is gepakt.", traduction: "L'auteur présumé a été arrêté.", reponses: ["De vermoedelijke dader is gepakt."] },
    { type: "traduction", sens: "fr-en", question: "La police a arrêté un homme.", reponses: ["De politie heeft een man aangehouden."] },
    { type: "ecoute", audio: "De politie heeft een man aangehouden.", traduction: "La police a arrêté un homme.", options: ["De politie heeft een man aangehouden.", "De krant noemt haar bronnen niet.", "De minister is gisteren afgetreden."], reponse: "De politie heeft een man aangehouden." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« de column »", options: ["le billet d'humeur", "la colonne vertébrale", "la petite annonce"], reponse: "le billet d'humeur" },
    { type: "ordre", question: "L'éditorial est très critique.", mots: ["Het", "hoofdartikel", "is", "erg", "kritisch."], reponses: ["Het hoofdartikel is erg kritisch."] },
    { type: "dictee", audio: "De minister is gisteren afgetreden.", traduction: "Le ministre a démissionné hier.", reponses: ["De minister is gisteren afgetreden."] },
  ],
});
