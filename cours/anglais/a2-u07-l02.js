Cours.lecon("anglais", {
  id: "a2-u07-l02",
  titre: "Say ou tell ?",
  objectifs: ["Choisir entre say et tell", "Construire la phrase juste", "Retenir les expressions avec tell"],
  vocabulaire: [
    { id: "en.say-something", en: "say something", fr: "dire quelque chose", exemple: { en: "Did you say something?", fr: "Tu as dit quelque chose ?" } },
    { id: "en.tell-someone", en: "tell someone", fr: "dire à quelqu'un", exemple: { en: "Tell me your name.", fr: "Dis-moi ton nom." } },
    { id: "en.tell-the-truth", en: "tell the truth", fr: "dire la vérité", exemple: { en: "You should tell the truth.", fr: "Tu devrais dire la vérité." } },
    { id: "en.tell-a-lie", en: "tell a lie", fr: "mentir / dire un mensonge", exemple: { en: "He never tells lies.", fr: "Il ne dit jamais de mensonges." } },
    { id: "en.tell-a-joke", en: "tell a joke", fr: "raconter une blague", exemple: { en: "She told us a funny joke.", fr: "Elle nous a raconté une blague drôle." } },
    { id: "en.talk-about", en: "talk about", fr: "parler de", exemple: { en: "We talked about our holidays.", fr: "Nous avons parlé de nos vacances." } },
  ],
  grammaire: `## Say ou tell ?
| Verbe | Construction | Exemple |
|---|---|---|
| say | dire **quelque chose** | *She said hello.* |
| tell | dire **à quelqu'un** | *She told me her name.* |

- *She said (that) she was tired.* ✔
- *She told **me** (that) she was tired.* ✔
- « She said me » est **faux**. Au besoin : *She said **to** me*.

## Les passés
*say → **said*** (se prononce « sed ») ; *tell → **told***

## Expressions avec tell, même sans personne
*tell the truth*, *tell a story*, *tell a joke*, *tell a lie*, *tell the time* (lire l'heure)

## Speak ou talk ?
- *speak* : une langue, un ton sérieux — *speak English*
- *talk* : bavarder, discuter — *We **talked about** you.*

## Demander de faire
*Tell him **to wait**.* — Dis-lui d'attendre.`,
  exercices: [
    { type: "trous", question: "She ___ me her name. (passé)", indice: "a dit", reponses: ["told"] },
    { type: "paires", paires: [["say something", "dire quelque chose"], ["tell someone", "dire à quelqu'un"], ["tell the truth", "dire la vérité"], ["tell a lie", "mentir / dire un mensonge"], ["tell a joke", "raconter une blague"]] },
    { type: "trous", question: "He ___ hello and left. (passé)", indice: "a dit", reponses: ["said"] },
    { type: "ordre", question: "Tu as dit quelque chose ?", mots: ["Did", "you", "say", "something?"], reponses: ["Did you say something?"] },
    { type: "traduction", sens: "fr-en", question: "Dis-moi la vérité.", reponses: ["Tell me the truth."] },
    { type: "dictee", audio: "Tell me your name.", traduction: "Dis-moi ton nom.", reponses: ["Tell me your name."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il m'a dit que… »", options: ["He told me that…", "He said me that…", "He told that…"], reponse: "He told me that…" },
    { type: "ecoute", audio: "You should tell the truth.", traduction: "Tu devrais dire la vérité.", options: ["You should tell the truth.", "He never tells lies.", "She told us a funny joke."], reponse: "You should tell the truth." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Dis-lui d'attendre. »", options: ["Tell him to wait.", "Say him to wait.", "Tell to him wait."], reponse: "Tell him to wait." },
    { type: "ordre", question: "Nous avons parlé de nos vacances.", mots: ["We", "talked", "about", "our", "holidays."], reponses: ["We talked about our holidays."] },
    { type: "dictee", audio: "She told us a funny joke.", traduction: "Elle nous a raconté une blague drôle.", reponses: ["She told us a funny joke."] },
  ],
});
