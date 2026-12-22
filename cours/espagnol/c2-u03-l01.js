Cours.lecon("espagnol", {
  id: "c2-u03-l01",
  titre: "Les accents régionaux",
  objectifs: ["Reconnaître trois grands accents", "Comprendre ce qui change", "S'entraîner à l'écoute"],
  vocabulaire: [
    { id: "es.el-acento", en: "el acento", fr: "l'accent", exemple: { en: "Tiene acento andaluz.", fr: "Il a l'accent andalou." } },
    { id: "es.aspirar", en: "aspirar", fr: "aspirer (un son)", exemple: { en: "Los andaluces aspiran la ese.", fr: "Les Andalous aspirent le s." } },
    { id: "es.el-seseo", en: "el seseo", fr: "le seseo (c et z = s)", exemple: { en: "El seseo es normal en América.", fr: "Le seseo est normal en Amérique." } },
    { id: "es.la-calle", en: "la calle", fr: "la rue", note: "À Buenos Aires : « cache ».", exemple: { en: "La calle está vacía.", fr: "La rue est vide." } },
    { id: "es.la-lluvia", en: "la lluvia", fr: "la pluie", note: "À Buenos Aires : « chouvia ».", exemple: { en: "Me gusta la lluvia de otoño.", fr: "J'aime la pluie d'automne." } },
    { id: "es.comerse", en: "comerse", fr: "avaler (des lettres)", exemple: { en: "Se comen las letras al hablar.", fr: "Ils avalent les lettres en parlant." } },
  ],
  grammaire: `## Trois portraits
| Accent | Trait | Exemple |
|---|---|---|
| Andalousie | s final soufflé, d qui tombe | *más o menos* → « mah o menoh » |
| Caraïbes | s soufflé, r final proche de l | *Puerto Rico* → « Puelto Rico » |
| Rio de la Plata | ll et y = « ch » | *yo me llamo* → « cho me chamo » |

## Et ailleurs
- **Mexique, Colombie (Bogota)** : consonnes nettes, faciles à suivre
- **Chili** : très rapide, *¿cachai?* (tu piges ?)
- **Castille** : *c, z* comme le *th* anglais, *j* très dur

## Le conseil
Le s soufflé porte le pluriel : aidez-vous de l'article et du verbe. *la(s) casa(s) está**n*** : c'est le **-n** qui révèle le pluriel.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« cho me chamo Ana » s'entend", options: ["à Buenos Aires", "à Séville", "à Mexico"], reponse: "à Buenos Aires" },
    { type: "paires", paires: [["el acento", "l'accent"], ["aspirar", "aspirer (un son)"], ["el seseo", "le seseo (c et z = s)"], ["la calle", "la rue"], ["la lluvia", "la pluie"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« mah o menoh » =", options: ["más o menos", "mal o menor", "mano a mano"], reponse: "más o menos" },
    { type: "ordre", question: "Il a l'accent andalou.", mots: ["Tiene", "acento", "andaluz."], reponses: ["Tiene acento andaluz."] },
    { type: "trous", question: "Los andaluces aspiran la ___.", indice: "la lettre s", reponses: ["ese"] },
    { type: "dictee", audio: "Los andaluces aspiran la ese.", traduction: "Les Andalous aspirent le s.", reponses: ["Los andaluces aspiran la ese."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Accent réputé très net :", options: ["Bogota", "Santiago du Chili", "La Havane"], reponse: "Bogota" },
    { type: "ecoute", audio: "El seseo es normal en América.", traduction: "Le seseo est normal en Amérique.", options: ["El seseo es normal en América.", "La calle está vacía.", "Me gusta la lluvia de otoño."], reponse: "El seseo es normal en América." },
    { type: "traduction", sens: "fr-en", question: "Il a l'accent andalou.", reponses: ["Tiene acento andaluz. / Tiene un acento andaluz."] },
    { type: "ordre", question: "Ils avalent les lettres en parlant.", mots: ["Se", "comen", "las", "letras", "al", "hablar."], reponses: ["Se comen las letras al hablar."] },
    { type: "dictee", audio: "Me gusta la lluvia de otoño.", traduction: "J'aime la pluie d'automne.", reponses: ["Me gusta la lluvia de otoño."] },
  ],
});
