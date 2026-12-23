Cours.lecon("anglais", {
  id: "c2-u05-l02",
  titre: "Les dialectes",
  objectifs: ["Reconnaître des formes régionales", "Comprendre une grammaire non standard", "Savoir quand ne pas les imiter"],
  vocabulaire: [
    { id: "en.aye", en: "aye", fr: "oui (Écosse, nord de l'Angleterre)", exemple: { en: "Aye, that's right.", fr: "Oui, c'est ça." } },
    { id: "en.nowt", en: "nowt", fr: "rien (Yorkshire)", note: "= nothing.", exemple: { en: "There's nowt in the fridge.", fr: "Il n'y a rien dans le frigo." } },
    { id: "en.bairn", en: "bairn", fr: "enfant (Écosse)", exemple: { en: "The bairn is sleeping upstairs.", fr: "L'enfant dort à l'étage." } },
    { id: "en.y-all", en: "y'all", fr: "vous tous (sud des États-Unis)", exemple: { en: "Are y'all hungry already?", fr: "Vous avez déjà faim, vous tous ?" } },
    { id: "en.fixing-to", en: "fixing to", fr: "être sur le point de (sud des États-Unis)", exemple: { en: "I'm fixing to leave soon.", fr: "Je m'apprête à partir bientôt." } },
    { id: "en.lass", en: "lass", fr: "fille / jeune femme (nord, Écosse)", note: "Pour un garçon : lad.", exemple: { en: "She's a clever lass.", fr: "C'est une fille intelligente." } },
  ],
  grammaire: `## Un petit atlas
| Région | Mots |
|---|---|
| Yorkshire | *nowt* (rien), *owt* (quelque chose), *summat* (quelque chose) |
| Écosse | *aye* (oui), *bairn* (enfant), *I dinnae ken* (je ne sais pas) |
| Liverpool | *la'* (mec), *boss* (super) |
| Irlande | *yer man* (ce type-là), *grand* (très bien) |
| Sud des États-Unis | *y'all*, *fixing to* |

## Une grammaire à part
| Entendu | Standard |
|---|---|
| *I ain't got none.* | *I haven't got any.* |
| *She were tired.* (nord) | *She was tired.* |
| *Me mum's here.* | *My mum's here.* |
| *I'm after eating.* (Irlande) | *I've just eaten.* |
| *them books* | *those books* |

Ce ne sont pas des « fautes » pour ceux qui les parlent : c'est leur grammaire de famille.

## Que faire ?
**Comprendre**, sans imiter : un accent emprunté peut passer pour une moquerie. À l'écrit, on garde l'anglais standard.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« There's nowt left. »", options: ["Il ne reste rien.", "Il en reste un peu.", "C'est nouveau à gauche."], reponse: "Il ne reste rien." },
    { type: "paires", paires: [["aye", "oui (Écosse, nord de l'Angleterre)"], ["nowt", "rien (Yorkshire)"], ["bairn", "enfant (Écosse)"], ["y'all", "vous tous (sud des États-Unis)"], ["fixing to", "être sur le point de (sud des États-Unis)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« bairn » s'entend surtout", options: ["en Écosse", "au Texas", "à Londres"], reponse: "en Écosse" },
    { type: "ordre", question: "Il n'y a rien dans le frigo.", mots: ["There's", "nowt", "in", "the", "fridge."], reponses: ["There's nowt in the fridge."] },
    { type: "trous", question: "« I ain't got none » = I haven't got ___.", indice: "(standard)", reponses: ["any"] },
    { type: "dictee", audio: "The bairn is sleeping upstairs.", traduction: "L'enfant dort à l'étage.", reponses: ["The bairn is sleeping upstairs."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I'm after eating. » (Irlande)", options: ["Je viens de manger.", "Je veux manger.", "Je mangerai après."], reponse: "Je viens de manger." },
    { type: "ecoute", audio: "Are y'all hungry already?", traduction: "Vous avez déjà faim, vous tous ?", options: ["Are y'all hungry already?", "I'm fixing to leave soon.", "She's a clever lass."], reponse: "Are y'all hungry already?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I'm fixing to leave. »", options: ["Je m'apprête à partir.", "Je répare la sortie.", "Je refuse de partir."], reponse: "Je m'apprête à partir." },
    { type: "ordre", question: "C'est une fille intelligente.", mots: ["She's", "a", "clever", "lass."], reponses: ["She's a clever lass."] },
    { type: "dictee", audio: "I'm fixing to leave soon.", traduction: "Je m'apprête à partir bientôt.", reponses: ["I'm fixing to leave soon. / I am fixing to leave soon."] },
  ],
});
