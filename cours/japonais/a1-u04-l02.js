Cours.lecon("japonais", {
  id: "a1-u04-l02",
  titre: "La particule no",
  objectifs: ["Dire à qui est un objet", "Relier deux noms", "Demander だれの"],
  vocabulaire: [
    { id: "ja.no", en: "の", rom: "no", fr: "de (possession, lien)", exemple: { en: "わたしの かばんです。", rom: "watashi no kaban desu.", fr: "C'est mon sac." } },
    { id: "ja.dare-no", en: "だれの", rom: "dare no", fr: "à qui", exemple: { en: "これは だれの かさですか。", rom: "kore wa dare no kasa desu ka.", fr: "À qui est ce parapluie ?" } },
    { id: "ja.tomodachi", en: "ともだち", rom: "tomodachi", fr: "ami(e)", exemple: { en: "ともだちの いえに いきます。", rom: "tomodachi no ie ni ikimasu.", fr: "Je vais chez un ami." } },
    { id: "ja.kaban", en: "かばん", rom: "kaban", fr: "sac", exemple: { en: "かばんは つくえの うえです。", rom: "kaban wa tsukue no ue desu.", fr: "Le sac est sur le bureau." } },
    { id: "ja.namae", en: "なまえ", rom: "namae", fr: "nom / prénom", exemple: { en: "おなまえは なんですか。", rom: "onamae wa nan desu ka.", fr: "Comment vous appelez-vous ?" } },
    { id: "ja.kuruma", en: "くるま", rom: "kuruma", fr: "voiture", exemple: { en: "ちちの くるまは しろいです。", rom: "chichi no kuruma wa shiroi desu.", fr: "La voiture de mon père est blanche." } },
  ],
  grammaire: `## L'ordre est inversé
| Japonais | Français |
|---|---|
| *わたし **の** ほん* | **mon** livre |
| *たなかさん **の** くるま* | la voiture **de** Tanaka |
| *にほんご **の** せんせい* | un professeur **de** japonais |

Ce qui **précise** passe **avant**. Comme l'anglais *'s*.

## On peut enchaîner
*わたしの ともだちの くるま* (watashi no tomodachi no kuruma) — la voiture de mon ami

## Sans répéter le nom
*これは わたし**の**です。* (watashi no desu) — C'est **le mien**.`,
  romanisation: {"の":"no","だれの":"dare no","わたしの かばんです。":"watashi no kaban desu","これは わたしの かばんです。":"kore wa watashi no kaban desu","ともだちの くるま":"tomodachi no kuruma","くるまの ともだち":"kuruma no tomodachi","ともだちは くるま":"tomodachi wa kuruma","これは わたしのです。":"kore wa watashi no desu"},
  exercices: [
    { type: "trous", question: "わたし___ ほんです。", indice: "(possession)", reponses: ["の"] },
    { type: "paires", paires: [["の", "de (possession, lien)"], ["だれの", "à qui"], ["ともだち", "ami(e)"], ["かばん", "sac"], ["なまえ", "nom / prénom"]] },
    { type: "trous", question: "これは ___ かさですか。", indice: "à qui", reponses: ["だれの / 誰の"] },
    { type: "ordre", question: "À qui est ce parapluie ?", mots: ["これは", "だれの", "かさですか。"], reponses: ["これは だれの かさですか。"] },
    { type: "traduction", sens: "fr-en", question: "C'est mon sac.", reponses: ["わたしの かばんです。 / 私のかばんです / これは わたしの かばんです。 / これは私のかばんです"] },
    { type: "dictee", audio: "ともだちの いえに いきます。", traduction: "Je vais chez un ami.", reponses: ["ともだちの いえに いきます。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« la voiture de mon ami »", options: ["ともだちの くるま", "くるまの ともだち", "ともだちは くるま"], reponse: "ともだちの くるま" },
    { type: "ecoute", audio: "かばんは つくえの うえです。", traduction: "Le sac est sur le bureau.", options: ["かばんは つくえの うえです。", "ちちの くるまは しろいです。", "わたしの かばんです。"], reponse: "かばんは つくえの うえです。" },
    { type: "traduction", sens: "en-fr", question: "これは わたしのです。", reponses: ["C'est le mien. / C'est la mienne. / C'est à moi."] },
    { type: "ordre", question: "C'est mon sac.", mots: ["わたしの", "かばんです。"], reponses: ["わたしの かばんです。"] },
    { type: "dictee", audio: "ちちの くるまは しろいです。", traduction: "La voiture de mon père est blanche.", reponses: ["ちちの くるまは しろいです。"] },
  ],
});
