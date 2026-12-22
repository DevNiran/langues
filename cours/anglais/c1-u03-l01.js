Cours.lecon("anglais", {
  id: "c1-u03-l01",
  titre: "Les nuances du vocabulaire",
  objectifs: ["Choisir entre des synonymes proches", "Enrichir very + adjectif", "Sentir le positif et le négatif"],
  vocabulaire: [
    { id: "en.exhausted", en: "exhausted", fr: "épuisé", exemple: { en: "I was completely exhausted after work.", fr: "J'étais complètement épuisé après le travail." } },
    { id: "en.furious", en: "furious", fr: "furieux", exemple: { en: "She was absolutely furious with me.", fr: "Elle était absolument furieuse contre moi." } },
    { id: "en.tiny", en: "tiny", fr: "minuscule", exemple: { en: "He lives in a tiny room.", fr: "Il vit dans une chambre minuscule." } },
    { id: "en.stare", en: "stare", fr: "fixer du regard", exemple: { en: "It's rude to stare at people.", fr: "C'est impoli de fixer les gens." } },
    { id: "en.glance", en: "glance", fr: "jeter un coup d'œil", exemple: { en: "She glanced at her watch.", fr: "Elle a jeté un coup d'œil à sa montre." } },
    { id: "en.whisper", en: "whisper", fr: "chuchoter", exemple: { en: "He whispered something in my ear.", fr: "Il m'a chuchoté quelque chose à l'oreille." } },
    { id: "en.stubborn", en: "stubborn", fr: "têtu", note: "Péjoratif ; positif : determined.", exemple: { en: "My uncle is incredibly stubborn.", fr: "Mon oncle est incroyablement têtu." } },
    { id: "en.thrifty", en: "thrifty", fr: "économe", note: "Positif ; péjoratif : stingy.", exemple: { en: "My grandmother was very thrifty.", fr: "Ma grand-mère était très économe." } },
  ],
  grammaire: `## Remplacer very
| very… | un seul mot |
|---|---|
| very tired | *exhausted* |
| very angry | *furious* |
| very small | *tiny* |
| very cold | *freezing* |
| very hungry | *starving* |
| very good | *excellent*, *superb* |

Ces adjectifs sont déjà extrêmes : ***absolutely** furious*, jamais « very furious ».

## Regarder, marcher, parler
- *look* → *stare* (fixer), *glance* (coup d'œil), *peer* (scruter)
- *walk* → *stroll* (flâner), *limp* (boiter), *wander* (errer)
- *say* → *whisper*, *mumble* (marmonner), *shout*

## Positif ou négatif ?
| Neutre ou positif | Péjoratif |
|---|---|
| *slim* | *skinny* |
| *curious* | *nosy* |
| *determined* | *stubborn* |
| *thrifty* | *stingy* |
| *confident* | *arrogant* |

## Les collocations de l'intensité
*deeply sorry*, *highly unlikely*, *bitterly cold*, *utterly ridiculous*, *fully aware*`,
  exercices: [
    { type: "trous", question: "I haven't eaten all day, I'm ___!", indice: "mort de faim", reponses: ["starving"] },
    { type: "paires", paires: [["exhausted", "épuisé"], ["furious", "furieux"], ["tiny", "minuscule"], ["stare", "fixer du regard"], ["glance", "jeter un coup d'œil"]] },
    { type: "trous", question: "She was ___ furious.", indice: "adverbe avec un adjectif extrême", reponses: ["absolutely / completely / utterly"] },
    { type: "ordre", question: "J'étais complètement épuisé après le travail.", mots: ["I", "was", "completely", "exhausted", "after", "work."], reponses: ["I was completely exhausted after work."] },
    { type: "trous", question: "He ___ at his watch. (vite)", indice: "a jeté un coup d'œil", reponses: ["glanced"] },
    { type: "dictee", audio: "She was absolutely furious with me.", traduction: "Elle était absolument furieuse contre moi.", reponses: ["She was absolutely furious with me."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le plus flatteur :", options: ["She's slim.", "She's skinny.", "She's bony."], reponse: "She's slim." },
    { type: "ecoute", audio: "He lives in a tiny room.", traduction: "Il vit dans une chambre minuscule.", options: ["He lives in a tiny room.", "It's rude to stare at people.", "She glanced at her watch."], reponse: "He lives in a tiny room." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« highly » va bien avec", options: ["unlikely", "cold", "sorry"], reponse: "unlikely" },
    { type: "ordre", question: "Ma grand-mère était très économe.", mots: ["My", "grandmother", "was", "very", "thrifty."], reponses: ["My grandmother was very thrifty."] },
    { type: "traduction", sens: "fr-en", question: "C'est impoli de fixer les gens.", reponses: ["It's rude to stare at people. / It's rude to stare. / It's impolite to stare at people. / It is rude to stare at people. / It is rude to stare. / It is impolite to stare at people."] },
    { type: "dictee", audio: "My uncle is incredibly stubborn.", traduction: "Mon oncle est incroyablement têtu.", reponses: ["My uncle is incredibly stubborn."] },
  ],
});
