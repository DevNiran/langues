Cours.lecon("espagnol", {
  id: "a2-u07-l02",
  titre: "Me gustaría",
  objectifs: ["Exprimer un souhait", "Former le conditionnel", "Demander poliment"],
  vocabulaire: [
    { id: "es.me-gustaria", en: "me gustaría", fr: "j'aimerais", exemple: { en: "Me gustaría vivir en Perú.", fr: "J'aimerais vivre au Pérou." } },
    { id: "es.podria", en: "podría", fr: "pourrais / pourrait", exemple: { en: "¿Podría ayudarme, por favor?", fr: "Pourriez-vous m'aider, s'il vous plaît ?" } },
    { id: "es.deberias", en: "deberías", fr: "tu devrais", exemple: { en: "Deberías dormir más.", fr: "Tu devrais dormir davantage." } },
    { id: "es.yo-que-tu", en: "yo que tú", fr: "à ta place", exemple: { en: "Yo que tú, aceptaría.", fr: "À ta place, j'accepterais." } },
    { id: "es.preferir", en: "preferir", fr: "préférer", exemple: { en: "Preferiría quedarme en casa.", fr: "Je préférerais rester à la maison." } },
    { id: "es.quedarse", en: "quedarse", fr: "rester", exemple: { en: "¿Te quedas a cenar?", fr: "Tu restes dîner ?" } },
  ],
  grammaire: `## Même radical que le futur
Terminaisons : *-ía, -ías, -ía, -íamos, -íais, -ían*
- *hablaría, comería, viviría*
- *tendría, haría, podría, diría*

## Trois usages
| Usage | Exemple |
|---|---|
| souhait | *Me gustaría viajar.* |
| politesse | *¿Podría repetir?* |
| conseil | *Deberías ir al médico.* |

## Me gustaría + infinitif
*Me gustaría **ir**.* Le verbe suit **directement**, sans « de ».`,
  exercices: [
    { type: "trous", question: "Me ___ ir a Cuba.", indice: "plairait", reponses: ["gustaría"] },
    { type: "paires", paires: [["me gustaría", "j'aimerais"], ["podría", "pourrais / pourrait"], ["deberías", "tu devrais"], ["yo que tú", "à ta place"], ["preferir", "préférer"]] },
    { type: "trous", question: "Tú ___ (deber) descansar.", indice: "devrais", reponses: ["deberías"] },
    { type: "ordre", question: "J'aimerais vivre au Pérou.", mots: ["Me", "gustaría", "vivir", "en", "Perú."], reponses: ["Me gustaría vivir en Perú."] },
    { type: "traduction", sens: "fr-en", question: "Pourriez-vous m'aider ?", reponses: ["¿Podría ayudarme? / ¿Me podría ayudar? / ¿Podrían ayudarme?"] },
    { type: "dictee", audio: "¿Podría ayudarme, por favor?", traduction: "Pourriez-vous m'aider, s'il vous plaît ?", reponses: ["¿Podría ayudarme, por favor?"] },
    { type: "traduction", sens: "fr-en", question: "À ta place, je dormirais.", reponses: ["Yo que tú, dormiría. / En tu lugar, dormiría."] },
    { type: "ecoute", audio: "Deberías dormir más.", traduction: "Tu devrais dormir davantage.", options: ["Deberías dormir más.", "Yo que tú, aceptaría.", "Preferiría quedarme en casa."], reponse: "Deberías dormir más." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je ferais »", options: ["haría", "hacería", "haré"], reponse: "haría" },
    { type: "ordre", question: "Tu restes dîner ?", mots: ["¿Te", "quedas", "a", "cenar?"], reponses: ["¿Te quedas a cenar?"] },
    { type: "dictee", audio: "Preferiría quedarme en casa.", traduction: "Je préférerais rester à la maison.", reponses: ["Preferiría quedarme en casa."] },
  ],
});
