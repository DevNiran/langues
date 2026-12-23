Cours.lecon("japonais", {
  id: "a2-u11-l07",
  titre: "〜たほうがいい : conseiller",
  objectifs: ["Donner un conseil", "Déconseiller", "Répondre à un conseil"],
  vocabulaire: [
    { id: "ja.ta-ho-ga-ii", en: "〜た ほうが いい", rom: "ta hō ga ii", fr: "il vaudrait mieux", exemple: { en: "はやく ねた ほうが いいですよ。", rom: "hayaku neta hō ga ii desu yo.", fr: "Vous feriez mieux de dormir tôt." } },
    { id: "ja.nai-ho-ga-ii", en: "〜ない ほうが いい", rom: "nai hō ga ii", fr: "il vaudrait mieux ne pas", exemple: { en: "おさけは のまない ほうが いいです。", rom: "osake wa nomanai hō ga ii desu.", fr: "Il vaudrait mieux ne pas boire d'alcool." } },
    { id: "ja.tara-do-desu-ka", en: "〜たら どうですか", rom: "tara dō desu ka", fr: "et si vous… ?", exemple: { en: "やすんだら どうですか。", rom: "yasundara dō desu ka.", fr: "Et si vous vous reposiez ?" } },
    { id: "ja.so-shimasu", en: "そう します", rom: "sō shimasu", fr: "c'est ce que je vais faire", exemple: { en: "はい、 そう します。", rom: "hai, sō shimasu.", fr: "Oui, je vais faire ça." } },
    { id: "ja.muri-o-suru", en: "むりを する", rom: "muri o suru", fr: "en faire trop / se forcer", exemple: { en: "むりを しないで ください。", rom: "muri o shinaide kudasai.", fr: "Ne vous surmenez pas." } },
    { id: "ja.ki-o-tsukeru", en: "きを つける", rom: "ki o tsukeru", fr: "faire attention", exemple: { en: "くるまに きを つけて ください。", rom: "kuruma ni ki o tsukete kudasai.", fr: "Faites attention aux voitures." } },
  ],
  grammaire: `## Conseiller, déconseiller
| Conseil | Forme |
|---|---|
| fais-le | verbe au **passé** (*た*) + *ほうが いい* |
| ne le fais pas | verbe en ***ない*** + *ほうが いい* |

Le passé n'a pas de sens passé ici : *い**った** ほうが いい* — il vaut mieux y aller.

## Du plus doux au plus fort
| Forme | Force |
|---|---|
| *〜たら どうですか* | une idée |
| *〜た ほうが いいですよ* | un vrai conseil |
| *〜なければ なりません* | une obligation |

*ほうが いい* sonne comme un avertissement : à un supérieur, on préfère *〜たら いかがですか*.

## Comparer deux options
*バスより でんしゃ**の ほうが いい**です。* (basu yori densha no hō ga ii desu) — Le train est mieux que le bus.`,
  romanisation: {"た":"ta","ない":"nai","やすんだら どうですか。":"yasundara dō desu ka.","やすまなければ なりません。":"yasumanakereba narimasen.","やすみなさい。":"yasuminasai.","むりを しないで ください。":"muri o shinaide kudasai.","むりしないで ください。":"muri shinaide kudasai."},
  exercices: [
    { type: "trous", question: "はやく ね___ ほうが いいですよ。", indice: "(forme)", reponses: ["た"] },
    { type: "paires", paires: [["〜た ほうが いい", "il vaudrait mieux"], ["〜ない ほうが いい", "il vaudrait mieux ne pas"], ["〜たら どうですか", "et si vous… ?"], ["そう します", "c'est ce que je vais faire"], ["むりを する", "en faire trop / se forcer"]] },
    { type: "trous", question: "おさけは のま___ ほうが いいです。", indice: "ne pas", reponses: ["ない"] },
    { type: "ordre", question: "Vous feriez mieux de dormir tôt.", mots: ["はやく", "ねた", "ほうが", "いいですよ。"], reponses: ["はやく ねた ほうが いいですよ。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le plus doux :", options: ["やすんだら どうですか。", "やすまなければ なりません。", "やすみなさい。"], reponse: "やすんだら どうですか。" },
    { type: "dictee", audio: "おさけは のまない ほうが いいです。", traduction: "Il vaudrait mieux ne pas boire d'alcool.", reponses: ["おさけは のまない ほうが いいです。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« いった ほうが いい »", options: ["Il vaut mieux y aller.", "C'était bien d'y aller.", "Il est allé du bon côté."], reponse: "Il vaut mieux y aller." },
    { type: "ecoute", audio: "はい、 そう します。", traduction: "Oui, je vais faire ça.", options: ["はい、 そう します。", "むりを しないで ください。", "くるまに きを つけて ください。"], reponse: "はい、 そう します。" },
    { type: "traduction", sens: "fr-en", question: "Ne vous surmenez pas.", reponses: ["むりを しないで ください。 / むりしないで ください。 / 無理をしないでください。"] },
    { type: "ordre", question: "Faites attention aux voitures.", mots: ["くるまに", "きを", "つけて", "ください。"], reponses: ["くるまに きを つけて ください。"] },
    { type: "dictee", audio: "むりを しないで ください。", traduction: "Ne vous surmenez pas.", reponses: ["むりを しないで ください。"] },
  ],
});
