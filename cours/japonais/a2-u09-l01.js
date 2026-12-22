Cours.lecon("japonais", {
  id: "a2-u09-l01",
  titre: "Tara et to",
  objectifs: ["Employer たら", "Employer と", "Donner un conseil"],
  vocabulaire: [
    { id: "ja.tara", en: "〜たら", rom: "tara", fr: "si / quand", exemple: { en: "えきに ついたら、 でんわして。", rom: "eki ni tsuitara, denwa shite.", fr: "Quand tu arrives à la gare, appelle-moi." } },
    { id: "ja.ame-ga-futtara", en: "あめが ふったら", rom: "ame ga futtara", fr: "s'il pleut", exemple: { en: "あめが ふったら、 いきません。", rom: "ame ga futtara, ikimasen.", fr: "S'il pleut, je n'y vais pas." } },
    { id: "ja.to-a2-u09-l01", en: "〜と", rom: "to", fr: "si / chaque fois que (résultat automatique)", exemple: { en: "ボタンを おすと、 ドアが あく。", rom: "botan o osu to, doa ga aku.", fr: "Si on appuie sur le bouton, la porte s'ouvre." } },
    { id: "ja.magaru", en: "まがる", rom: "magaru", fr: "tourner", exemple: { en: "みぎに まがると、 ぎんこうが あります。", rom: "migi ni magaru to, ginkō ga arimasu.", fr: "En tournant à droite, il y a une banque." } },
    { id: "ja.moshi", en: "もし", rom: "moshi", fr: "si jamais", exemple: { en: "もし じかんが あったら、 きて ください。", rom: "moshi jikan ga attara, kite kudasai.", fr: "Si jamais vous avez le temps, venez." } },
    { id: "ja.tara-do", en: "〜たらどう", rom: "tara dō", fr: "et si tu… ?", exemple: { en: "すこし やすんだら どうですか。", rom: "sukoshi yasundara dō desu ka.", fr: "Et si vous vous reposiez un peu ?" } },
  ],
  grammaire: `## たら : passé + ら
*たべた → たべた**ら***, *のんだ → のんだ**ら***, *たかかった → たかかった**ら***, *がくせいだった → …だった**ら***

Le plus souple : « si » ou « une fois que ».

## と : automatique
dictionnaire + *と* : nature, machines, itinéraires.
*はるに なる**と**、 さくらが さく。* (haru ni naru to, sakura ga saku) — Quand vient le printemps, les cerisiers fleurissent.

**Pas** d'ordre ni d'envie après *と*.

## Comparer
| | と | たら |
|---|---|---|
| toujours vrai | ✔ | possible |
| une seule fois | ✘ (futur) | ✔ |
| suivi d'une demande | ✘ | ✔ |

## Surprise au passé
*まどを あけ**たら**、 ゆきが ふっていた。* — J'ai ouvert la fenêtre, et il neigeait !`,
  romanisation: {"たら":"tara","と":"to","ので":"node","あめが ふったら、 いきません。":"ame ga futtara, ikimasen","あめが ふったら、 いかない。":"ame ga futtara, ikanai"},
  exercices: [
    { type: "trous", question: "えきに つい___、 でんわして。", indice: "quand / si", reponses: ["たら"] },
    { type: "paires", paires: [["〜たら", "si / quand"], ["あめが ふったら", "s'il pleut"], ["〜と", "si / chaque fois que (résultat automatique)"], ["まがる", "tourner"], ["もし", "si jamais"]] },
    { type: "trous", question: "ボタンを おす___、 ドアが あく。", indice: "si (automatique)", reponses: ["と"] },
    { type: "ordre", question: "Quand tu arrives à la gare, appelle-moi.", mots: ["えきに", "ついたら、", "でんわして。"], reponses: ["えきに ついたら、 でんわして。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Avant « きて ください », on emploie", options: ["たら", "と", "ので"], reponse: "たら" },
    { type: "dictee", audio: "あめが ふったら、 いきません。", traduction: "S'il pleut, je n'y vais pas.", reponses: ["あめが ふったら、 いきません。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« やすんだら どうですか »", options: ["Et si vous vous reposiez ?", "Vous êtes-vous reposé ?", "Où vous reposez-vous ?"], reponse: "Et si vous vous reposiez ?" },
    { type: "ecoute", audio: "ボタンを おすと、 ドアが あく。", traduction: "Si on appuie sur le bouton, la porte s'ouvre.", options: ["ボタンを おすと、 ドアが あく。", "みぎに まがると、 ぎんこうが あります。", "もし じかんが あったら、 きて ください。"], reponse: "ボタンを おすと、 ドアが あく。" },
    { type: "traduction", sens: "fr-en", question: "S'il pleut, je n'y vais pas.", reponses: ["あめが ふったら、 いきません。 / 雨が降ったら、行きません / あめが ふったら、 いかない。 / 雨だったら、行きません"] },
    { type: "ordre", question: "Et si vous vous reposiez un peu ?", mots: ["すこし", "やすんだら", "どうですか。"], reponses: ["すこし やすんだら どうですか。"] },
    { type: "dictee", audio: "もし じかんが あったら、 きて ください。", traduction: "Si jamais vous avez le temps, venez.", reponses: ["もし じかんが あったら、 きて ください。"] },
  ],
});
