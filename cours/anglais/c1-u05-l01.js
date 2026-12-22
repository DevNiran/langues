Cours.lecon("anglais", {
  id: "c1-u05-l01",
  titre: "Les accents du monde",
  objectifs: ["Situer cinq grands accents", "Repérer leurs traits principaux", "Mieux comprendre chacun"],
  vocabulaire: [
    { id: "en.accent", en: "accent", fr: "accent", exemple: { en: "She has a strong Scottish accent.", fr: "Elle a un fort accent écossais." } },
    { id: "en.wee", en: "wee", fr: "petit (Écosse, Irlande)", exemple: { en: "Would you like a wee drink?", fr: "Tu veux boire un petit quelque chose ?" } },
    { id: "en.arvo", en: "arvo", fr: "après-midi (Australie)", exemple: { en: "See you this arvo, mate.", fr: "À cet après-midi, mon pote." } },
    { id: "en.craic", en: "craic", fr: "ambiance / bon moment (Irlande)", note: "Se prononce comme « crack ».", exemple: { en: "The craic was great last night.", fr: "L'ambiance était super hier soir." } },
    { id: "en.loch", en: "loch", fr: "lac (Écosse)", exemple: { en: "We walked around the loch.", fr: "Nous nous sommes promenés autour du lac." } },
    { id: "en.g-day", en: "G'day", fr: "bonjour (Australie)", exemple: { en: "G'day mate, how are you going?", fr: "Salut mon pote, comment ça va ?" } },
    { id: "en.drop", en: "drop", fr: "ne pas prononcer (une lettre)", exemple: { en: "Londoners often drop their h's.", fr: "Les Londoniens ne prononcent souvent pas leurs h." } },
    { id: "en.native-speaker", en: "native speaker", fr: "locuteur natif", exemple: { en: "Even native speakers get confused sometimes.", fr: "Même les natifs s'y perdent parfois." } },
  ],
  grammaire: `## Le grand partage : le r
| r prononcé partout | r muet en fin de syllabe |
|---|---|
| États-Unis, Canada, Irlande, Écosse | Londres, Australie, Nouvelle-Zélande |

*car* : « kar » à Dublin, « kaa » à Sydney.

## Cinq portraits
- **Britannique standard** : *bath* avec un « a » long, *t* bien net.
- **Américain** : *water* avec presque un « d », *bath* avec un « a » ouvert.
- **Australien** : *day* tire vers « daï », la voix monte souvent en fin de phrase.
- **Irlandais** : *th* proche de « t » ou « d » : *three* ressemble à *tree*.
- **Écossais** : r roulé ou battu, voyelles courtes ; *ch* de *loch* comme le « j » espagnol.

## Et à Londres ?
Le **coup de glotte** remplace le *t* : *bottle* → « bo'le ». Le cockney fait aussi tomber les h : *'ello*.

## S'entraîner
Choisissez **un** accent comme modèle pour parler, et exposez-vous à **tous** pour comprendre : radios locales, films, podcasts.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Où le r de « car » est-il muet ?", options: ["à Sydney", "à Dublin", "à Édimbourg"], reponse: "à Sydney" },
    { type: "paires", paires: [["accent", "accent"], ["wee", "petit (Écosse, Irlande)"], ["arvo", "après-midi (Australie)"], ["craic", "ambiance / bon moment (Irlande)"], ["loch", "lac (Écosse)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« wee » vient surtout", options: ["d'Écosse", "du Texas", "d'Australie"], reponse: "d'Écosse" },
    { type: "ordre", question: "Elle a un fort accent écossais.", mots: ["She", "has", "a", "strong", "Scottish", "accent."], reponses: ["She has a strong Scottish accent."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À New York, le t de « water » ressemble à", options: ["un d", "un s", "un f"], reponse: "un d" },
    { type: "dictee", audio: "Would you like a wee drink?", traduction: "Tu veux boire un petit quelque chose ?", reponses: ["Would you like a wee drink?"] },
    { type: "trous", question: "Three sounds like « ___ » in some Irish accents.", indice: "arbre", reponses: ["tree"] },
    { type: "ecoute", audio: "See you this arvo, mate.", traduction: "À cet après-midi, mon pote.", options: ["See you this arvo, mate.", "The craic was great last night.", "We walked around the loch."], reponse: "See you this arvo, mate." },
    { type: "trous", question: "See you this ___. (Australie)", indice: "après-midi", reponses: ["arvo"] },
    { type: "ordre", question: "Même les natifs s'y perdent parfois.", mots: ["Even", "native", "speakers", "get", "confused", "sometimes."], reponses: ["Even native speakers get confused sometimes."] },
    { type: "traduction", sens: "fr-en", question: "Elle a un fort accent écossais.", reponses: ["She has a strong Scottish accent. / She's got a strong Scottish accent. / She has got a strong Scottish accent."] },
    { type: "dictee", audio: "Londoners often drop their h's.", traduction: "Les Londoniens ne prononcent souvent pas leurs h.", reponses: ["Londoners often drop their h's."] },
  ],
});
