Cours.lecon("italien", {
  id: "c1-u07-l01",
  titre: "Texte : parler deux langues",
  objectifs: ["Lire un texte de niveau journal", "Repérer les subjonctifs", "Défendre une idée"],
  vocabulaire: [
    { id: "it.il-bilinguismo", en: "il bilinguismo", fr: "le bilinguisme", exemple: { en: "Il bilinguismo è una ricchezza.", fr: "Le bilinguisme est une richesse." } },
    { id: "it.ostacolare", en: "ostacolare", fr: "entraver", exemple: { en: "Il rumore ostacola la concentrazione.", fr: "Le bruit entrave la concentration." } },
    { id: "it.il-ricercatore", en: "il ricercatore", fr: "le chercheur", exemple: { en: "I ricercatori sostengono il contrario.", fr: "Les chercheurs soutiennent le contraire." } },
    { id: "it.esagerare", en: "esagerare", fr: "exagérer", exemple: { en: "Non bisogna esagerare.", fr: "Il ne faut pas exagérer." } },
    { id: "it.un-luogo-comune", en: "un luogo comune", fr: "un lieu commun, un cliché", exemple: { en: "È soltanto un luogo comune.", fr: "Ce n'est qu'un lieu commun." } },
    { id: "it.dipendere-da", en: "dipendere da", fr: "dépendre de", exemple: { en: "Tutto dipende dal tempo.", fr: "Tout dépend du temps." } },
  ],
  grammaire: `## Le texte
*Per molto tempo si è creduto che il bilinguismo ostacolasse lo sviluppo del bambino.* *Oggi i ricercatori sostengono piuttosto il contrario.*

*Chi parla due lingue è costretto a scegliere continuamente tra l'una e l'altra, senza nemmeno accorgersene.* *Un simile allenamento gioverebbe alla concentrazione.*

*Tuttavia, non bisogna esagerare.* *Il bilinguismo non rende più intelligenti: apre semplicemente una porta in più.*

*È diffuso il luogo comune secondo cui solo da bambini si possa imparare a parlare bene una lingua.* *In realtà tutto dipende da quanto spesso la si usa.*

*Parlare un'altra lingua non significa soltanto tradurre parole, bensì guardare il mondo con altri occhi.*

## La traduction
Pendant longtemps, on a cru que le bilinguisme entravait le développement de l'enfant. Aujourd'hui, les chercheurs soutiennent plutôt le contraire. Celui qui parle deux langues est obligé de choisir continuellement entre l'une et l'autre, sans même s'en apercevoir. Un tel entraînement serait bénéfique à la concentration. Il ne faut toutefois pas exagérer : le bilinguisme ne rend pas plus intelligent, il ouvre simplement une porte de plus. Un lieu commun répandu veut qu'on ne puisse apprendre à bien parler une langue que dans l'enfance. En réalité, tout dépend de la fréquence à laquelle on l'emploie. Parler une autre langue ne signifie pas seulement traduire des mots, mais regarder le monde avec d'autres yeux.

## À repérer
- *si è creduto che … **ostacolasse*** — subjonctif imparfait après un verbe d'opinion au passé
- ***Chi** parla…* — celui qui parle (singulier)
- ***gioverebbe*** — serait bénéfique, dit-on : conditionnel de prudence
- *la si usa* — on l'emploie : le pronom passe **devant** *si*
- *non soltanto…, **bensì**…* — non seulement…, mais (soutenu)`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Che cosa si credeva in passato?", options: ["che il bilinguismo fosse dannoso", "che il bilinguismo rendesse intelligenti", "che gli adulti imparassero meglio"], reponse: "che il bilinguismo fosse dannoso" },
    { type: "paires", paires: [["il bilinguismo", "le bilinguisme"], ["ostacolare", "entraver"], ["il ricercatore", "le chercheur"], ["esagerare", "exagérer"], ["un luogo comune", "un lieu commun, un cliché"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Selon le texte, un adulte peut-il parler couramment ?", options: ["Oui, s'il emploie souvent la langue.", "Non, il faut commencer enfant.", "Oui, s'il est très intelligent."], reponse: "Oui, s'il emploie souvent la langue." },
    { type: "ordre", question: "Le bilinguisme est une richesse.", mots: ["Il", "bilinguismo", "è", "una", "ricchezza."], reponses: ["Il bilinguismo è una ricchezza."] },
    { type: "trous", question: "Tutto dipende ___ te.", indice: "de", reponses: ["da"] },
    { type: "dictee", audio: "Il rumore ostacola la concentrazione.", traduction: "Le bruit entrave la concentration.", reponses: ["Il rumore ostacola la concentrazione."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« gioverebbe alla concentrazione »", options: ["serait bon, dit-on, pour la concentration", "rajeunirait la concentration", "jouerait avec la concentration"], reponse: "serait bon, dit-on, pour la concentration" },
    { type: "ecoute", audio: "I ricercatori sostengono il contrario.", traduction: "Les chercheurs soutiennent le contraire.", options: ["I ricercatori sostengono il contrario.", "Non bisogna esagerare.", "È soltanto un luogo comune."], reponse: "I ricercatori sostengono il contrario." },
    { type: "traduction", sens: "fr-en", question: "Il ne faut pas exagérer.", reponses: ["Non bisogna esagerare. / Non si deve esagerare."] },
    { type: "ordre", question: "Tout dépend du temps.", mots: ["Tutto", "dipende", "dal", "tempo."], reponses: ["Tutto dipende dal tempo."] },
    { type: "dictee", audio: "È soltanto un luogo comune.", traduction: "Ce n'est qu'un lieu commun.", reponses: ["È soltanto un luogo comune."] },
  ],
});
