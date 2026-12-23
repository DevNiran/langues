Cours.lecon("espagnol", {
  id: "c1-u04-l02",
  titre: "Les proverbes",
  objectifs: ["Retenir des proverbes", "Trouver l'équivalent français", "Les citer à moitié"],
  vocabulaire: [
    { id: "es.el-refran", en: "el refrán", fr: "le proverbe", exemple: { en: "Mi abuela sabe muchos refranes.", fr: "Ma grand-mère connaît beaucoup de proverbes." } },
    { id: "es.mas-vale-tarde-que-nunca", en: "más vale tarde que nunca", fr: "mieux vaut tard que jamais", exemple: { en: "¡Por fin! Más vale tarde que nunca.", fr: "Enfin ! Mieux vaut tard que jamais." } },
    { id: "es.madrugar", en: "madrugar", fr: "se lever tôt", exemple: { en: "Mañana tengo que madrugar.", fr: "Demain, je dois me lever tôt." } },
    { id: "es.la-mosca", en: "la mosca", fr: "la mouche", note: "« Dans une bouche fermée n'entrent pas les mouches ».", exemple: { en: "En boca cerrada no entran moscas.", fr: "Le silence est d'or." } },
    { id: "es.no-hay-mal-que-por-bien-no-venga", en: "no hay mal que por bien no venga", fr: "à quelque chose malheur est bon", exemple: { en: "Tranquilo, no hay mal que por bien no venga.", fr: "Rassure-toi, à quelque chose malheur est bon." } },
    { id: "es.perro-ladrador-poco-mordedor", en: "perro ladrador, poco mordedor", fr: "chien qui aboie ne mord pas", exemple: { en: "No tengas miedo: perro ladrador, poco mordedor.", fr: "N'aie pas peur : chien qui aboie ne mord pas." } },
  ],
  grammaire: `## Avec leur équivalent
| Espagnol | Français |
|---|---|
| *A quien madruga, Dios le ayuda.* | L'avenir appartient à ceux qui se lèvent tôt. |
| *Más vale pájaro en mano que ciento volando.* | Un tiens vaut mieux que deux tu l'auras. |
| *Dime con quién andas y te diré quién eres.* | Dis-moi qui tu fréquentes, je te dirai qui tu es. |
| *De tal palo, tal astilla.* | Tel père, tel fils. |
| *Ojos que no ven, corazón que no siente.* | Loin des yeux, loin du cœur. |
| *El que mucho abarca, poco aprieta.* | Qui trop embrasse mal étreint. |

## Leur grammaire
- *Quien* / *el que* = « celui qui »
- le verbe tombe souvent : *De tal palo, tal astilla.*

## La première moitié suffit
*A quien madruga…* ; *Más vale pájaro en mano…* ; l'autre complète dans sa tête. On les amène par *Como dice el refrán…*`,
  exercices: [
    { type: "trous", question: "Más vale ___ que nunca.", indice: "tard", reponses: ["tarde"] },
    { type: "paires", paires: [["el refrán", "le proverbe"], ["más vale tarde que nunca", "mieux vaut tard que jamais"], ["madrugar", "se lever tôt"], ["la mosca", "la mouche"], ["no hay mal que por bien no venga", "à quelque chose malheur est bon"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« De tal palo, tal astilla. »", options: ["Tel père, tel fils.", "Qui aime bien châtie bien.", "Il n'y a pas de fumée sans feu."], reponse: "Tel père, tel fils." },
    { type: "ordre", question: "Ma grand-mère connaît beaucoup de proverbes.", mots: ["Mi", "abuela", "sabe", "muchos", "refranes."], reponses: ["Mi abuela sabe muchos refranes."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ojos que no ven… »", options: ["corazón que no siente", "boca que no habla", "no entran moscas"], reponse: "corazón que no siente" },
    { type: "dictee", audio: "¡Por fin! Más vale tarde que nunca.", traduction: "Enfin ! Mieux vaut tard que jamais.", reponses: ["¡Por fin! Más vale tarde que nunca."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« A quien madruga… »", options: ["Dios le ayuda", "nunca llega tarde", "duerme poco"], reponse: "Dios le ayuda" },
    { type: "ecoute", audio: "Mañana tengo que madrugar.", traduction: "Demain, je dois me lever tôt.", options: ["Mañana tengo que madrugar.", "En boca cerrada no entran moscas.", "Tranquilo, no hay mal que por bien no venga."], reponse: "Mañana tengo que madrugar." },
    { type: "traduction", sens: "fr-en", question: "Demain, je dois me lever tôt.", reponses: ["Mañana tengo que madrugar. / Tengo que madrugar mañana."] },
    { type: "ordre", question: "N'aie pas peur : chien qui aboie ne mord pas.", mots: ["No", "tengas", "miedo:", "perro", "ladrador,", "poco", "mordedor."], reponses: ["No tengas miedo: perro ladrador, poco mordedor."] },
    { type: "dictee", audio: "Tranquilo, no hay mal que por bien no venga.", traduction: "Rassure-toi, à quelque chose malheur est bon.", reponses: ["Tranquilo, no hay mal que por bien no venga."] },
  ],
});
