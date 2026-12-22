Cours.lecon("espagnol", {
  id: "b2-u03-l01",
  titre: "La concordance des temps",
  objectifs: ["Accorder les temps au subjonctif", "Passer du présent au passé", "Repérer l'antériorité"],
  vocabulaire: [
    { id: "es.me-alegro-de-que", en: "me alegro de que", fr: "je suis content que", exemple: { en: "Me alegro de que hayas venido.", fr: "Je suis content que tu sois venu." } },
    { id: "es.queria-que", en: "quería que", fr: "je voulais que", exemple: { en: "Quería que lo supieras.", fr: "Je voulais que tu le saches." } },
    { id: "es.temer-que", en: "temer que", fr: "craindre que", exemple: { en: "Temo que sea tarde.", fr: "Je crains qu'il ne soit tard." } },
    { id: "es.haya", en: "haya", fr: "ait (haber)", exemple: { en: "Espero que hayan llegado bien.", fr: "J'espère qu'ils sont bien arrivés." } },
    { id: "es.era-necesario-que", en: "era necesario que", fr: "il fallait que", exemple: { en: "Era necesario que habláramos.", fr: "Il fallait que nous parlions." } },
    { id: "es.antes-de-que", en: "antes de que", fr: "avant que", exemple: { en: "Vámonos antes de que llueva.", fr: "Partons avant qu'il pleuve." } },
  ],
  grammaire: `## Présent avec présent, passé avec passé
| Verbe principal | Subjonctif | Exemple |
|---|---|---|
| présent, futur | présent | *Quiero que **vengas**.* |
| présent (fait antérieur) | passé | *Me alegro de que **hayas venido**.* |
| passé, conditionnel | imparfait | *Quería que **vinieras**.* |
| passé (fait antérieur) | plus-que-parfait | *Me alegré de que **hubieras venido**.* |

Le français courant garde le présent (« je voulais que tu **viennes** »). L'espagnol applique la concordance **même à l'oral**.

## Le conditionnel compte comme un passé
*Me gustaría que **vinieras**.* — J'aimerais que tu viennes.`,
  exercices: [
    { type: "trous", question: "Quería que tú ___ (venir).", indice: "viennes", reponses: ["vinieras / vinieses"] },
    { type: "paires", paires: [["me alegro de que", "je suis content que"], ["quería que", "je voulais que"], ["temer que", "craindre que"], ["haya", "ait (haber)"], ["era necesario que", "il fallait que"]] },
    { type: "trous", question: "Me alegro de que ___ venido. (tú)", indice: "sois", reponses: ["hayas"] },
    { type: "ordre", question: "Je suis content que tu sois venu.", mots: ["Me", "alegro", "de", "que", "hayas", "venido."], reponses: ["Me alegro de que hayas venido."] },
    { type: "trous", question: "Me gustaría que me ___ (ayudar, tú).", indice: "aides", reponses: ["ayudaras / ayudases"] },
    { type: "dictee", audio: "Quería que lo supieras.", traduction: "Je voulais que tu le saches.", reponses: ["Quería que lo supieras."] },
    { type: "traduction", sens: "fr-en", question: "Partons avant qu'il pleuve.", reponses: ["Vámonos antes de que llueva."] },
    { type: "ecoute", audio: "Temo que sea tarde.", traduction: "Je crains qu'il ne soit tard.", options: ["Temo que sea tarde.", "Espero que hayan llegado bien.", "Era necesario que habláramos."], reponse: "Temo que sea tarde." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Era necesario que… »", options: ["habláramos", "hablemos", "hablamos"], reponse: "habláramos" },
    { type: "ordre", question: "Partons avant qu'il pleuve.", mots: ["Vámonos", "antes", "de", "que", "llueva."], reponses: ["Vámonos antes de que llueva."] },
    { type: "dictee", audio: "Era necesario que habláramos.", traduction: "Il fallait que nous parlions.", reponses: ["Era necesario que habláramos."] },
  ],
});
