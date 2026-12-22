Cours.lecon("allemand", {
  id: "a2-u01-l01",
  titre: "Ich habe gemacht",
  objectifs: ["Raconter au passé", "Former le participe régulier", "Placer le participe"],
  vocabulaire: [
    { id: "de.ich-habe-gemacht", en: "ich habe gemacht", fr: "j'ai fait", exemple: { en: "Ich habe nichts gemacht.", fr: "Je n'ai rien fait." } },
    { id: "de.gekauft", en: "gekauft", fr: "acheté", exemple: { en: "Sie hat ein Auto gekauft.", fr: "Elle a acheté une voiture." } },
    { id: "de.gearbeitet", en: "gearbeitet", fr: "travaillé", exemple: { en: "Wir haben lange gearbeitet.", fr: "Nous avons longtemps travaillé." } },
    { id: "de.gehort", en: "gehört", fr: "entendu", exemple: { en: "Hast du das gehört?", fr: "Tu as entendu ça ?" } },
    { id: "de.schon", en: "schon", fr: "déjà", exemple: { en: "Ich habe schon bezahlt.", fr: "J'ai déjà payé." } },
    { id: "de.noch-nicht", en: "noch nicht", fr: "pas encore", exemple: { en: "Er hat noch nicht geantwortet.", fr: "Il n'a pas encore répondu." } },
  ],
  grammaire: `## Haben … participe à la fin
*Ich **habe** gestern mit Anna **gespielt**.* — toujours la pince.

## Participe régulier : ge- + radical + -t
| Infinitif | Participe |
|---|---|
| *machen* | ***ge**mach**t*** |
| *arbeiten* | ***ge**arbeit**et*** |
| *einkaufen* | *ein**ge**kauf**t*** |

## Sans ge-
- verbes en *be-, ver-, er-…* : *bezahlen → bezahlt, besuchen → besucht*
- verbes en *-ieren* : *studieren → studiert, telefonieren → telefoniert*

## Emploi
C'est **le** passé de la conversation, comme notre passé composé.`,
  exercices: [
    { type: "trous", question: "Ich habe Musik ___ (hören).", indice: "écouté", reponses: ["gehört"] },
    { type: "paires", paires: [["ich habe gemacht", "j'ai fait"], ["gekauft", "acheté"], ["gearbeitet", "travaillé"], ["gehört", "entendu"], ["schon", "déjà"]] },
    { type: "trous", question: "Wir ___ gearbeitet.", indice: "avons", reponses: ["haben"] },
    { type: "ordre", question: "Je n'ai rien fait.", mots: ["Ich", "habe", "nichts", "gemacht."], reponses: ["Ich habe nichts gemacht."] },
    { type: "trous", question: "Er hat ___ (studieren).", indice: "étudié", reponses: ["studiert"] },
    { type: "dictee", audio: "Sie hat ein Auto gekauft.", traduction: "Elle a acheté une voiture.", reponses: ["Sie hat ein Auto gekauft."] },
    { type: "traduction", sens: "fr-en", question: "J'ai déjà payé.", reponses: ["Ich habe schon bezahlt. / Ich habe bereits bezahlt."] },
    { type: "ecoute", audio: "Wir haben lange gearbeitet.", traduction: "Nous avons longtemps travaillé.", options: ["Wir haben lange gearbeitet.", "Hast du das gehört?", "Ich habe schon bezahlt."], reponse: "Wir haben lange gearbeitet." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "participe de « besuchen »", options: ["besucht", "gebesucht", "besuchen"], reponse: "besucht" },
    { type: "ordre", question: "Il n'a pas encore répondu.", mots: ["Er", "hat", "noch", "nicht", "geantwortet."], reponses: ["Er hat noch nicht geantwortet."] },
    { type: "dictee", audio: "Ich habe schon bezahlt.", traduction: "J'ai déjà payé.", reponses: ["Ich habe schon bezahlt."] },
  ],
});
