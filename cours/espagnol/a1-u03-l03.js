Cours.lecon("espagnol", {
  id: "a1-u03-l03",
  titre: "Tengo veinte años : l'âge",
  objectifs: ["Dire son âge", "Demander l'âge", "Souhaiter un anniversaire"],
  vocabulaire: [
    { id: "es.tengo-anos", en: "tengo … años", fr: "j'ai … ans", exemple: { en: "Tengo treinta años.", fr: "J'ai trente ans." } },
    { id: "es.cuantos-anos-tienes", en: "¿cuántos años tienes?", fr: "quel âge as-tu ?", exemple: { en: "¿Cuántos años tienes tú?", fr: "Quel âge as-tu, toi ?" } },
    { id: "es.cincuenta", en: "cincuenta", fr: "cinquante", exemple: { en: "Mi madre tiene cincuenta años.", fr: "Ma mère a cinquante ans." } },
    { id: "es.el-cumpleanos", en: "el cumpleaños", fr: "l'anniversaire", exemple: { en: "Hoy es mi cumpleaños.", fr: "Aujourd'hui, c'est mon anniversaire." } },
    { id: "es.joven", en: "joven", fr: "jeune", exemple: { en: "Eres muy joven todavía.", fr: "Tu es encore très jeune." } },
    { id: "es.mayor", en: "mayor", fr: "plus âgé / aîné", exemple: { en: "Mi hermana mayor vive en Chile.", fr: "Ma grande sœur vit au Chili." } },
  ],
  grammaire: `## L'âge : tener
Comme en français, on « a » des années :
| | |
|---|---|
| *tengo* | j'ai |
| *tienes* | tu as |
| *tiene* | il, elle a ; vous avez (usted) |
| *tenemos* | nous avons |
| *tenéis* | vous avez |
| *tienen* | ils ont |

*¿Cuántos años **tienes**? — **Tengo** veinte años.* Le mot *años* peut tomber : *Tengo veinte.*

## Attention au ñ
*año* = année ; sans la vague, le mot devient très gênant.

## L'anniversaire
- *¡Feliz cumpleaños!* — Joyeux anniversaire !
- *¿Cuándo es tu cumpleaños?* — C'est quand, ton anniversaire ?
- *Hoy **cumplo** treinta años.* — J'ai trente ans aujourd'hui.`,
  exercices: [
    { type: "traduction", sens: "fr-en", question: "J'ai vingt ans.", reponses: ["Tengo veinte años. / Yo tengo veinte años."] },
    { type: "paires", paires: [["tengo … años", "j'ai … ans"], ["¿cuántos años tienes?", "quel âge as-tu ?"], ["cincuenta", "cinquante"], ["el cumpleaños", "l'anniversaire"], ["joven", "jeune"]] },
    { type: "traduction", sens: "fr-en", question: "Quel âge as-tu ?", reponses: ["¿Cuántos años tienes?"] },
    { type: "ordre", question: "J'ai trente ans.", mots: ["Tengo", "treinta", "años."], reponses: ["Tengo treinta años."] },
    { type: "trous", question: "Mi madre ___ cincuenta años.", indice: "a", reponses: ["tiene"] },
    { type: "dictee", audio: "¿Cuántos años tienes tú?", traduction: "Quel âge as-tu, toi ?", reponses: ["¿Cuántos años tienes tú?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Hoy cumplo treinta años. »", options: ["J'ai trente ans aujourd'hui.", "Il me reste trente ans.", "J'ai trente ans depuis longtemps."], reponse: "J'ai trente ans aujourd'hui." },
    { type: "ecoute", audio: "Mi madre tiene cincuenta años.", traduction: "Ma mère a cinquante ans.", options: ["Mi madre tiene cincuenta años.", "Hoy es mi cumpleaños.", "Eres muy joven todavía."], reponse: "Mi madre tiene cincuenta años." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ma grande sœur »", options: ["mi hermana mayor", "mi hermana mejor", "mi hermana más"], reponse: "mi hermana mayor" },
    { type: "ordre", question: "Ma grande sœur vit au Chili.", mots: ["Mi", "hermana", "mayor", "vive", "en", "Chile."], reponses: ["Mi hermana mayor vive en Chile."] },
    { type: "dictee", audio: "Eres muy joven todavía.", traduction: "Tu es encore très jeune.", reponses: ["Eres muy joven todavía."] },
  ],
});
