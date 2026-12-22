Cours.lecon("italien", {
  id: "b1-u07-l01",
  titre: "Le passato remoto",
  objectifs: ["Reconnaître le passato remoto", "Le comprendre dans un récit", "Savoir où on l'entend"],
  vocabulaire: [
    { id: "it.fu", en: "fu", fr: "il fut", exemple: { en: "Fu un grande artista.", fr: "Ce fut un grand artiste." } },
    { id: "it.nacque", en: "nacque", fr: "il naquit", exemple: { en: "Dante nacque a Firenze.", fr: "Dante naquit à Florence." } },
    { id: "it.disse", en: "disse", fr: "il dit (passé)", exemple: { en: "La regina disse di no.", fr: "La reine dit non." } },
    { id: "it.ebbe", en: "ebbe", fr: "il eut", exemple: { en: "Ebbe paura e scappò.", fr: "Il eut peur et s'enfuit." } },
    { id: "it.vide", en: "vide", fr: "il vit", exemple: { en: "Vide una luce lontana.", fr: "Il vit une lumière lointaine." } },
    { id: "it.mori", en: "morì", fr: "il mourut", exemple: { en: "Morì molto giovane.", fr: "Il mourut très jeune." } },
  ],
  grammaire: `## Où le trouve-t-on ?
Livres, histoire, contes… et la conversation dans le **sud** de l'Italie. Au nord, on dit toujours *ho visto*.

## Réguliers
| | parlare | credere | dormire |
|---|---|---|---|
| io | *parlai* | *credei / credetti* | *dormii* |
| lui, lei | *parlò* | *credé / credette* | *dormì* |
| loro | *parlarono* | *crederono / credettero* | *dormirono* |

## Irréguliers : reconnaître suffit
| Verbe | io | lui, lei | loro |
|---|---|---|---|
| essere | *fui* | *fu* | *furono* |
| avere | *ebbi* | *ebbe* | *ebbero* |
| fare | *feci* | *fece* | *fecero* |
| dire | *dissi* | *disse* | *dissero* |
| vedere | *vidi* | *vide* | *videro* |
| venire | *venni* | *venne* | *vennero* |`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« fece » vient de", options: ["fare", "finire", "ferire"], reponse: "fare" },
    { type: "paires", paires: [["fu", "il fut"], ["nacque", "il naquit"], ["disse", "il dit (passé)"], ["ebbe", "il eut"], ["vide", "il vit"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« vennero »", options: ["ils vinrent", "ils virent", "ils vendirent"], reponse: "ils vinrent" },
    { type: "ordre", question: "Ce fut un grand artiste.", mots: ["Fu", "un", "grande", "artista."], reponses: ["Fu un grande artista."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Dante nacque a Firenze. »", options: ["Dante est né à Florence.", "Dante est mort à Florence.", "Dante a vécu à Florence."], reponse: "Dante est né à Florence." },
    { type: "dictee", audio: "Dante nacque a Firenze.", traduction: "Dante naquit à Florence.", reponses: ["Dante nacque a Firenze."] },
    { type: "trous", question: "La regina ___ (dire) di no.", indice: "dit", reponses: ["disse"] },
    { type: "ecoute", audio: "La regina disse di no.", traduction: "La reine dit non.", options: ["La regina disse di no.", "Ebbe paura e scappò.", "Vide una luce lontana."], reponse: "La regina disse di no." },
    { type: "traduction", sens: "en-fr", question: "Ebbe paura.", reponses: ["Il eut peur. / Il a eu peur. / Elle eut peur. / Elle a eu peur."] },
    { type: "ordre", question: "Il mourut très jeune.", mots: ["Morì", "molto", "giovane."], reponses: ["Morì molto giovane."] },
    { type: "dictee", audio: "Vide una luce lontana.", traduction: "Il vit une lumière lointaine.", reponses: ["Vide una luce lontana."] },
  ],
});
