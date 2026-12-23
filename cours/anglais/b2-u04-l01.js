Cours.lecon("anglais", {
  id: "b2-u04-l01",
  titre: "Have something done : faire faire quelque chose",
  objectifs: ["Dire qu'on fait faire quelque chose", "Placer les mots dans l'ordre", "Ne pas dire qu'on l'a fait soi-même"],
  vocabulaire: [
    { id: "en.have-something-done", en: "have something done", fr: "faire faire quelque chose", exemple: { en: "I had my hair cut.", fr: "Je me suis fait couper les cheveux." } },
    { id: "en.get-something-fixed", en: "get something fixed", fr: "faire réparer quelque chose", exemple: { en: "I need to get my car fixed.", fr: "Il faut que je fasse réparer ma voiture." } },
    { id: "en.make-someone-do", en: "make someone do", fr: "forcer / faire faire à quelqu'un", exemple: { en: "She made me laugh.", fr: "Elle m'a fait rire." } },
    { id: "en.let-someone-do", en: "let someone do", fr: "laisser quelqu'un faire", exemple: { en: "Let me explain the situation.", fr: "Laissez-moi expliquer la situation." } },
    { id: "en.get-someone-to-do", en: "get someone to do", fr: "convaincre quelqu'un de faire", exemple: { en: "I got him to help me.", fr: "Je l'ai convaincu de m'aider." } },
    { id: "en.paint", en: "paint", fr: "peindre / repeindre", exemple: { en: "We're having the kitchen painted.", fr: "Nous faisons repeindre la cuisine." } },
    { id: "en.a-plumber", en: "a plumber", fr: "un plombier", exemple: { en: "We had the shower repaired by a plumber.", fr: "Nous avons fait réparer la douche par un plombier." } },
  ],
  grammaire: `## Un professionnel le fait pour moi
**have / get + objet + participe passé**
- *I **had** my hair **cut**.* — Je me suis fait couper les cheveux.
- *I cut my hair.* — Je me suis coupé les cheveux **moi-même** !

L'**ordre** est essentiel : *have the car repaired*, pas « have repaired the car ».

## À tous les temps
| Temps | Exemple |
|---|---|
| présent continu | *We**'re having** the kitchen painted.* |
| prétérit | *I **had** my eyes tested.* |
| futur | *I**'ll have** it delivered.* |
| obligation | *I need to **get** it fixed.* |

*Get* est plus familier que *have*.

## Une mésaventure
*He **had** his wallet **stolen**.* — Il s'est fait voler son portefeuille.

## Rappel : la chose ou la personne ?
- on nomme la **chose** : *have the car **repaired***
- on nomme la **personne** : *have him **repair** the car*, *get him **to repair** it*, *make him **repair** it*`,
  exercices: [
    { type: "trous", question: "I had my hair ___ yesterday.", indice: "couper", reponses: ["cut"] },
    { type: "paires", paires: [["have something done", "faire faire quelque chose"], ["get something fixed", "faire réparer quelque chose"], ["make someone do", "forcer / faire faire à quelqu'un"], ["let someone do", "laisser quelqu'un faire"], ["get someone to do", "convaincre quelqu'un de faire"]] },
    { type: "traduction", sens: "fr-en", question: "Je dois faire réparer ma voiture.", reponses: ["I need to get my car fixed. / I have to get my car repaired. / I need to have my car repaired. / I have to have my car repaired. / I must have my car repaired. / I need to get my car repaired."] },
    { type: "ordre", question: "Je me suis fait couper les cheveux.", mots: ["I", "had", "my", "hair", "cut."], reponses: ["I had my hair cut."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le coiffeur l'a fait :", options: ["I had my hair cut.", "I had cut my hair.", "I cut my hair."], reponse: "I had my hair cut." },
    { type: "dictee", audio: "I need to get my car fixed.", traduction: "Il faut que je fasse réparer ma voiture.", reponses: ["I need to get my car fixed."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il s'est fait voler son vélo. »", options: ["He had his bike stolen.", "He had stolen his bike.", "He made steal his bike."], reponse: "He had his bike stolen." },
    { type: "ecoute", audio: "She made me laugh.", traduction: "Elle m'a fait rire.", options: ["She made me laugh.", "Let me explain the situation.", "I got him to help me."], reponse: "She made me laugh." },
    { type: "trous", question: "We're having the kitchen ___ (paint).", indice: "repeindre", reponses: ["painted"] },
    { type: "ordre", question: "Nous avons fait réparer la douche par un plombier.", mots: ["We", "had", "the", "shower", "repaired", "by", "a", "plumber."], reponses: ["We had the shower repaired by a plumber."] },
    { type: "dictee", audio: "We're having the kitchen painted.", traduction: "Nous faisons repeindre la cuisine.", reponses: ["We're having the kitchen painted. / We are having the kitchen painted."] },
  ],
});
