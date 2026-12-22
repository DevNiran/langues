Cours.lecon("anglais", {
  id: "a2-u10-l02",
  titre: "Les formes faibles : to, and, can, of",
  objectifs: ["Comprendre pourquoi l'anglais semble avaler des mots", "Reconnaître les formes faibles", "Repérer les contractions orales"],
  vocabulaire: [
    { id: "en.a-cup-of-tea", en: "a cup of tea", fr: "une tasse de thé", note: "On entend « a cuppa tea ».", exemple: { en: "Would you like a cup of tea?", fr: "Voulez-vous une tasse de thé ?" } },
    { id: "en.gonna", en: "gonna", fr: "going to (oral)", note: "Ne s'écrit que dans un message familier.", exemple: { en: "I'm gonna be late.", fr: "Je vais être en retard." } },
    { id: "en.wanna", en: "wanna", fr: "want to (oral)", note: "À comprendre surtout.", exemple: { en: "Do you wanna come with us?", fr: "Tu veux venir avec nous ?" } },
    { id: "en.gotta", en: "gotta", fr: "got to (oral)", exemple: { en: "I've gotta go now.", fr: "Il faut que j'y aille." } },
    { id: "en.fish-and-chips", en: "fish and chips", fr: "poisson-frites", note: "And devient « n ».", exemple: { en: "We had fish and chips.", fr: "Nous avons mangé un poisson-frites." } },
    { id: "en.kind-of", en: "kind of", fr: "un peu / plutôt", note: "On entend « kinda ».", exemple: { en: "I'm kind of tired.", fr: "Je suis un peu fatigué." } },
    { id: "en.let-me", en: "let me", fr: "laisse-moi", note: "On entend « lemme ».", exemple: { en: "Let me show you something.", fr: "Laisse-moi te montrer quelque chose." } },
    { id: "en.syllable", en: "syllable", fr: "syllabe", exemple: { en: "Which syllable is stressed here?", fr: "Quelle syllabe est accentuée ici ?" } },
  ],
  grammaire: `## L'anglais avance par accents
Les mots **importants** (noms, verbes, adjectifs) sont forts. Les **petits mots** se réduisent, souvent en un son neutre « e » court : le *schwa*.

## Formes fortes et faibles
| Mot | Seul | Dans la phrase |
|---|---|---|
| *to* | « tou » | « te » : *I want to go* |
| *and* | « and » | « n » : *fish and chips* |
| *can* | « kan » | « ken » : *I can swim* |
| *of* | « ov » | « e » ou « ev » : *a cup of tea* |
| *for* | « for » | « fe » : *for you* |

## Pour mieux comprendre
N'essayez pas d'entendre chaque mot. Accrochez-vous aux mots accentués : dans ***What** do you **want** to **do**?*, trois mots portent le sens.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I'm gonna call her » =", options: ["I'm going to call her.", "I'm not calling her.", "I've called her."], reponse: "I'm going to call her." },
    { type: "paires", paires: [["a cup of tea", "une tasse de thé"], ["gonna", "going to (oral)"], ["wanna", "want to (oral)"], ["gotta", "got to (oral)"], ["fish and chips", "poisson-frites"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Do you wanna come? » =", options: ["Do you want to come?", "Do you want a comb?", "Did you want him?"], reponse: "Do you want to come?" },
    { type: "ordre", question: "Voulez-vous une tasse de thé ?", mots: ["Would", "you", "like", "a", "cup", "of", "tea?"], reponses: ["Would you like a cup of tea?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Dans « fish and chips », and se prononce :", options: ["« n »", "« and » bien articulé", "on ne l'écrit pas"], reponse: "« n »" },
    { type: "dictee", audio: "I'm gonna be late.", traduction: "Je vais être en retard.", reponses: ["I'm gonna be late. / I am gonna be late."] },
    { type: "trous", question: "I've gotta go = I've got ___ go.", indice: "mot complet", reponses: ["to"] },
    { type: "ecoute", audio: "Do you wanna come with us?", traduction: "Tu veux venir avec nous ?", options: ["Do you wanna come with us?", "I've gotta go now.", "We had fish and chips."], reponse: "Do you wanna come with us?" },
    { type: "traduction", sens: "fr-en", question: "Voulez-vous une tasse de thé ?", reponses: ["Would you like a cup of tea? / Do you want a cup of tea?"] },
    { type: "ordre", question: "Quelle syllabe est accentuée ici ?", mots: ["Which", "syllable", "is", "stressed", "here?"], reponses: ["Which syllable is stressed here?"] },
    { type: "traduction", sens: "fr-en", question: "Laisse-moi te montrer.", reponses: ["Let me show you."] },
    { type: "dictee", audio: "Let me show you something.", traduction: "Laisse-moi te montrer quelque chose.", reponses: ["Let me show you something."] },
  ],
});
