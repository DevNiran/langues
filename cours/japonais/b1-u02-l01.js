Cours.lecon("japonais", {
  id: "b1-u02-l01",
  titre: "Les conditionnels : ば et なら",
  objectifs: ["Former 〜ば", "Réagir avec 〜なら", "Choisir entre les quatre « si »"],
  vocabulaire: [
    { id: "ja.yasukereba", en: "安ければ", rom: "yasukereba", fr: "si c'est bon marché", exemple: { en: "安ければ買います。", rom: "yasukereba kaimasu.", fr: "Si c'est bon marché, j'achète." } },
    { id: "ja.ikeba", en: "行けば", rom: "ikeba", fr: "si on y va", exemple: { en: "行けば分かります。", rom: "ikeba wakarimasu.", fr: "Si tu y vas, tu comprendras." } },
    { id: "ja.nara", en: "なら", rom: "nara", fr: "si c'est (le cas) / s'agissant de", exemple: { en: "京都なら、秋がいいですよ。", rom: "Kyōto nara, aki ga ii desu yo.", fr: "Si c'est Kyoto, l'automne est idéal." } },
    { id: "ja.do-sureba-ii", en: "どうすればいい", rom: "dō sureba ii", fr: "que faut-il faire", exemple: { en: "どうすればいいですか。", rom: "dō sureba ii desu ka.", fr: "Que dois-je faire ?" } },
    { id: "ja.ba-yokatta", en: "〜ばよかった", rom: "ba yokatta", fr: "j'aurais dû", exemple: { en: "もっと勉強すればよかった。", rom: "motto benkyō sureba yokatta.", fr: "J'aurais dû étudier davantage." } },
    { id: "ja.hayakereba-hayai-hodo", en: "早ければ早いほど", rom: "hayakereba hayai hodo", fr: "le plus tôt est le mieux / plus c'est tôt, plus", exemple: { en: "早ければ早いほどいい。", rom: "hayakereba hayai hodo ii.", fr: "Le plus tôt sera le mieux." } },
  ],
  grammaire: `## Former ば
| Type | Règle | Exemple |
|---|---|---|
| groupe 1 | u → **eba** | *行く → 行**けば*** |
| groupe 2 | る → **れば** | *食べ**れば*** |
| する / くる | | *すれば / 来れば* (kureba) |
| adjectif い | い → **ければ** | *高**ければ*** |
| négatif | ない → **なければ** | *行か**なければ*** |

## Les quatre « si »
| Forme | Idée |
|---|---|
| *と* | conséquence automatique |
| *ば* | la condition **suffit** |
| *たら* | une fois que ; passe-partout |
| *なら* | **puisque tu en parles** |

## なら : réagir à l'autre
*— 日本に行くんです。 — 日本**なら**、これを読んで。* — Si tu vas au Japon, lis ceci.
C'est le seul où la suite peut arriver **avant** : *飲む**なら**乗るな。* (nomu nara noru na) — Si tu dois boire, ne prends pas le volant.

## Regret
*〜**ばよかった**(のに)* — si seulement j'avais…`,
  romanisation: {"ければ":"kereba","京都なら":"Kyōto nara","京都と":"Kyōto to","京都れば":"Kyōto reba","どうすればいいですか。":"dō sureba ii desu ka","どうしたらいいですか。":"dō shitara ii desu ka","どうすればいい？":"dō sureba ii","飲めば":"nomeba","飲まば":"nomaba","飲むれば":"nomureba"},
  exercices: [
    { type: "trous", question: "安___買います。", indice: "si c'est (bon marché)", reponses: ["ければ"] },
    { type: "paires", paires: [["安ければ", "si c'est bon marché"], ["行けば", "si on y va"], ["なら", "si c'est (le cas) / s'agissant de"], ["どうすればいい", "que faut-il faire"], ["〜ばよかった", "j'aurais dû"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "On vous parle de Kyoto, vous conseillez :", options: ["京都なら", "京都と", "京都れば"], reponse: "京都なら" },
    { type: "ordre", question: "Si c'est Kyoto, l'automne est idéal.", mots: ["京都なら、", "秋が", "いいですよ。"], reponses: ["京都なら、 秋が いいですよ。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 勉強すればよかった »", options: ["j'aurais dû étudier", "étudier suffit", "j'ai bien étudié"], reponse: "j'aurais dû étudier" },
    { type: "dictee", audio: "どうすればいいですか。", traduction: "Que dois-je faire ?", reponses: ["どうすればいいですか。"] },
    { type: "traduction", sens: "fr-en", question: "Que dois-je faire ?", reponses: ["どうすればいいですか。 / どうしたらいいですか。 / どうすればいい？"] },
    { type: "ecoute", audio: "もっと勉強すればよかった。", traduction: "J'aurais dû étudier davantage.", options: ["もっと勉強すればよかった。", "早ければ早いほどいい。", "安ければ買います。"], reponse: "もっと勉強すればよかった。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "ば de « 飲む »", options: ["飲めば", "飲まば", "飲むれば"], reponse: "飲めば" },
    { type: "ordre", question: "Si c'est bon marché, j'achète.", mots: ["安ければ", "買います。"], reponses: ["安ければ 買います。"] },
    { type: "dictee", audio: "早ければ早いほどいい。", traduction: "Le plus tôt sera le mieux.", reponses: ["早ければ早いほどいい。"] },
  ],
});
