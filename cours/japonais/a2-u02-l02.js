Cours.lecon("japonais", {
  id: "a2-u02-l02",
  titre: "〜たことがある",
  objectifs: ["Parler de ses expériences", "Demander si l'autre a déjà fait", "Énumérer des activités"],
  vocabulaire: [
    { id: "ja.ta-koto-ga-aru", en: "〜たことがある", rom: "ta koto ga aru", fr: "avoir déjà fait", exemple: { en: "さしみを たべたことが あります。", rom: "sashimi o tabeta koto ga arimasu.", fr: "J'ai déjà mangé du sashimi." } },
    { id: "ja.ichido-mo", en: "いちども", rom: "ichido mo", fr: "pas une seule fois", exemple: { en: "いちども いったことが ない。", rom: "ichido mo itta koto ga nai.", fr: "Je n'y suis jamais allé." } },
    { id: "ja.gaikoku", en: "がいこく", rom: "gaikoku", fr: "pays étranger", exemple: { en: "がいこくに すんだことが ありますか。", rom: "gaikoku ni sunda koto ga arimasu ka.", fr: "Avez-vous déjà vécu à l'étranger ?" } },
    { id: "ja.keiken", en: "けいけん", rom: "keiken", fr: "expérience", exemple: { en: "いい けいけんに なりました。", rom: "ii keiken ni narimashita.", fr: "Ce fut une bonne expérience." } },
    { id: "ja.nando-mo", en: "なんども", rom: "nando mo", fr: "plusieurs fois", exemple: { en: "きょうとに なんども いきました。", rom: "Kyōto ni nando mo ikimashita.", fr: "Je suis allé plusieurs fois à Kyoto." } },
    { id: "ja.hajimete", en: "はじめて", rom: "hajimete", fr: "pour la première fois", exemple: { en: "はじめて すもうを みました。", rom: "hajimete sumō o mimashita.", fr: "J'ai vu du sumo pour la première fois." } },
  ],
  grammaire: `## Passé neutre + ことが ある
*たべ**た ことが あります*** — mot à mot « le fait d'avoir mangé existe »

| | |
|---|---|
| déjà | *いっ**た ことが あります*** |
| jamais | *いっ**た ことが ありません*** |
| question | *いっ**た ことが ありますか*** |

## Pas pour un moment précis
- expérience : *にほんに いったことが あります。*
- date : *きょねん にほんに いき**ました**。*

## Énumérer : 〜たり 〜たり する
*えいがを み**たり**、 ほんを よん**だり** します。* (eiga o mitari, hon o yondari shimasu) — Je regarde des films, je lis, entre autres.

Passé neutre + **り**.`,
  romanisation: {"こと":"koto","いちど":"ichido","さしみを たべたことが ありますか。":"sashimi o tabeta koto ga arimasu ka","きょねん にほんに いきました。":"kyonen nihon ni ikimashita","きょねん にほんに いったことが あります。":"kyonen nihon ni itta koto ga arimasu","きょねん にほんに いきます。":"kyonen nihon ni ikimasu","はじめて すもうを みました。":"hajimete sumō o mimashita"},
  exercices: [
    { type: "trous", question: "すしを たべた ___が あります。", indice: "(fait de)", reponses: ["こと"] },
    { type: "paires", paires: [["〜たことがある", "avoir déjà fait"], ["いちども", "pas une seule fois"], ["がいこく", "pays étranger"], ["けいけん", "expérience"], ["なんども", "plusieurs fois"]] },
    { type: "trous", question: "___も いったことが ない。", indice: "pas une fois", reponses: ["いちど / 一度"] },
    { type: "ordre", question: "J'ai déjà mangé du sashimi.", mots: ["さしみを", "たべたことが", "あります。"], reponses: ["さしみを たべたことが あります。"] },
    { type: "traduction", sens: "fr-en", question: "Avez-vous déjà mangé du sashimi ?", reponses: ["さしみを たべたことが ありますか。 / 刺身を食べたことがありますか"] },
    { type: "dictee", audio: "いちども いったことが ない。", traduction: "Je n'y suis jamais allé.", reponses: ["いちども いったことが ない。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« L'an dernier, je suis allé au Japon. »", options: ["きょねん にほんに いきました。", "きょねん にほんに いったことが あります。", "きょねん にほんに いきます。"], reponse: "きょねん にほんに いきました。" },
    { type: "ecoute", audio: "がいこくに すんだことが ありますか。", traduction: "Avez-vous déjà vécu à l'étranger ?", options: ["がいこくに すんだことが ありますか。", "いい けいけんに なりました。", "きょうとに なんども いきました。"], reponse: "がいこくに すんだことが ありますか。" },
    { type: "traduction", sens: "en-fr", question: "はじめて すもうを みました。", reponses: ["J'ai vu du sumo pour la première fois. / C'est la première fois que je vois du sumo."] },
    { type: "ordre", question: "J'ai vu du sumo pour la première fois.", mots: ["はじめて", "すもうを", "みました。"], reponses: ["はじめて すもうを みました。"] },
    { type: "dictee", audio: "きょうとに なんども いきました。", traduction: "Je suis allé plusieurs fois à Kyoto.", reponses: ["きょうとに なんども いきました。"] },
  ],
});
