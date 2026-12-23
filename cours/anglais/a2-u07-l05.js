Cours.lecon("anglais", {
  id: "a2-u07-l05",
  titre: "Bring ou take ? Borrow ou lend ?",
  objectifs: ["Choisir entre bring et take", "Choisir entre borrow et lend", "Demander un prêt poliment"],
  vocabulaire: [
    { id: "en.bring", en: "bring", fr: "apporter (vers ici)", exemple: { en: "Bring me a glass, please.", fr: "Apporte-moi un verre, s'il te plaît." } },
    { id: "en.take-a2-u07-l02", en: "take", fr: "emporter / emmener (vers là-bas)", exemple: { en: "Take an umbrella with you.", fr: "Prends un parapluie avec toi." } },
    { id: "en.borrow", en: "borrow", fr: "emprunter", exemple: { en: "Can I borrow your pen?", fr: "Puis-je t'emprunter ton stylo ?" } },
    { id: "en.lend", en: "lend", fr: "prêter", note: "Passé : lent.", exemple: { en: "Can you lend me ten euros?", fr: "Peux-tu me prêter dix euros ?" } },
    { id: "en.give-back", en: "give back", fr: "rendre", exemple: { en: "I'll give it back tomorrow.", fr: "Je te le rendrai demain." } },
    { id: "en.fetch", en: "fetch", fr: "aller chercher", note: "Plutôt britannique ; ailleurs : get, pick up.", exemple: { en: "Can you fetch the children?", fr: "Peux-tu aller chercher les enfants ?" } },
  ],
  grammaire: `## Une question de direction
| Verbe | Direction | Exemple |
|---|---|---|
| *bring* | vers **ici** (moi ou toi) | *Bring it here.* |
| *take* | vers **là-bas** | *Take it there.* |
| *fetch, get* | aller là-bas et **revenir** avec | *Fetch the doctor!* |

*Come* et *bring* vont ensemble ; *go* et *take* aussi.

## Borrow ou lend ?
| Verbe | Qui parle ? | Exemple |
|---|---|---|
| *borrow* | celui qui **reçoit** | *I borrow **from** you.* |
| *lend* | celui qui **donne** | *You lend **to** me.* |

Une même demande, deux phrases :
- *Can **I borrow** your pen?*
- *Can **you lend** me your pen?*

## Les passés
*bring → brought*, *take → took*, *lend → lent*, *borrow → borrowed*`,
  exercices: [
    { type: "trous", question: "Can I ___ your pen?", indice: "emprunter", reponses: ["borrow"] },
    { type: "paires", paires: [["bring", "apporter (vers ici)"], ["take", "emporter / emmener (vers là-bas)"], ["borrow", "emprunter"], ["lend", "prêter"], ["give back", "rendre"]] },
    { type: "traduction", sens: "fr-en", question: "Peux-tu me prêter dix euros ?", reponses: ["Can you lend me ten euros? / Could you lend me ten euros?"] },
    { type: "ordre", question: "Apporte-moi un verre, s'il te plaît.", mots: ["Bring", "me", "a", "glass,", "please."], reponses: ["Bring me a glass, please."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Emmène les enfants à l'école. »", options: ["Take the children to school.", "Bring the children to school.", "Carry the children at school."], reponse: "Take the children to school." },
    { type: "dictee", audio: "Take an umbrella with you.", traduction: "Prends un parapluie avec toi.", reponses: ["Take an umbrella with you."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Apporte-moi un verre. »", options: ["Bring me a glass.", "Take me a glass.", "Lend me a glass."], reponse: "Bring me a glass." },
    { type: "ecoute", audio: "Can I borrow your pen?", traduction: "Puis-je t'emprunter ton stylo ?", options: ["Can I borrow your pen?", "Can you lend me ten euros?", "I'll give it back tomorrow."], reponse: "Can I borrow your pen?" },
    { type: "trous", question: "I'll give it ___ tomorrow.", indice: "rendre", reponses: ["back"] },
    { type: "ordre", question: "Peux-tu aller chercher les enfants ?", mots: ["Can", "you", "fetch", "the", "children?"], reponses: ["Can you fetch the children?"] },
    { type: "dictee", audio: "I'll give it back tomorrow.", traduction: "Je te le rendrai demain.", reponses: ["I'll give it back tomorrow. / I will give it back tomorrow."] },
  ],
});
