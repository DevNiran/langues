Cours.lecon("italien", {
  id: "c1-u02-l01",
  titre: "Les registres",
  objectifs: ["Changer de registre", "Décoder l'administration", "Reconnaître l'argot"],
  vocabulaire: [
    { id: "it.egregio", en: "egregio", fr: "cher (très formel)", exemple: { en: "Egregio dottor Ferri,", fr: "Cher Monsieur Ferri," } },
    { id: "it.recarsi", en: "recarsi", fr: "se rendre", exemple: { en: "Si prega di recarsi allo sportello.", fr: "Prière de se rendre au guichet." } },
    { id: "it.effettuare", en: "effettuare", fr: "effectuer", exemple: { en: "Il pagamento va effettuato entro lunedì.", fr: "Le paiement doit être effectué avant lundi." } },
    { id: "it.beccare", en: "beccare", fr: "choper / croiser (familier)", exemple: { en: "Ci becchiamo stasera?", fr: "On se retrouve ce soir ?" } },
    { id: "it.fregarsene", en: "fregarsene", fr: "s'en ficher", exemple: { en: "Me ne frego di loro.", fr: "Je me fiche d'eux." } },
    { id: "it.casino", en: "casino", fr: "bordel / bazar", note: "Casinò, avec accent = casino.", exemple: { en: "Che casino in questa stanza!", fr: "Quel bazar dans cette pièce !" } },
  ],
  grammaire: `## Trois tons
| Familier | Neutre | Soutenu, administratif |
|---|---|---|
| *beccarsi* | *incontrarsi* | *riunirsi* |
| *i soldi, la grana* | *il denaro* | *l'importo* |
| *fregare* | *rubare* | *sottrarre* |
| *andare* | *andare* | *recarsi* |

## Le « burocratese »
- *il sottoscritto* — le soussigné
- *in allegato* — en pièce jointe
- *entro e non oltre il…* — au plus tard le…
- *Si prega di…* — Prière de…

## Les titres
*dottore / dottoressa* pour tout diplômé, *ingegnere, avvocato, professore* : on les emploie vraiment. Devant un nom, le *-e* tombe : *dott**or** Ferri*.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« recarsi »", options: ["se rendre", "se recasser", "se rappeler"], reponse: "se rendre" },
    { type: "paires", paires: [["egregio", "cher (très formel)"], ["recarsi", "se rendre"], ["effettuare", "effectuer"], ["beccare", "choper / croiser (familier)"], ["fregarsene", "s'en ficher"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Che casino! »", options: ["Quel bazar !", "Quel casino !", "Quelle petite maison !"], reponse: "Quel bazar !" },
    { type: "ordre", question: "Cher Monsieur Ferri,", mots: ["Egregio", "dottor", "Ferri,"], reponses: ["Egregio dottor Ferri,"] },
    { type: "trous", question: "Si ___ di non fumare.", indice: "prie", reponses: ["prega"] },
    { type: "dictee", audio: "Si prega di recarsi allo sportello.", traduction: "Prière de se rendre au guichet.", reponses: ["Si prega di recarsi allo sportello."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le plus soutenu :", options: ["recarsi", "andare", "fare un salto"], reponse: "recarsi" },
    { type: "ecoute", audio: "Il pagamento va effettuato entro lunedì.", traduction: "Le paiement doit être effectué avant lundi.", options: ["Il pagamento va effettuato entro lunedì.", "Ci becchiamo stasera?", "Me ne frego di loro."], reponse: "Il pagamento va effettuato entro lunedì." },
    { type: "traduction", sens: "fr-en", question: "Je m'en fiche.", reponses: ["Me ne frego. / Non me ne importa. / Non me ne importa niente. / Me ne infischio."] },
    { type: "ordre", question: "Quel bazar dans cette pièce !", mots: ["Che", "casino", "in", "questa", "stanza!"], reponses: ["Che casino in questa stanza!"] },
    { type: "dictee", audio: "Me ne frego di loro.", traduction: "Je me fiche d'eux.", reponses: ["Me ne frego di loro."] },
  ],
});
