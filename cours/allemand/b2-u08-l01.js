Cours.lecon("allemand", {
  id: "b2-u08-l01",
  titre: "Eine Entscheidung treffen",
  objectifs: ["Employer les couples nom + verbe", "Passer du verbe au nom", "Lire un texte administratif"],
  vocabulaire: [
    { id: "de.eine-entscheidung-treffen", en: "eine Entscheidung treffen", fr: "prendre une décision", exemple: { en: "Wir müssen eine Entscheidung treffen.", fr: "Nous devons prendre une décision." } },
    { id: "de.eine-frage-stellen", en: "eine Frage stellen", fr: "poser une question", exemple: { en: "Darf ich eine Frage stellen?", fr: "Puis-je poser une question ?" } },
    { id: "de.in-frage-kommen", en: "in Frage kommen", fr: "être envisageable", exemple: { en: "Das kommt nicht in Frage!", fr: "C'est hors de question !" } },
    { id: "de.rucksicht-nehmen-auf", en: "Rücksicht nehmen auf", fr: "tenir compte de, ménager", exemple: { en: "Nehmen Sie Rücksicht auf die Nachbarn!", fr: "Pensez aux voisins !" } },
    { id: "de.zur-verfugung-stehen", en: "zur Verfügung stehen", fr: "être à disposition", exemple: { en: "Das Zimmer steht Ihnen zur Verfügung.", fr: "La chambre est à votre disposition." } },
    { id: "de.bescheid-sagen", en: "Bescheid sagen", fr: "prévenir", exemple: { en: "Sag mir bitte Bescheid!", fr: "Préviens-moi, s'il te plaît !" } },
    { id: "de.sich-muhe-geben", en: "sich Mühe geben", fr: "se donner du mal", exemple: { en: "Er gibt sich viel Mühe.", fr: "Il se donne beaucoup de mal." } },
  ],
  grammaire: `## Le bon verbe avec le bon nom
| Français | Allemand |
|---|---|
| prendre une décision | *eine Entscheidung **treffen*** |
| prendre place | *Platz **nehmen*** |
| faire une erreur | *einen Fehler **machen*** |
| passer un examen | *eine Prüfung **ablegen*** |
| faire une demande | *einen Antrag **stellen*** |
| prendre congé (de qqn) | *Abschied **nehmen*** |
| faire des progrès | *Fortschritte **machen*** |
| tenir un discours | *eine Rede **halten*** |

## Le style nominal
| Phrase | Nom |
|---|---|
| *weil es regnet* | ***wegen** des Regens* |
| *obwohl er krank war* | ***trotz** seiner Krankheit* |
| *während wir essen* | ***während** des Essens* |
| *nachdem er angekommen war* | ***nach** seiner Ankunft* |
| *um das Problem zu lösen* | ***zur** Lösung des Problems* |

Tout infinitif peut devenir un nom, neutre : *das Lesen, beim Kochen* (en cuisinant).

## À l'oral, restez au verbe
*Wir haben entschieden* sonne plus naturel que *Wir haben eine Entscheidung getroffen*.`,
  exercices: [
    { type: "trous", question: "Wir müssen eine Entscheidung ___.", indice: "prendre", reponses: ["treffen"] },
    { type: "paires", paires: [["eine Entscheidung treffen", "prendre une décision"], ["eine Frage stellen", "poser une question"], ["in Frage kommen", "être envisageable"], ["Rücksicht nehmen auf", "tenir compte de, ménager"], ["zur Verfügung stehen", "être à disposition"]] },
    { type: "trous", question: "Darf ich eine Frage ___?", indice: "poser", reponses: ["stellen"] },
    { type: "ordre", question: "Nous devons prendre une décision.", mots: ["Wir", "müssen", "eine", "Entscheidung", "treffen."], reponses: ["Wir müssen eine Entscheidung treffen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« C'est hors de question ! »", options: ["Das kommt nicht in Frage!", "Das ist keine Frage!", "Das stellt keine Frage!"], reponse: "Das kommt nicht in Frage!" },
    { type: "dictee", audio: "Darf ich eine Frage stellen?", traduction: "Puis-je poser une question ?", reponses: ["Darf ich eine Frage stellen?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« obwohl er krank war » →", options: ["trotz seiner Krankheit", "wegen seiner Krankheit", "nach seiner Krankheit"], reponse: "trotz seiner Krankheit" },
    { type: "ecoute", audio: "Das kommt nicht in Frage!", traduction: "C'est hors de question !", options: ["Das kommt nicht in Frage!", "Nehmen Sie Rücksicht auf die Nachbarn!", "Das Zimmer steht Ihnen zur Verfügung."], reponse: "Das kommt nicht in Frage!" },
    { type: "traduction", sens: "fr-en", question: "Préviens-moi, s'il te plaît !", reponses: ["Sag mir bitte Bescheid! / Bitte sag mir Bescheid! / Sag mir Bescheid, bitte!"] },
    { type: "ordre", question: "Il se donne beaucoup de mal.", mots: ["Er", "gibt", "sich", "viel", "Mühe."], reponses: ["Er gibt sich viel Mühe."] },
    { type: "dictee", audio: "Sag mir bitte Bescheid!", traduction: "Préviens-moi, s'il te plaît !", reponses: ["Sag mir bitte Bescheid!"] },
  ],
});
