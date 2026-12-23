Cours.lecon("allemand", {
  id: "c2-u02-l02",
  titre: "La presse",
  objectifs: ["Décoder les titres", "Repérer l'information non confirmée", "Distinguer les genres d'articles"],
  vocabulaire: [
    { id: "de.die-schlagzeile", en: "die Schlagzeile", fr: "le gros titre", exemple: { en: "Die Schlagzeile ist übertrieben.", fr: "Le gros titre est exagéré." } },
    { id: "de.soll-wollen", en: "soll … wollen", fr: "voudrait, dit-on", exemple: { en: "Der Minister soll zurücktreten wollen.", fr: "Le ministre voudrait démissionner, dit-on." } },
    { id: "de.mutma-lich", en: "mutmaßlich", fr: "présumé", exemple: { en: "Der mutmaßliche Täter wurde gefasst.", fr: "Le coupable présumé a été arrêté." } },
    { id: "de.zurucktreten", en: "zurücktreten", fr: "démissionner (politique)", exemple: { en: "Die Ministerin ist gestern zurückgetreten.", fr: "La ministre a démissionné hier." } },
    { id: "de.die-quelle", en: "die Quelle", fr: "la source", exemple: { en: "Der Journalist nennt seine Quelle nicht.", fr: "Le journaliste ne donne pas sa source." } },
    { id: "de.der-leitartikel", en: "der Leitartikel", fr: "l'éditorial", exemple: { en: "Der Leitartikel kritisiert die Regierung.", fr: "L'éditorial critique le gouvernement." } },
  ],
  grammaire: `## Les titres suppriment
| Titre | Phrase complète |
|---|---|
| *Täter gefasst* | *Der Täter **wurde** gefasst.* |
| *Kanzler in Paris* | *Der Kanzler **ist** in Paris.* |
| *Bahn will Preise erhöhen* | ***Die** Bahn will **die** Preise erhöhen.* |

## La prudence du journaliste
| Forme | Sens |
|---|---|
| *soll* | dit-on : *Er **soll** reich sein.* |
| *will* | prétend-il : *Er **will** nichts gesehen haben.* |
| *mutmaßlich* | présumé |
| Konjunktiv I | paroles rapportées : *er **habe** nichts gewusst* |
| *laut, nach Angaben von* | selon |

## Les genres
*die Nachricht* (information), *der Bericht* (compte rendu), *der Kommentar* (opinion), *der Leitartikel* (éditorial), *das Interview*

## Titres et quotidiens
Un quotidien national sérieux et *die Boulevardzeitung* (presse à sensation) n'écrivent pas le même allemand : phrases longues d'un côté, gros titres criards de l'autre.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Der Minister soll reich sein. »", options: ["On dit que le ministre est riche.", "Le ministre doit devenir riche.", "Le ministre veut être riche."], reponse: "On dit que le ministre est riche." },
    { type: "paires", paires: [["die Schlagzeile", "le gros titre"], ["soll … wollen", "voudrait, dit-on"], ["mutmaßlich", "présumé"], ["zurücktreten", "démissionner (politique)"], ["die Quelle", "la source"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Er will nichts gesehen haben. »", options: ["Il prétend n'avoir rien vu.", "Il ne veut rien voir.", "Il n'a rien voulu voir."], reponse: "Il prétend n'avoir rien vu." },
    { type: "ordre", question: "Le gros titre est exagéré.", mots: ["Die", "Schlagzeile", "ist", "übertrieben."], reponses: ["Die Schlagzeile ist übertrieben."] },
    { type: "trous", question: "Täter gefasst = Der Täter ___ gefasst.", indice: "a été", reponses: ["wurde"] },
    { type: "dictee", audio: "Der Minister soll zurücktreten wollen.", traduction: "Le ministre voudrait démissionner, dit-on.", reponses: ["Der Minister soll zurücktreten wollen."] },
    { type: "trous", question: "der ___ Täter", indice: "présumé", reponses: ["mutmaßliche"] },
    { type: "ecoute", audio: "Der mutmaßliche Täter wurde gefasst.", traduction: "Le coupable présumé a été arrêté.", options: ["Der mutmaßliche Täter wurde gefasst.", "Die Ministerin ist gestern zurückgetreten.", "Der Journalist nennt seine Quelle nicht."], reponse: "Der mutmaßliche Täter wurde gefasst." },
    { type: "traduction", sens: "fr-en", question: "La ministre a démissionné hier.", reponses: ["Die Ministerin ist gestern zurückgetreten. / Gestern ist die Ministerin zurückgetreten."] },
    { type: "ordre", question: "L'éditorial critique le gouvernement.", mots: ["Der", "Leitartikel", "kritisiert", "die", "Regierung."], reponses: ["Der Leitartikel kritisiert die Regierung."] },
    { type: "dictee", audio: "Der Journalist nennt seine Quelle nicht.", traduction: "Le journaliste ne donne pas sa source.", reponses: ["Der Journalist nennt seine Quelle nicht."] },
  ],
});
