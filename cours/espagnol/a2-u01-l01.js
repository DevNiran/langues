Cours.lecon("espagnol", {
  id: "a2-u01-l01",
  titre: "He comido",
  objectifs: ["Dire ce qu'on a fait", "Former haber + participe", "Repérer les mots indices"],
  vocabulaire: [
    { id: "es.he-comido", en: "he comido", fr: "j'ai mangé", exemple: { en: "Hoy he comido paella.", fr: "Aujourd'hui, j'ai mangé de la paella." } },
    { id: "es.has-visto", en: "has visto", fr: "tu as vu", exemple: { en: "¿Has visto a Pedro?", fr: "As-tu vu Pedro ?" } },
    { id: "es.ha-llegado", en: "ha llegado", fr: "il est arrivé / elle est arrivée", exemple: { en: "El tren ha llegado tarde.", fr: "Le train est arrivé en retard." } },
    { id: "es.esta-manana", en: "esta mañana", fr: "ce matin", exemple: { en: "Esta mañana he trabajado mucho.", fr: "Ce matin, j'ai beaucoup travaillé." } },
    { id: "es.ya", en: "ya", fr: "déjà", exemple: { en: "Ya hemos cenado.", fr: "Nous avons déjà dîné." } },
    { id: "es.todavia-no", en: "todavía no", fr: "pas encore", exemple: { en: "Todavía no he terminado.", fr: "Je n'ai pas encore terminé." } },
  ],
  grammaire: `## Haber + participe
| | |
|---|---|
| *he* | *hablado* |
| *has* | *comido* |
| *ha* | *vivido* |
| *hemos* | |
| *habéis* | |
| *han* | |

## Plus simple qu'en français
- **un seul auxiliaire** : *haber* — *He ido.* — Je **suis** allé.
- **aucun accord** : *Ella ha llegad**o**.*
- rien ne se glisse entre les deux : *Ya he comido.*

## Quand ?
Période **pas encore finie** : *hoy, esta semana, este año, ya, todavía no*. En Amérique latine, on préfère souvent l'indefinido.`,
  exercices: [
    { type: "trous", question: "Yo ___ comido.", indice: "ai", reponses: ["he"] },
    { type: "paires", paires: [["he comido", "j'ai mangé"], ["has visto", "tu as vu"], ["ha llegado", "il est arrivé / elle est arrivée"], ["esta mañana", "ce matin"], ["ya", "déjà"]] },
    { type: "trous", question: "Hemos ___ (vivir) aquí tres años.", indice: "vécu", reponses: ["vivido"] },
    { type: "ordre", question: "Aujourd'hui, j'ai mangé de la paella.", mots: ["Hoy", "he", "comido", "paella."], reponses: ["Hoy he comido paella."] },
    { type: "traduction", sens: "fr-en", question: "Nous avons déjà dîné.", reponses: ["Ya hemos cenado. / Hemos cenado ya."] },
    { type: "dictee", audio: "¿Has visto a Pedro?", traduction: "As-tu vu Pedro ?", reponses: ["¿Has visto a Pedro?"] },
    { type: "traduction", sens: "fr-en", question: "Elle est arrivée.", reponses: ["Ha llegado. / Ella ha llegado."] },
    { type: "ecoute", audio: "El tren ha llegado tarde.", traduction: "Le train est arrivé en retard.", options: ["El tren ha llegado tarde.", "Esta mañana he trabajado mucho.", "Ya hemos cenado."], reponse: "El tren ha llegado tarde." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je suis allé »", options: ["he ido", "soy ido", "estoy ido"], reponse: "he ido" },
    { type: "ordre", question: "Je n'ai pas encore terminé.", mots: ["Todavía", "no", "he", "terminado."], reponses: ["Todavía no he terminado."] },
    { type: "dictee", audio: "Ya hemos cenado.", traduction: "Nous avons déjà dîné.", reponses: ["Ya hemos cenado."] },
  ],
});
