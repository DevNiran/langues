Cours.lecon("neerlandais", {
  id: "c1-u03-l01",
  titre: "De kat uit de boom kijken : les expressions",
  objectifs: ["Comprendre des expressions imagées", "Les conjuguer", "Les placer à propos"],
  vocabulaire: [
    { id: "nl.de-kat-uit-de-boom-kijken", en: "de kat uit de boom kijken", fr: "attendre de voir venir", exemple: { en: "Ik kijk de kat uit de boom.", fr: "J'attends de voir venir." } },
    { id: "nl.met-de-deur-in-huis-vallen", en: "met de deur in huis vallen", fr: "aller droit au but", exemple: { en: "Hij valt met de deur in huis.", fr: "Il va droit au but." } },
    { id: "nl.een-appeltje-schillen", en: "een appeltje schillen", fr: "avoir un compte à régler", exemple: { en: "Ik heb een appeltje met je te schillen.", fr: "J'ai un compte à régler avec toi." } },
    { id: "nl.het-zit-goed", en: "het zit goed", fr: "c'est bon / ça va", exemple: { en: "Maak je geen zorgen, het zit goed.", fr: "Ne t'inquiète pas, c'est bon." } },
    { id: "nl.nu-komt-de-aap-uit-de-mouw", en: "nu komt de aap uit de mouw", fr: "voilà le pot aux roses", exemple: { en: "Nu komt de aap uit de mouw!", fr: "Voilà le pot aux roses découvert !" } },
    { id: "nl.iets-onder-de-knie-hebben", en: "iets onder de knie hebben", fr: "maîtriser quelque chose", exemple: { en: "Ik heb het onder de knie.", fr: "Je maîtrise." } },
  ],
  grammaire: `## Mot à mot et sens
| Néerlandais | Mot à mot | Sens |
|---|---|---|
| *Dat is andere koek!* | c'est un autre gâteau | c'est une autre paire de manches |
| *de kaas niet van je brood laten eten* | ne pas laisser manger le fromage de ton pain | ne pas se laisser faire |
| *water bij de wijn doen* | mettre de l'eau dans son vin | faire des concessions |
| *de bloemetjes buiten zetten* | sortir les petites fleurs | faire la fête |
| *iemand in de maling nemen* | — | faire marcher quelqu'un |

## On les conjugue
*Hij **keek** de kat uit de boom.* — *We **hebben** de bloemetjes buiten **gezet**.*

## Le mini-truc
Beaucoup de ces images viennent du **fromage**, de l'**eau** et de la **maison** : reconnaître l'objet aide à retrouver le sens.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« de kat uit de boom kijken »", options: ["attendre de voir venir", "sauver un chat", "rêvasser"], reponse: "attendre de voir venir" },
    { type: "paires", paires: [["de kat uit de boom kijken", "attendre de voir venir"], ["met de deur in huis vallen", "aller droit au but"], ["een appeltje schillen", "avoir un compte à régler"], ["het zit goed", "c'est bon / ça va"], ["nu komt de aap uit de mouw", "voilà le pot aux roses"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Nu komt de aap uit de mouw. »", options: ["La vérité apparaît.", "Il fait des singeries.", "La manche est déchirée."], reponse: "La vérité apparaît." },
    { type: "ordre", question: "J'attends de voir venir.", mots: ["Ik", "kijk", "de", "kat", "uit", "de", "boom."], reponses: ["Ik kijk de kat uit de boom."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« water bij de wijn doen »", options: ["faire des concessions", "tricher sur le vin", "s'ennuyer"], reponse: "faire des concessions" },
    { type: "dictee", audio: "Hij valt met de deur in huis.", traduction: "Il va droit au but.", reponses: ["Hij valt met de deur in huis."] },
    { type: "traduction", sens: "fr-en", question: "Je maîtrise.", reponses: ["Ik heb het onder de knie."] },
    { type: "ecoute", audio: "Ik heb een appeltje met je te schillen.", traduction: "J'ai un compte à régler avec toi.", options: ["Ik heb een appeltje met je te schillen.", "Maak je geen zorgen, het zit goed.", "Nu komt de aap uit de mouw!"], reponse: "Ik heb een appeltje met je te schillen." },
    { type: "trous", question: "Hij valt met de ___ in huis.", indice: "(porte)", reponses: ["deur"] },
    { type: "ordre", question: "Je maîtrise.", mots: ["Ik", "heb", "het", "onder", "de", "knie."], reponses: ["Ik heb het onder de knie."] },
    { type: "dictee", audio: "Nu komt de aap uit de mouw!", traduction: "Voilà le pot aux roses découvert !", reponses: ["Nu komt de aap uit de mouw!"] },
  ],
});
