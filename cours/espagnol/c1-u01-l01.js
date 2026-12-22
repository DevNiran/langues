Cours.lecon("espagnol", {
  id: "c1-u01-l01",
  titre: "Les espagnols du monde",
  objectifs: ["Situer les grandes variantes", "Comprendre le voseo", "Adapter son vocabulaire"],
  vocabulaire: [
    { id: "es.vos", en: "vos", fr: "tu (Argentine, Uruguay…)", exemple: { en: "¿Vos sos de Buenos Aires?", fr: "Tu es de Buenos Aires ?" } },
    { id: "es.che", en: "che", fr: "eh / dis donc (Argentine)", exemple: { en: "Che, ¿tenés hora?", fr: "Dis, tu as l'heure ?" } },
    { id: "es.ahorita", en: "ahorita", fr: "tout de suite / tout à l'heure (Mexique)", exemple: { en: "Ahorita vengo, no tardo.", fr: "Je reviens tout de suite, je fais vite." } },
    { id: "es.la-guagua", en: "la guagua", fr: "le bus (Caraïbes, Canaries) / le bébé (Andes)", exemple: { en: "La guagua viene llena.", fr: "Le bus arrive plein." } },
    { id: "es.el-carro", en: "el carro", fr: "la voiture (Amérique)", exemple: { en: "Dejé el carro en la calle.", fr: "J'ai laissé la voiture dans la rue." } },
    { id: "es.platicar", en: "platicar", fr: "bavarder (Mexique)", exemple: { en: "Nos quedamos platicando toda la noche.", fr: "Nous sommes restés à bavarder toute la nuit." } },
  ],
  grammaire: `## Le voseo
En Argentine, en Uruguay et ailleurs, *vos* remplace *tú* :
| tú | vos |
|---|---|
| *tú tienes* | *vos **tenés*** |
| *tú eres* | *vos **sos*** |
| *tú puedes* | *vos **podés*** |
| *¡ven!* | *¡**vení**!* |

## Partout en Amérique
- *ustedes* pour tous les « vous »
- *seseo* : *c, z* se prononcent « s »
- *indefinido* préféré : *¿Ya comiste?*

## Les mots qui changent
| Français | Espagne | Mexique | Argentine |
|---|---|---|---|
| voiture | *coche* | *carro* | *auto* |
| portable | *móvil* | *celular* | *celular* |
| jus | *zumo* | *jugo* | *jugo* |
| pomme de terre | *patata* | *papa* | *papa* |

*Ahorita* peut vouloir dire tout de suite… ou jamais.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« vos tenés » =", options: ["tú tienes", "vosotros tenéis", "ellos tienen"], reponse: "tú tienes" },
    { type: "paires", paires: [["vos", "tu (Argentine, Uruguay…)"], ["che", "eh / dis donc (Argentine)"], ["ahorita", "tout de suite / tout à l'heure (Mexique)"], ["la guagua", "le bus (Caraïbes, Canaries) / le bébé (Andes)"], ["el carro", "la voiture (Amérique)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À La Havane, « la guagua » est", options: ["le bus", "le bébé", "le chien"], reponse: "le bus" },
    { type: "ordre", question: "Tu es de Buenos Aires ?", mots: ["¿Vos", "sos", "de", "Buenos", "Aires?"], reponses: ["¿Vos sos de Buenos Aires?"] },
    { type: "trous", question: "Vos ___ mi amigo. (ser)", indice: "es", reponses: ["sos"] },
    { type: "dictee", audio: "Che, ¿tenés hora?", traduction: "Dis, tu as l'heure ?", reponses: ["Che, ¿tenés hora?"] },
    { type: "trous", question: "En España se dice zumo; en América, ___.", indice: "jus", reponses: ["jugo"] },
    { type: "ecoute", audio: "Ahorita vengo, no tardo.", traduction: "Je reviens tout de suite, je fais vite.", options: ["Ahorita vengo, no tardo.", "La guagua viene llena.", "Dejé el carro en la calle."], reponse: "Ahorita vengo, no tardo." },
    { type: "traduction", sens: "fr-en", question: "Tu as l'heure, dis ? (Argentine)", reponses: ["Che, ¿tenés hora?"] },
    { type: "ordre", question: "Nous sommes restés à bavarder toute la nuit.", mots: ["Nos", "quedamos", "platicando", "toda", "la", "noche."], reponses: ["Nos quedamos platicando toda la noche."] },
    { type: "dictee", audio: "Dejé el carro en la calle.", traduction: "J'ai laissé la voiture dans la rue.", reponses: ["Dejé el carro en la calle."] },
  ],
});
