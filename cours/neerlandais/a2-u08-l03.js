Cours.lecon("neerlandais", {
  id: "a2-u08-l03",
  titre: "Les faux amis",
  objectifs: ["Déjouer les pièges", "Trouver le bon mot", "Éviter les malentendus"],
  vocabulaire: [
    { id: "nl.de-winkel", en: "de winkel", fr: "le magasin", note: "Rien à voir avec l'allemand « Winkel » (angle).", exemple: { en: "Deze winkel is altijd vol.", fr: "Ce magasin est toujours plein." } },
    { id: "nl.het-bureau", en: "het bureau", fr: "le bureau (meuble)", note: "Lieu de travail = het kantoor.", exemple: { en: "Mijn bureau staat bij het raam.", fr: "Mon bureau est près de la fenêtre." } },
    { id: "nl.de-jurk", en: "de jurk", fr: "la robe", exemple: { en: "Zij draagt een rode jurk.", fr: "Elle porte une robe rouge." } },
    { id: "nl.eventueel", en: "eventueel", fr: "éventuellement", exemple: { en: "Eventueel kom ik later.", fr: "Éventuellement, je viendrai plus tard." } },
    { id: "nl.slim", en: "slim", fr: "malin / intelligent", note: "« Mince » = slank.", exemple: { en: "Zij is een slim meisje.", fr: "C'est une fille intelligente." } },
    { id: "nl.het-monster", en: "het monster", fr: "l'échantillon / le monstre", exemple: { en: "Mag ik een gratis monster?", fr: "Puis-je avoir un échantillon gratuit ?" } },
  ],
  grammaire: `## Avec le français
| Néerlandais | Sens réel | Le mot français se dit |
|---|---|---|
| *bureau* | meuble ; agence | *kantoor* (lieu de travail) |
| *kraan* | robinet, grue | *schedel* (crâne) |
| *ramp* | catastrophe | *helling* (rampe) |
| *pet* | casquette | *scheet* (pet) |
| *rente* | intérêts (banque) | *pensioen* (rente) |
| *chef* | patron | *kok* (chef cuisinier) |
| *paar* | paire, quelques | *door / per* (par) |
| *bot* | os, impoli | *laars* (botte) |

## Avec l'anglais
*slim* = malin (≠ slim) ; *wie* = qui (≠ we) ; *mug* = moustique (≠ mug) ; *eng* = effrayant ; *brand* = incendie

## Avec l'allemand
*bellen* = téléphoner (allemand : aboyer) ; *doof* = sourd (allemand : idiot) ; *zee* = la mer, *meer* = le lac (l'inverse de l'allemand !)`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« slim »", options: ["malin", "mince", "svelte"], reponse: "malin" },
    { type: "paires", paires: [["de winkel", "le magasin"], ["het bureau", "le bureau (meuble)"], ["de jurk", "la robe"], ["eventueel", "éventuellement"], ["slim", "malin / intelligent"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« een ramp »", options: ["une catastrophe", "une rampe", "une lampe"], reponse: "une catastrophe" },
    { type: "ordre", question: "Ce magasin est toujours plein.", mots: ["Deze", "winkel", "is", "altijd", "vol."], reponses: ["Deze winkel is altijd vol."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« het meer »", options: ["le lac", "la mer", "la mère"], reponse: "le lac" },
    { type: "dictee", audio: "Mijn bureau staat bij het raam.", traduction: "Mon bureau est près de la fenêtre.", reponses: ["Mijn bureau staat bij het raam."] },
    { type: "trous", question: "Mijn vader werkt op ___. (lieu de travail)", indice: "bureau", reponses: ["kantoor"] },
    { type: "ecoute", audio: "Zij draagt een rode jurk.", traduction: "Elle porte une robe rouge.", options: ["Zij draagt een rode jurk.", "Eventueel kom ik later.", "Zij is een slim meisje."], reponse: "Zij draagt een rode jurk." },
    { type: "traduction", sens: "fr-en", question: "Elle porte une robe rouge.", reponses: ["Zij draagt een rode jurk. / Ze draagt een rode jurk."] },
    { type: "ordre", question: "Puis-je avoir un échantillon gratuit ?", mots: ["Mag", "ik", "een", "gratis", "monster?"], reponses: ["Mag ik een gratis monster?"] },
    { type: "dictee", audio: "Zij is een slim meisje.", traduction: "C'est une fille intelligente.", reponses: ["Zij is een slim meisje."] },
  ],
});
