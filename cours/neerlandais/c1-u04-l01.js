Cours.lecon("neerlandais", {
  id: "c1-u04-l01",
  titre: "L'écrit formel",
  objectifs: ["Écrire un courrier formel", "Choisir les formules", "Rédiger un rapport"],
  vocabulaire: [
    { id: "nl.geachte", en: "geachte", fr: "cher / chère (formel)", exemple: { en: "Geachte mevrouw Smit,", fr: "Chère Madame Smit," } },
    { id: "nl.naar-aanleiding-van", en: "naar aanleiding van", fr: "suite à", exemple: { en: "Ik schrijf u naar aanleiding van uw advertentie.", fr: "Je vous écris suite à votre annonce." } },
    { id: "nl.in-de-bijlage", en: "in de bijlage", fr: "en pièce jointe", exemple: { en: "In de bijlage vindt u mijn cv.", fr: "Vous trouverez mon CV en pièce jointe." } },
    { id: "nl.met-vriendelijke-groet", en: "met vriendelijke groet", fr: "cordialement", exemple: { en: "Met vriendelijke groet, Eva Mulder", fr: "Cordialement, Eva Mulder" } },
    { id: "nl.solliciteren", en: "solliciteren", fr: "postuler", exemple: { en: "Ik solliciteer naar deze functie.", fr: "Je postule à ce poste." } },
    { id: "nl.het-verslag", en: "het verslag", fr: "le compte rendu", exemple: { en: "Het verslag is bijna klaar.", fr: "Le compte rendu est presque prêt." } },
  ],
  grammaire: `## Le courrier
| Partie | Formule |
|---|---|
| nom connu | *Geachte heer Smit, / Geachte mevrouw Smit,* |
| sans nom | *Geachte heer, mevrouw,* |
| plus chaleureux | *Beste Eva,* |
| motif | *Naar aanleiding van… / Met betrekking tot…* |
| demande | *Zou u mij kunnen laten weten of…?* |
| fin | *Ik zie uw reactie graag tegemoet.* |
| salut | *Met vriendelijke groet,* / *Hoogachtend,* (très formel) |

Après la virgule, le texte commence par une **majuscule**.

## Le rapport
- *Uit het onderzoek blijkt dat…* — L'étude montre que…
- *ten opzichte van vorig jaar* — par rapport à l'an dernier
- *stijgen / dalen **met** 5 procent* — augmenter / baisser **de** 5 %
- *Concluderend…* — En conclusion…`,
  exercices: [
    { type: "trous", question: "___ mevrouw Smit,", indice: "chère", reponses: ["Geachte"] },
    { type: "paires", paires: [["geachte", "cher / chère (formel)"], ["naar aanleiding van", "suite à"], ["in de bijlage", "en pièce jointe"], ["met vriendelijke groet", "cordialement"], ["solliciteren", "postuler"]] },
    { type: "trous", question: "Met vriendelijke ___,", indice: "salutation", reponses: ["groet"] },
    { type: "ordre", question: "Chère Madame Smit,", mots: ["Geachte", "mevrouw", "Smit,"], reponses: ["Geachte mevrouw Smit,"] },
    { type: "trous", question: "In de ___ vindt u mijn cv.", indice: "pièce jointe", reponses: ["bijlage"] },
    { type: "dictee", audio: "Ik schrijf u naar aanleiding van uw advertentie.", traduction: "Je vous écris suite à votre annonce.", reponses: ["Ik schrijf u naar aanleiding van uw advertentie."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le plus formel :", options: ["Hoogachtend", "Groetjes", "Doei"], reponse: "Hoogachtend" },
    { type: "ecoute", audio: "In de bijlage vindt u mijn cv.", traduction: "Vous trouverez mon CV en pièce jointe.", options: ["In de bijlage vindt u mijn cv.", "Met vriendelijke groet, Eva Mulder", "Ik solliciteer naar deze functie."], reponse: "In de bijlage vindt u mijn cv." },
    { type: "traduction", sens: "fr-en", question: "Je postule à ce poste.", reponses: ["Ik solliciteer naar deze functie. / Ik solliciteer op deze functie. / Ik solliciteer naar deze baan."] },
    { type: "ordre", question: "Le compte rendu est presque prêt.", mots: ["Het", "verslag", "is", "bijna", "klaar."], reponses: ["Het verslag is bijna klaar."] },
    { type: "dictee", audio: "Ik solliciteer naar deze functie.", traduction: "Je postule à ce poste.", reponses: ["Ik solliciteer naar deze functie."] },
  ],
});
