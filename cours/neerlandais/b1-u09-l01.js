Cours.lecon("neerlandais", {
  id: "b1-u09-l01",
  titre: "Texte : perdu à Rotterdam",
  objectifs: ["Suivre un récit complet", "Repérer imparfait et parfait", "Raconter à son tour"],
  vocabulaire: [
    { id: "nl.verdwalen", en: "verdwalen", fr: "se perdre", exemple: { en: "Ik ben gisteren verdwaald.", fr: "Je me suis perdu hier." } },
    { id: "nl.de-batterij", en: "de batterij", fr: "la batterie", exemple: { en: "De batterij van mijn telefoon was leeg.", fr: "La batterie de mon téléphone était vide." } },
    { id: "nl.opeens", en: "opeens", fr: "tout à coup", exemple: { en: "Opeens begon het te regenen.", fr: "Tout à coup, il s'est mis à pleuvoir." } },
    { id: "nl.glimlachen", en: "glimlachen", fr: "sourire", exemple: { en: "Ze glimlachte naar mij.", fr: "Elle m'a souri." } },
    { id: "nl.meelopen", en: "meelopen", fr: "accompagner à pied", exemple: { en: "Ze liep met me mee.", fr: "Elle m'a accompagné." } },
    { id: "nl.vergeten-b1-u09-l01", en: "vergeten", fr: "oublier", exemple: { en: "Dat zal ik nooit vergeten.", fr: "Je n'oublierai jamais cela." } },
  ],
  grammaire: `## Le texte
Touchez chaque phrase pour l'écouter. Essayez de comprendre avant de lire la traduction.

*Op mijn eerste dag in Rotterdam ben ik verdwaald.* *Het was koud, het regende en de batterij van mijn telefoon was leeg.*

*Bijna twee uur lang liep ik door de straten, maar ik kon het hotel niet vinden.* *Ik was zo moe dat ik niet meer verder kon.*

*Toen zag ik een oude vrouw die voor een bakkerij zat.* *Ik vroeg haar waar het station was.*

*Ze glimlachte en zei: ‘Ga eerst maar even zitten.’* *Daarna bracht ze me een kop thee en een stuk appeltaart.*

*Toen ik wilde betalen, schudde ze haar hoofd.* *Vervolgens liep ze met me mee naar het station.*

*Het is al jaren geleden, maar die dag zal ik nooit vergeten.*

## La traduction
Mon premier jour à Rotterdam, je me suis perdu. Il faisait froid, il pleuvait et la batterie de mon téléphone était vide. Pendant près de deux heures, j'ai marché dans les rues sans pouvoir trouver l'hôtel. J'étais si fatigué que je ne pouvais plus avancer. Alors j'ai vu une vieille dame assise devant une boulangerie. Je lui ai demandé où était la gare. Elle a souri et m'a dit : « Asseyez-vous donc d'abord un moment. » Puis elle m'a apporté une tasse de thé et une part de tarte aux pommes. Quand j'ai voulu payer, elle a secoué la tête. Ensuite, elle m'a accompagné jusqu'à la gare. Cela fait déjà des années, mais je n'oublierai jamais ce jour-là.

## À remarquer
- *zo moe **dat*** — si fatigué que
- ***Toen** ik wilde betalen* — *toen* : une seule fois dans le passé ; *als* : chaque fois, ou « si »
- *Ga **maar even** zitten.* — deux petits mots qui rendent l'ordre aimable
- *al jaren **geleden*** — il y a des années`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Waarom kon hij niet meer verder?", options: ["Hij was te moe.", "De weg was dicht.", "Hij had honger."], reponse: "Hij was te moe." },
    { type: "paires", paires: [["verdwalen", "se perdre"], ["de batterij", "la batterie"], ["opeens", "tout à coup"], ["glimlachen", "sourire"], ["meelopen", "accompagner à pied"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Wat bracht de vrouw hem?", options: ["thee en appeltaart", "een paraplu", "een kaart van de stad"], reponse: "thee en appeltaart" },
    { type: "ordre", question: "Je me suis perdu hier.", mots: ["Ik", "ben", "gisteren", "verdwaald."], reponses: ["Ik ben gisteren verdwaald."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "A-t-il payé ?", options: ["Non, elle a refusé.", "Oui, deux euros.", "Oui, mais seulement le thé."], reponse: "Non, elle a refusé." },
    { type: "dictee", audio: "De batterij van mijn telefoon was leeg.", traduction: "La batterie de mon téléphone était vide.", reponses: ["De batterij van mijn telefoon was leeg."] },
    { type: "trous", question: "___ ik wilde betalen, schudde ze haar hoofd.", indice: "quand (une fois)", reponses: ["Toen"] },
    { type: "ecoute", audio: "Opeens begon het te regenen.", traduction: "Tout à coup, il s'est mis à pleuvoir.", options: ["Opeens begon het te regenen.", "Ze glimlachte naar mij.", "Ze liep met me mee."], reponse: "Opeens begon het te regenen." },
    { type: "traduction", sens: "fr-en", question: "Je me suis perdu.", reponses: ["Ik ben verdwaald."] },
    { type: "ordre", question: "Je n'oublierai jamais cela.", mots: ["Dat", "zal", "ik", "nooit", "vergeten."], reponses: ["Dat zal ik nooit vergeten."] },
    { type: "dictee", audio: "Ze liep met me mee.", traduction: "Elle m'a accompagné.", reponses: ["Ze liep met me mee."] },
  ],
});
