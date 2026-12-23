Cours.lecon("italien", {
  id: "b1-u10-l01",
  titre: "Texte : perdu à Naples",
  objectifs: ["Suivre un récit complet", "Repérer imparfait et passé composé", "Raconter à son tour"],
  vocabulaire: [
    { id: "it.perdersi", en: "perdersi", fr: "se perdre", exemple: { en: "Mi sono perso in centro.", fr: "Je me suis perdu au centre-ville." } },
    { id: "it.scarico", en: "scarico", fr: "déchargé", exemple: { en: "Il mio telefono era scarico.", fr: "Mon téléphone était déchargé." } },
    { id: "it.all-improvviso", en: "all'improvviso", fr: "soudain", exemple: { en: "All'improvviso ha iniziato a piovere.", fr: "Soudain, il s'est mis à pleuvoir." } },
    { id: "it.sorridere", en: "sorridere", fr: "sourire", exemple: { en: "La signora mi ha sorriso.", fr: "La dame m'a souri." } },
    { id: "it.accompagnare", en: "accompagnare", fr: "accompagner", exemple: { en: "Mi ha accompagnato fino alla stazione.", fr: "Elle m'a accompagné jusqu'à la gare." } },
    { id: "it.dimenticare", en: "dimenticare", fr: "oublier", exemple: { en: "Non lo dimenticherò mai.", fr: "Je ne l'oublierai jamais." } },
  ],
  grammaire: `## Le texte
Touchez chaque phrase pour l'écouter. Essayez de comprendre avant de lire la traduction.

*Il mio primo giorno a Napoli mi sono perso.* *Faceva un caldo terribile e il mio telefono era scarico.*

*Ho camminato per quasi due ore, ma non riuscivo a trovare l'albergo.* *Ero così stanco che non ce la facevo più.*

*A un certo punto ho visto un'anziana signora che vendeva limoni davanti a casa sua.* *Le ho chiesto dove fosse la stazione.*

*Lei ha sorriso e mi ha detto: «Prima siediti un attimo!»* *Poi mi ha portato un bicchiere d'acqua fresca e una fetta di torta.*

*Quando ho provato a pagare, si è quasi offesa.* *Alla fine mi ha accompagnato fino alla stazione.*

*Sono passati tanti anni, ma quel giorno non lo dimenticherò mai.*

## La traduction
Mon premier jour à Naples, je me suis perdu. Il faisait une chaleur terrible et mon téléphone était déchargé. J'ai marché près de deux heures, mais je n'arrivais pas à trouver l'hôtel. J'étais si fatigué que je n'en pouvais plus. À un moment, j'ai vu une vieille dame qui vendait des citrons devant chez elle. Je lui ai demandé où était la gare. Elle a souri et m'a dit : « Assieds-toi d'abord un instant ! » Puis elle m'a apporté un verre d'eau fraîche et une part de gâteau. Quand j'ai essayé de payer, elle s'est presque vexée. À la fin, elle m'a accompagné jusqu'à la gare. Bien des années ont passé, mais ce jour-là, je ne l'oublierai jamais.

## À remarquer
- *non **riuscivo a** trovare* — je n'arrivais pas à trouver
- ***così** stanco **che*** — si fatigué que
- *Le ho chiesto dove **fosse**…* — subjonctif imparfait, soigné ; à l'oral, *dov'era*
- *Quel giorno non **lo** dimenticherò* — on annonce le complément, puis on le reprend`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Perché non ce la faceva più?", options: ["Era molto stanco.", "Aveva fame.", "Stava male."], reponse: "Era molto stanco." },
    { type: "paires", paires: [["perdersi", "se perdre"], ["scarico", "déchargé"], ["all'improvviso", "soudain"], ["sorridere", "sourire"], ["accompagnare", "accompagner"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Che cosa vendeva la signora?", options: ["limoni", "torte", "bottiglie d'acqua"], reponse: "limoni" },
    { type: "ordre", question: "Je me suis perdu au centre-ville.", mots: ["Mi", "sono", "perso", "in", "centro."], reponses: ["Mi sono perso in centro."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quand il a voulu payer, la dame", options: ["s'est presque vexée.", "a demandé deux euros.", "a appelé son mari."], reponse: "s'est presque vexée." },
    { type: "dictee", audio: "Il mio telefono era scarico.", traduction: "Mon téléphone était déchargé.", reponses: ["Il mio telefono era scarico."] },
    { type: "trous", question: "Non ___ a trovare l'albergo.", indice: "j'arrivais (réussir)", reponses: ["riuscivo"] },
    { type: "ecoute", audio: "All'improvviso ha iniziato a piovere.", traduction: "Soudain, il s'est mis à pleuvoir.", options: ["All'improvviso ha iniziato a piovere.", "La signora mi ha sorriso.", "Mi ha accompagnato fino alla stazione."], reponse: "All'improvviso ha iniziato a piovere." },
    { type: "traduction", sens: "fr-en", question: "Je me suis perdu.", reponses: ["Mi sono perso. / Mi sono persa. / Mi sono smarrito."] },
    { type: "ordre", question: "Je ne l'oublierai jamais.", mots: ["Non", "lo", "dimenticherò", "mai."], reponses: ["Non lo dimenticherò mai."] },
    { type: "dictee", audio: "Mi ha accompagnato fino alla stazione.", traduction: "Elle m'a accompagné jusqu'à la gare.", reponses: ["Mi ha accompagnato fino alla stazione."] },
  ],
});
