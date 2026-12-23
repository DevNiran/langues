Cours.lecon("espagnol", {
  id: "c1-u06-l01",
  titre: "Ahorita, solterón, cabezazo",
  objectifs: ["Nuancer avec un suffixe", "Reconnaître les faux diminutifs", "Sentir la tendresse ou le mépris"],
  vocabulaire: [
    { id: "es.un-momentito", en: "un momentito", fr: "un petit instant", exemple: { en: "Espere un momentito, por favor.", fr: "Attendez un petit instant, s'il vous plaît." } },
    { id: "es.ahorita-c1-u06-l01", en: "ahorita", fr: "tout de suite, bientôt (Mexique)", note: "Peut vouloir dire tout de suite… ou bien plus tard.", exemple: { en: "Ahorita vengo.", fr: "Je reviens dans un instant." } },
    { id: "es.un-portazo", en: "un portazo", fr: "une porte claquée", exemple: { en: "Se fue dando un portazo.", fr: "Il est parti en claquant la porte." } },
    { id: "es.un-cochazo", en: "un cochazo", fr: "une superbe voiture", exemple: { en: "¡Vaya cochazo tienes!", fr: "Quelle voiture magnifique tu as !" } },
    { id: "es.una-palabrota", en: "una palabrota", fr: "un gros mot", exemple: { en: "No digas palabrotas.", fr: "Ne dis pas de gros mots." } },
    { id: "es.cabezon", en: "cabezón", fr: "têtu", exemple: { en: "Mi hermano es muy cabezón.", fr: "Mon frère est très têtu." } },
  ],
  grammaire: `## Cinq couleurs
| Suffixe | Idée | Exemple |
|---|---|---|
| *-ito, -cito* | petit, tendre, poli | *cafecito, abuelita* |
| *-illo* | petit, banal | *chiquillo, problemilla* |
| *-ón* | gros, excessif | *mandón* (autoritaire), *llorón* |
| *-azo* | énorme, ou **coup** | *golazo ; codazo* (coup de coude) |
| *-ucho, -ote* | laid, grossier | *casucha, grandote* |

## -azo : le coup
*porta**zo***, *puñeta**zo*** coup de poing, *cabeza**zo*** coup de tête, *vista**zo*** coup d'œil : *echar un vistazo*.

## Les adjectifs et adverbes
*cerquita* tout près, *despacito* tout doucement, *solito* tout seul, *igualito* tout pareil, *prontito* bientôt

## Les faux diminutifs
| Mot | Sens réel |
|---|---|
| *el bolsillo* | la poche |
| *la ventanilla* | le guichet, la vitre |
| *el pasillo* | le couloir |
| *la bombilla* | l'ampoule |
| *el ratón* | la souris |
| *el tapón* | le bouchon |

## Selon les pays
L'Amérique latine en met partout, par **politesse** : *¿Un cafecito?* En Colombie, au Costa Rica et à Cuba : *-ico* : *un momentico*.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Se fue dando un portazo. »", options: ["Il est parti en claquant la porte.", "Il est parti par la grande porte.", "Il a réparé la porte."], reponse: "Il est parti en claquant la porte." },
    { type: "paires", paires: [["un momentito", "un petit instant"], ["ahorita", "tout de suite, bientôt (Mexique)"], ["un portazo", "une porte claquée"], ["un cochazo", "une superbe voiture"], ["una palabrota", "un gros mot"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« echar un vistazo »", options: ["jeter un coup d'œil", "faire un grand voyage", "mettre un coup de tête"], reponse: "jeter un coup d'œil" },
    { type: "ordre", question: "Attendez un petit instant, s'il vous plaît.", mots: ["Espere", "un", "momentito,", "por", "favor."], reponses: ["Espere un momentito, por favor."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« bolsillo »", options: ["poche", "petit sac", "bourse"], reponse: "poche" },
    { type: "dictee", audio: "Se fue dando un portazo.", traduction: "Il est parti en claquant la porte.", reponses: ["Se fue dando un portazo."] },
    { type: "trous", question: "Mi hermano no escucha a nadie, es muy cabez___.", indice: "têtu", reponses: ["ón"] },
    { type: "ecoute", audio: "¡Vaya cochazo tienes!", traduction: "Quelle voiture magnifique tu as !", options: ["¡Vaya cochazo tienes!", "No digas palabrotas.", "Mi hermano es muy cabezón."], reponse: "¡Vaya cochazo tienes!" },
    { type: "traduction", sens: "fr-en", question: "Attendez un petit instant, s'il vous plaît.", reponses: ["Espere un momentito, por favor. / Un momentito, por favor. / Espere un momento, por favor."] },
    { type: "ordre", question: "Mon frère est très têtu.", mots: ["Mi", "hermano", "es", "muy", "cabezón."], reponses: ["Mi hermano es muy cabezón."] },
    { type: "dictee", audio: "No digas palabrotas.", traduction: "Ne dis pas de gros mots.", reponses: ["No digas palabrotas."] },
  ],
});
