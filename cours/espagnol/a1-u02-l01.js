Cours.lecon("espagnol", {
  id: "a1-u02-l01",
  titre: "Soy, eres, es",
  objectifs: ["Dire qui l'on est", "Conjuguer ser au singulier", "Oublier le pronom sujet"],
  vocabulaire: [
    { id: "es.soy", en: "soy", fr: "je suis", exemple: { en: "Soy estudiante.", fr: "Je suis étudiant." } },
    { id: "es.eres", en: "eres", fr: "tu es", exemple: { en: "¿Eres de aquí?", fr: "Tu es d'ici ?" } },
    { id: "es.es", en: "es", fr: "il est / elle est", exemple: { en: "Ella es profesora de música.", fr: "Elle est professeure de musique." } },
    { id: "es.me-llamo", en: "me llamo", fr: "je m'appelle", exemple: { en: "Me llamo Pablo Ruiz.", fr: "Je m'appelle Pablo Ruiz." } },
    { id: "es.de", en: "de", fr: "de", exemple: { en: "Soy de París.", fr: "Je suis de Paris." } },
    { id: "es.el-amigo", en: "el amigo", fr: "l'ami", exemple: { en: "Luis es mi amigo.", fr: "Luis est mon ami." } },
  ],
  grammaire: `## Ser au singulier
| Pronom | Verbe |
|---|---|
| (yo) | *soy* |
| (tú) | *eres* |
| (él, ella, usted) | *es* |

Le pronom est **facultatif** : la terminaison suffit. On le garde pour insister : *Yo soy Ana, ella es Marta.*

## Pas d'inversion
La question se fait avec la voix et le signe **¿** : *¿Eres Ana?*

## Négation : no devant le verbe
*No soy español.* — Je ne suis pas espagnol.`,
  exercices: [
    { type: "trous", question: "Yo ___ Marta.", indice: "suis", reponses: ["soy"] },
    { type: "paires", paires: [["soy", "je suis"], ["eres", "tu es"], ["es", "il est / elle est"], ["me llamo", "je m'appelle"], ["de", "de"]] },
    { type: "trous", question: "¿Tú ___ de Madrid?", indice: "es", reponses: ["eres"] },
    { type: "ordre", question: "Tu es d'ici ?", mots: ["¿Eres", "de", "aquí?"], reponses: ["¿Eres de aquí?"] },
    { type: "traduction", sens: "fr-en", question: "Je suis étudiant.", reponses: ["Soy estudiante. / Yo soy estudiante."] },
    { type: "dictee", audio: "Ella es profesora de música.", traduction: "Elle est professeure de musique.", reponses: ["Ella es profesora de música."] },
    { type: "traduction", sens: "fr-en", question: "Il n'est pas d'ici.", reponses: ["No es de aquí. / Él no es de aquí."] },
    { type: "ecoute", audio: "Me llamo Pablo Ruiz.", traduction: "Je m'appelle Pablo Ruiz.", options: ["Me llamo Pablo Ruiz.", "Soy de París.", "Luis es mi amigo."], reponse: "Me llamo Pablo Ruiz." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Elle est professeure. »", options: ["Es profesora.", "Eres profesora.", "Soy profesora."], reponse: "Es profesora." },
    { type: "ordre", question: "Luis est mon ami.", mots: ["Luis", "es", "mi", "amigo."], reponses: ["Luis es mi amigo."] },
    { type: "dictee", audio: "Soy de París.", traduction: "Je suis de Paris.", reponses: ["Soy de París."] },
  ],
});
