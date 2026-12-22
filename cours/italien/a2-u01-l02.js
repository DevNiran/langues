Cours.lecon("italien", {
  id: "a2-u01-l02",
  titre: "Sono andato, sono andata",
  objectifs: ["Employer essere au passé", "Accorder le participe", "Savoir quels verbes le demandent"],
  vocabulaire: [
    { id: "it.sono-andato", en: "sono andato", fr: "je suis allé", exemple: { en: "Sono andato al mercato.", fr: "Je suis allé au marché." } },
    { id: "it.e-nata", en: "è nata", fr: "elle est née", exemple: { en: "È nata a Firenze.", fr: "Elle est née à Florence." } },
    { id: "it.siamo-usciti", en: "siamo usciti", fr: "nous sommes sortis", exemple: { en: "Siamo usciti con gli amici.", fr: "Nous sommes sortis avec des amis." } },
    { id: "it.mi-sono-alzata", en: "mi sono alzata", fr: "je me suis levée", exemple: { en: "Mi sono alzata tardi.", fr: "Je me suis levée tard." } },
    { id: "it.tornare", en: "tornare", fr: "revenir / rentrer", exemple: { en: "Sono tornati ieri notte.", fr: "Ils sont rentrés hier dans la nuit." } },
    { id: "it.rimanere", en: "rimanere", fr: "rester", exemple: { en: "Siamo rimasti a casa.", fr: "Nous sommes restés à la maison." } },
  ],
  grammaire: `## Avec essere, le participe s'accorde
| | Masculin | Féminin |
|---|---|---|
| singulier | *è andat**o*** | *è andat**a*** |
| pluriel | *sono andat**i*** | *sono andat**e*** |

## Quels verbes ?
- mouvement et état : *andare, venire, partire, arrivare, nascere, morire, restare*
- **tous** les réfléchis : *mi sono svegliato*
- et, contrairement au français : ***essere** (sono stato), **piacere** (mi è piaciuto), **costare**, **durare***

## Le piège
*J'ai été* → *sono **stato*** ; *ça m'a plu* → *mi **è** piaciuto*`,
  exercices: [
    { type: "trous", question: "Anna è andat___ a Roma.", indice: "accord", reponses: ["a"] },
    { type: "paires", paires: [["sono andato", "je suis allé"], ["è nata", "elle est née"], ["siamo usciti", "nous sommes sortis"], ["mi sono alzata", "je me suis levée"], ["tornare", "revenir / rentrer"]] },
    { type: "trous", question: "Noi ___ usciti.", indice: "sommes", reponses: ["siamo"] },
    { type: "ordre", question: "Je suis allé au marché.", mots: ["Sono", "andato", "al", "mercato."], reponses: ["Sono andato al mercato."] },
    { type: "traduction", sens: "fr-en", question: "Je suis allé au cinéma.", reponses: ["Sono andato al cinema. / Sono andata al cinema."] },
    { type: "dictee", audio: "È nata a Firenze.", traduction: "Elle est née à Florence.", reponses: ["È nata a Firenze."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai été malade. »", options: ["Sono stato malato.", "Ho stato malato.", "Ho essuto malato."], reponse: "Sono stato malato." },
    { type: "ecoute", audio: "Siamo usciti con gli amici.", traduction: "Nous sommes sortis avec des amis.", options: ["Siamo usciti con gli amici.", "Mi sono alzata tardi.", "Sono tornati ieri notte."], reponse: "Siamo usciti con gli amici." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Le film m'a plu. »", options: ["Il film mi è piaciuto.", "Il film mi ha piaciuto.", "Ho piaciuto il film."], reponse: "Il film mi è piaciuto." },
    { type: "ordre", question: "Nous sommes restés à la maison.", mots: ["Siamo", "rimasti", "a", "casa."], reponses: ["Siamo rimasti a casa."] },
    { type: "dictee", audio: "Sono tornati ieri notte.", traduction: "Ils sont rentrés hier dans la nuit.", reponses: ["Sono tornati ieri notte."] },
  ],
});
