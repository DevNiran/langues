Cours.lecon("neerlandais", {
  id: "b2-u03-l01",
  titre: "Ik had al gegeten : le plus-que-parfait",
  objectifs: ["Former le plus-que-parfait", "Raconter l'antériorité", "Choisir had ou was"],
  vocabulaire: [
    { id: "nl.had-gegeten", en: "had gegeten", fr: "avais mangé", exemple: { en: "Ik had al gegeten.", fr: "J'avais déjà mangé." } },
    { id: "nl.was-vertrokken", en: "was vertrokken", fr: "était parti", exemple: { en: "De trein was al vertrokken.", fr: "Le train était déjà parti." } },
    { id: "nl.daarvoor-b2-u03-l01", en: "daarvoor", fr: "avant cela", exemple: { en: "Daarvoor had ik nooit gevlogen.", fr: "Avant cela, je n'avais jamais pris l'avion." } },
    { id: "nl.net", en: "net", fr: "tout juste", exemple: { en: "Zij was net thuisgekomen.", fr: "Elle venait juste de rentrer." } },
    { id: "nl.nog-nooit", en: "nog nooit", fr: "jamais encore", exemple: { en: "Hij had nog nooit sneeuw gezien.", fr: "Il n'avait encore jamais vu la neige." } },
    { id: "nl.achteraf", en: "achteraf", fr: "après coup", exemple: { en: "Achteraf had ik gelijk.", fr: "Après coup, j'avais raison." } },
  ],
  grammaire: `## Had ou was + participe
| Parfait | Plus-que-parfait |
|---|---|
| *ik **heb** gegeten* | *ik **had** gegeten* |
| *ik **ben** gegaan* | *ik **was** gegaan* |

L'auxiliaire est le même qu'au parfait ; seul son temps change.

## Le passé du passé
| Avant | Ensuite |
|---|---|
| *De trein **was vertrokken**.* | *Ik **kwam** aan.* |

*Toen ik **aankwam**, **was** de trein al **vertrokken**.*

## Avec nadat
*Nadat ze **gegeten hadden**, **gingen** ze wandelen.*

## Venir de : net
*Ik **heb net** gegeten.* — Je viens de manger. *Ik **had net** gegeten.* — Je venais de manger.`,
  exercices: [
    { type: "trous", question: "De trein ___ al vertrokken.", indice: "était", reponses: ["was"] },
    { type: "paires", paires: [["had gegeten", "avais mangé"], ["was vertrokken", "était parti"], ["daarvoor", "avant cela"], ["net", "tout juste"], ["nog nooit", "jamais encore"]] },
    { type: "trous", question: "Ik ___ al gegeten.", indice: "avais", reponses: ["had"] },
    { type: "ordre", question: "J'avais déjà mangé.", mots: ["Ik", "had", "al", "gegeten."], reponses: ["Ik had al gegeten."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Elle venait juste de rentrer. »", options: ["Zij was net thuisgekomen.", "Zij komt net thuis.", "Zij had net thuisgekomen."], reponse: "Zij was net thuisgekomen." },
    { type: "dictee", audio: "De trein was al vertrokken.", traduction: "Le train était déjà parti.", reponses: ["De trein was al vertrokken."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Nadat ze gegeten ___, gingen ze wandelen. »", options: ["hadden", "hebben", "waren"], reponse: "hadden" },
    { type: "ecoute", audio: "Daarvoor had ik nooit gevlogen.", traduction: "Avant cela, je n'avais jamais pris l'avion.", options: ["Daarvoor had ik nooit gevlogen.", "Zij was net thuisgekomen.", "Hij had nog nooit sneeuw gezien."], reponse: "Daarvoor had ik nooit gevlogen." },
    { type: "traduction", sens: "fr-en", question: "Le train était déjà parti.", reponses: ["De trein was al vertrokken. / De trein was al weg."] },
    { type: "ordre", question: "Après coup, j'avais raison.", mots: ["Achteraf", "had", "ik", "gelijk."], reponses: ["Achteraf had ik gelijk."] },
    { type: "dictee", audio: "Hij had nog nooit sneeuw gezien.", traduction: "Il n'avait encore jamais vu la neige.", reponses: ["Hij had nog nooit sneeuw gezien."] },
  ],
});
