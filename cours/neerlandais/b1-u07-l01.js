Cours.lecon("neerlandais", {
  id: "b1-u07-l01",
  titre: "Le néerlandais de tous les jours",
  objectifs: ["Comprendre le néerlandais familier", "Employer gezellig et lekker", "Réagir naturellement"],
  vocabulaire: [
    { id: "nl.gezellig", en: "gezellig", fr: "convivial / sympa", exemple: { en: "Wat gezellig hier!", fr: "Comme c'est convivial ici !" } },
    { id: "nl.balen", en: "balen", fr: "c'est nul / la poisse", exemple: { en: "Balen, de trein is weg.", fr: "La poisse, le train est parti." } },
    { id: "nl.lekker-weer", en: "lekker weer", fr: "beau temps", exemple: { en: "Lekker weer vandaag, hè?", fr: "Beau temps aujourd'hui, hein ?" } },
    { id: "nl.doe-normaal", en: "doe normaal", fr: "arrête tes bêtises", exemple: { en: "Doe normaal, man!", fr: "Arrête tes bêtises, mec !" } },
    { id: "nl.leuk", en: "leuk", fr: "sympa / chouette", exemple: { en: "Leuk je te ontmoeten!", fr: "Ravi de te rencontrer !" } },
    { id: "nl.snappen", en: "snappen", fr: "piger / comprendre", exemple: { en: "Snap je het nu?", fr: "Tu piges maintenant ?" } },
  ],
  grammaire: `## Gezellig, le mot national
Une soirée, un café, une personne, une rue : tout peut être *gezellig*, dès qu'on s'y sent bien **ensemble**.

## Lekker déborde de l'assiette
*lekker eten* (bien manger), *lekker slapen* (bien dormir), *lekker weer* (beau temps), *lekker rustig* (bien au calme)

## Réagir
| Néerlandais | Français |
|---|---|
| *Echt waar?* | C'est vrai ? |
| *Wat jammer!* | Quel dommage ! |
| *Doei! / Doeg!* | Salut ! (au revoir) |
| *Prima!* | Parfait ! |
| *Nou ja…* | Bon, enfin… |
| *Hè hè!* | Ouf ! (enfin fini) |
| *Klopt!* | Exact ! |

## La philosophie
*Doe maar gewoon, dan doe je al gek genoeg.* — Sois normal, c'est déjà assez fou.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Balen! »", options: ["C'est la poisse !", "Super !", "On danse ?"], reponse: "C'est la poisse !" },
    { type: "paires", paires: [["gezellig", "convivial / sympa"], ["balen", "c'est nul / la poisse"], ["lekker weer", "beau temps"], ["doe normaal", "arrête tes bêtises"], ["leuk", "sympa / chouette"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Klopt! »", options: ["Exact !", "Frappe !", "Ferme-la !"], reponse: "Exact !" },
    { type: "ordre", question: "Comme c'est convivial ici !", mots: ["Wat", "gezellig", "hier!"], reponses: ["Wat gezellig hier!"] },
    { type: "trous", question: "Wat ___ hier! (convivial)", indice: "convivial", reponses: ["gezellig"] },
    { type: "dictee", audio: "Balen, de trein is weg.", traduction: "La poisse, le train est parti.", reponses: ["Balen, de trein is weg."] },
    { type: "trous", question: "Slaap ___!", indice: "bien", reponses: ["lekker"] },
    { type: "ecoute", audio: "Lekker weer vandaag, hè?", traduction: "Beau temps aujourd'hui, hein ?", options: ["Lekker weer vandaag, hè?", "Doe normaal, man!", "Leuk je te ontmoeten!"], reponse: "Lekker weer vandaag, hè?" },
    { type: "traduction", sens: "fr-en", question: "Quel dommage !", reponses: ["Wat jammer!"] },
    { type: "ordre", question: "Tu piges maintenant ?", mots: ["Snap", "je", "het", "nu?"], reponses: ["Snap je het nu?"] },
    { type: "dictee", audio: "Leuk je te ontmoeten!", traduction: "Ravi de te rencontrer !", reponses: ["Leuk je te ontmoeten!"] },
  ],
});
