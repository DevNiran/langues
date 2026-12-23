Cours.lecon("espagnol", {
  id: "a2-u11-l05",
  titre: "El mío, el tuyo : c'est à moi",
  objectifs: ["Dire « le mien, le tien »", "Dire « un ami à moi »", "Accorder le possessif"],
  vocabulaire: [
    { id: "es.el-mio", en: "el mío", fr: "le mien", exemple: { en: "Tu coche es rojo, el mío es azul.", fr: "Ta voiture est rouge, la mienne est bleue." } },
    { id: "es.es-mio", en: "es mío", fr: "c'est à moi", exemple: { en: "Este libro es mío.", fr: "Ce livre est à moi." } },
    { id: "es.tuyo", en: "tuyo", fr: "à toi / le tien", exemple: { en: "¿Es tuya esta chaqueta?", fr: "Elle est à toi, cette veste ?" } },
    { id: "es.suyo", en: "suyo", fr: "à lui / à elle / à vous", exemple: { en: "La casa blanca es suya.", fr: "La maison blanche est à lui." } },
    { id: "es.un-amigo-mio", en: "un amigo mío", fr: "un ami à moi", exemple: { en: "Un amigo mío vive en Lima.", fr: "Un ami à moi vit à Lima." } },
    { id: "es.de-quien-a2-u11-l05", en: "¿de quién?", fr: "à qui ?", exemple: { en: "¿De quién es este bolso?", fr: "À qui est ce sac ?" } },
  ],
  grammaire: `## Avant ou après
| Devant le nom | Après, ou seul |
|---|---|
| ***mi** libro* | *el libro es **mío*** |
| ***tu** casa* | *la casa es **tuya*** |
| ***su** coche* | *el coche es **suyo*** |
| ***nuestra** mesa* | *la mesa es **nuestra*** |

On accorde avec la **chose** : *mí**a**, mí**os**, mí**as***.

## Le mien : avec l'article
*¿Y **el tuyo**?* — Et le tien ? *Los **míos** son nuevos.* — Les miens sont neufs.

C'est à moi : **sans** article — *Es **mío**.*

## Suyo est ambigu
À lui, à elle, à eux, à vous ? On précise : *es **de él**, **de ella**, **de usted***.

## En lettre et en exclamation
*Muy señor **mío**:* (Monsieur, lettre soutenue) ; *¡Dios **mío**!* (mon Dieu !)`,
  exercices: [
    { type: "trous", question: "Este libro es ___.", indice: "à moi", reponses: ["mío"] },
    { type: "paires", paires: [["el mío", "le mien"], ["es mío", "c'est à moi"], ["tuyo", "à toi / le tien"], ["suyo", "à lui / à elle / à vous"], ["un amigo mío", "un ami à moi"]] },
    { type: "trous", question: "La chaqueta es ___.", indice: "à toi", reponses: ["tuya"] },
    { type: "ordre", question: "Ta voiture est rouge, la mienne est bleue.", mots: ["Tu", "coche", "es", "rojo,", "el", "mío", "es", "azul."], reponses: ["Tu coche es rojo, el mío es azul."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« un ami à moi »", options: ["un amigo mío", "un mi amigo", "un amigo de mí"], reponse: "un amigo mío" },
    { type: "dictee", audio: "Este libro es mío.", traduction: "Ce livre est à moi.", reponses: ["Este libro es mío."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« À qui est ce sac ? »", options: ["¿De quién es este bolso?", "¿A quién es este bolso?", "¿Quién es este bolso?"], reponse: "¿De quién es este bolso?" },
    { type: "ecoute", audio: "¿Es tuya esta chaqueta?", traduction: "Elle est à toi, cette veste ?", options: ["¿Es tuya esta chaqueta?", "La casa blanca es suya.", "Un amigo mío vive en Lima."], reponse: "¿Es tuya esta chaqueta?" },
    { type: "traduction", sens: "fr-en", question: "Ta voiture est rouge, la mienne est bleue.", reponses: ["Tu coche es rojo, el mío es azul. / Tu coche es rojo y el mío es azul."] },
    { type: "ordre", question: "À qui est ce sac ?", mots: ["¿De", "quién", "es", "este", "bolso?"], reponses: ["¿De quién es este bolso?"] },
    { type: "dictee", audio: "Un amigo mío vive en Lima.", traduction: "Un ami à moi vit à Lima.", reponses: ["Un amigo mío vive en Lima."] },
  ],
});
