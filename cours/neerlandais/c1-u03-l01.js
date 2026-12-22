Cours.lecon("neerlandais", {
  id: "c1-u03-l01",
  titre: "Expressions et proverbes",
  objectifs: ["Comprendre des expressions imagées", "Retenir des proverbes", "Les placer à propos"],
  vocabulaire: [
    { id: "nl.de-kat-uit-de-boom-kijken", en: "de kat uit de boom kijken", fr: "attendre de voir venir", exemple: { en: "Ik kijk de kat uit de boom.", fr: "J'attends de voir venir." } },
    { id: "nl.met-de-deur-in-huis-vallen", en: "met de deur in huis vallen", fr: "aller droit au but", exemple: { en: "Hij valt met de deur in huis.", fr: "Il va droit au but." } },
    { id: "nl.een-appeltje-schillen", en: "een appeltje schillen", fr: "avoir un compte à régler", exemple: { en: "Ik heb een appeltje met je te schillen.", fr: "J'ai un compte à régler avec toi." } },
    { id: "nl.het-zit-goed", en: "het zit goed", fr: "c'est bon / ça va", exemple: { en: "Maak je geen zorgen, het zit goed.", fr: "Ne t'inquiète pas, c'est bon." } },
    { id: "nl.nu-komt-de-aap-uit-de-mouw", en: "nu komt de aap uit de mouw", fr: "voilà le pot aux roses", exemple: { en: "Nu komt de aap uit de mouw!", fr: "Voilà le pot aux roses découvert !" } },
    { id: "nl.iets-onder-de-knie-hebben", en: "iets onder de knie hebben", fr: "maîtriser quelque chose", exemple: { en: "Ik heb het onder de knie.", fr: "Je maîtrise." } },
  ],
  grammaire: `## Expressions
| Néerlandais | Mot à mot | Sens |
|---|---|---|
| *Dat is andere koek!* | c'est un autre gâteau | c'est une autre paire de manches |
| *de kaas niet van je brood laten eten* | ne pas laisser manger le fromage de ton pain | ne pas se laisser faire |
| *water bij de wijn doen* | mettre de l'eau dans son vin | faire des concessions |
| *zo gek als een deur* | fou comme une porte | complètement fou |

## Proverbes
- *Oost west, thuis best.* — On n'est nulle part aussi bien que chez soi.
- *Wie niet waagt, die niet wint.* — Qui ne tente rien n'a rien.
- *De appel valt niet ver van de boom.* — Tel père, tel fils.
- *Hoge bomen vangen veel wind.* — Les grands arbres prennent beaucoup de vent.

L'eau, le vent, le fromage : tout le pays est dans ses proverbes.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« de kat uit de boom kijken »", options: ["attendre de voir venir", "sauver un chat", "rêvasser"], reponse: "attendre de voir venir" },
    { type: "paires", paires: [["de kat uit de boom kijken", "attendre de voir venir"], ["met de deur in huis vallen", "aller droit au but"], ["een appeltje schillen", "avoir un compte à régler"], ["het zit goed", "c'est bon / ça va"], ["nu komt de aap uit de mouw", "voilà le pot aux roses"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Nu komt de aap uit de mouw. »", options: ["La vérité apparaît.", "Il fait des singeries.", "La manche est déchirée."], reponse: "La vérité apparaît." },
    { type: "ordre", question: "J'attends de voir venir.", mots: ["Ik", "kijk", "de", "kat", "uit", "de", "boom."], reponses: ["Ik kijk de kat uit de boom."] },
    { type: "trous", question: "Oost west, ___ best.", indice: "chez soi", reponses: ["thuis"] },
    { type: "dictee", audio: "Hij valt met de deur in huis.", traduction: "Il va droit au but.", reponses: ["Hij valt met de deur in huis."] },
    { type: "trous", question: "Wie niet ___, die niet wint.", indice: "tente", reponses: ["waagt"] },
    { type: "ecoute", audio: "Ik heb een appeltje met je te schillen.", traduction: "J'ai un compte à régler avec toi.", options: ["Ik heb een appeltje met je te schillen.", "Maak je geen zorgen, het zit goed.", "Nu komt de aap uit de mouw!"], reponse: "Ik heb een appeltje met je te schillen." },
    { type: "traduction", sens: "fr-en", question: "Je maîtrise.", reponses: ["Ik heb het onder de knie."] },
    { type: "ordre", question: "Je maîtrise.", mots: ["Ik", "heb", "het", "onder", "de", "knie."], reponses: ["Ik heb het onder de knie."] },
    { type: "dictee", audio: "Nu komt de aap uit de mouw!", traduction: "Voilà le pot aux roses découvert !", reponses: ["Nu komt de aap uit de mouw!"] },
  ],
});
