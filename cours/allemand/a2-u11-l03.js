Cours.lecon("allemand", {
  id: "a2-u11-l03",
  titre: "Zu + infinitif : j'essaie de",
  objectifs: ["Employer zu devant l'infinitif", "Savoir quand ne pas le mettre", "Placer zu dans un séparable"],
  vocabulaire: [
    { id: "de.versuchen", en: "versuchen", fr: "essayer", exemple: { en: "Ich versuche, dich zu verstehen.", fr: "J'essaie de te comprendre." } },
    { id: "de.anfangen", en: "anfangen", fr: "commencer", exemple: { en: "Es fängt an zu regnen.", fr: "Il commence à pleuvoir." } },
    { id: "de.vergessen-a2-u11-l03", en: "vergessen", fr: "oublier", exemple: { en: "Vergiss nicht, mich anzurufen!", fr: "N'oublie pas de m'appeler !" } },
    { id: "de.lust-haben", en: "Lust haben", fr: "avoir envie", exemple: { en: "Hast du Lust, ins Kino zu gehen?", fr: "As-tu envie d'aller au cinéma ?" } },
    { id: "de.es-ist-schwer", en: "es ist schwer", fr: "il est difficile", exemple: { en: "Es ist schwer, früh aufzustehen.", fr: "C'est difficile de se lever tôt." } },
    { id: "de.aufhoren", en: "aufhören", fr: "arrêter", exemple: { en: "Er hat aufgehört zu rauchen.", fr: "Il a arrêté de fumer." } },
  ],
  grammaire: `## À la fin : zu + infinitif
*Ich versuche, dich **zu verstehen**.* Le « de » et le « à » du français deviennent *zu*, et l'infinitif va au **bout**.

## Avec un verbe séparable : au milieu
| Verbe | Avec zu |
|---|---|
| *anrufen* | *an**zu**rufen* |
| *aufstehen* | *auf**zu**stehen* |
| *mitkommen* | *mit**zu**kommen* |

En un seul mot.

## Jamais de zu après
| Type | Exemple |
|---|---|
| modaux | *Ich **kann** schwimmen.* |
| *gehen, bleiben* | *Ich **gehe** schwimmen.* |
| *sehen, hören, lassen* | *Ich **höre** sie singen.* |

## Quand employer zu ?
- *versuchen, vergessen, anfangen, aufhören, hoffen* (espérer)
- *Lust, Zeit, Angst **haben***
- *Es ist schwer, schön, wichtig…*`,
  exercices: [
    { type: "trous", question: "Ich versuche, dich ___ verstehen.", indice: "(petit mot)", reponses: ["zu"] },
    { type: "paires", paires: [["versuchen", "essayer"], ["anfangen", "commencer"], ["vergessen", "oublier"], ["Lust haben", "avoir envie"], ["es ist schwer", "il est difficile"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "anrufen + zu", options: ["anzurufen", "zu anrufen", "an zu rufen"], reponse: "anzurufen" },
    { type: "ordre", question: "J'essaie de te comprendre.", mots: ["Ich", "versuche,", "dich", "zu", "verstehen."], reponses: ["Ich versuche, dich zu verstehen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle phrase est correcte ?", options: ["Ich kann schwimmen.", "Ich kann zu schwimmen.", "Ich kann schwimmen zu."], reponse: "Ich kann schwimmen." },
    { type: "dictee", audio: "Es fängt an zu regnen.", traduction: "Il commence à pleuvoir.", reponses: ["Es fängt an zu regnen."] },
    { type: "traduction", sens: "fr-en", question: "As-tu envie d'aller au cinéma ?", reponses: ["Hast du Lust, ins Kino zu gehen?"] },
    { type: "ecoute", audio: "Vergiss nicht, mich anzurufen!", traduction: "N'oublie pas de m'appeler !", options: ["Vergiss nicht, mich anzurufen!", "Hast du Lust, ins Kino zu gehen?", "Es ist schwer, früh aufzustehen."], reponse: "Vergiss nicht, mich anzurufen!" },
    { type: "trous", question: "Es ist schwer, früh auf___stehen.", indice: "(au milieu)", reponses: ["zu"] },
    { type: "ordre", question: "Il a arrêté de fumer.", mots: ["Er", "hat", "aufgehört", "zu", "rauchen."], reponses: ["Er hat aufgehört zu rauchen."] },
    { type: "dictee", audio: "Es ist schwer, früh aufzustehen.", traduction: "C'est difficile de se lever tôt.", reponses: ["Es ist schwer, früh aufzustehen."] },
  ],
});
