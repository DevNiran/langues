Cours.lecon("neerlandais", {
  id: "a1-u10-l01",
  titre: "Waar is…?",
  objectifs: ["Demander son chemin", "Comprendre les indications", "Dire ce qu'il y a"],
  vocabulaire: [
    { id: "nl.waar-is", en: "waar is", fr: "où est", exemple: { en: "Sorry, waar is het station?", fr: "Pardon, où est la gare ?" } },
    { id: "nl.links", en: "links", fr: "à gauche", exemple: { en: "Bij de kerk gaat u links.", fr: "À l'église, prenez à gauche." } },
    { id: "nl.rechts", en: "rechts", fr: "à droite", exemple: { en: "De bank is rechts.", fr: "La banque est à droite." } },
    { id: "nl.rechtdoor", en: "rechtdoor", fr: "tout droit", exemple: { en: "Ga hier rechtdoor.", fr: "Va tout droit ici." } },
    { id: "nl.naast", en: "naast", fr: "à côté de", exemple: { en: "Het museum is naast het park.", fr: "Le musée est à côté du parc." } },
    { id: "nl.er-is", en: "er is", fr: "il y a", note: "Pluriel : er zijn.", exemple: { en: "Er is een apotheek om de hoek.", fr: "Il y a une pharmacie au coin de la rue." } },
  ],
  grammaire: `## Demander
- *Sorry, weet u waar het station is?*
- *Hoe kom ik bij het museum?*
- *Is er hier in de buurt een supermarkt?* — Y a-t-il un supermarché dans le coin ?

## Indiquer
| Néerlandais | Français |
|---|---|
| *Ga rechtdoor.* | Allez tout droit. |
| *Sla linksaf.* | Tournez à gauche. |
| *de tweede straat rechts* | la 2ᵉ rue à droite |
| *over de brug* | par le pont |
| *bij het stoplicht* | au feu |

## Situer
*naast* (à côté), *tegenover* (en face), *voor* (devant), *achter* (derrière), *tussen* (entre), *vlakbij* (tout près)

## Il y a
***Er is** een bank.* / ***Er zijn** twee banken.*`,
  exercices: [
    { type: "trous", question: "___ zijn twee banken.", indice: "il y a", reponses: ["Er"] },
    { type: "paires", paires: [["waar is", "où est"], ["links", "à gauche"], ["rechts", "à droite"], ["rechtdoor", "tout droit"], ["naast", "à côté de"]] },
    { type: "trous", question: "Ga hier ___.", indice: "tout droit", reponses: ["rechtdoor"] },
    { type: "ordre", question: "Pardon, où est la gare ?", mots: ["Sorry,", "waar", "is", "het", "station?"], reponses: ["Sorry, waar is het station?"] },
    { type: "traduction", sens: "fr-en", question: "Où est la gare ?", reponses: ["Waar is het station?"] },
    { type: "dictee", audio: "Bij de kerk gaat u links.", traduction: "À l'église, prenez à gauche.", reponses: ["Bij de kerk gaat u links."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« rechts »", options: ["à droite", "tout droit", "à gauche"], reponse: "à droite" },
    { type: "ecoute", audio: "De bank is rechts.", traduction: "La banque est à droite.", options: ["De bank is rechts.", "Ga hier rechtdoor.", "Het museum is naast het park."], reponse: "De bank is rechts." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Sla linksaf. »", options: ["Tournez à gauche.", "Frappez à gauche.", "Sortez à gauche."], reponse: "Tournez à gauche." },
    { type: "ordre", question: "Il y a une pharmacie au coin de la rue.", mots: ["Er", "is", "een", "apotheek", "om", "de", "hoek."], reponses: ["Er is een apotheek om de hoek."] },
    { type: "dictee", audio: "Het museum is naast het park.", traduction: "Le musée est à côté du parc.", reponses: ["Het museum is naast het park."] },
  ],
});
