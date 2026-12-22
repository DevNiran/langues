Cours.lecon("japonais", {
  id: "a1-u07-l03",
  titre: "Les particules を, に, で, へ",
  objectifs: ["Marquer l'objet avec を", "Distinguer に et で", "Construire une phrase complète"],
  vocabulaire: [
    { id: "ja.o", en: "を", rom: "o", fr: "(marque l'objet)", note: "Se prononce « o ».", exemple: { en: "みずを のみます。", rom: "mizu o nomimasu.", fr: "Je bois de l'eau." } },
    { id: "ja.ni", en: "に", rom: "ni", fr: "à (but, heure)", exemple: { en: "しちじに おきます。", rom: "shichiji ni okimasu.", fr: "Je me lève à sept heures." } },
    { id: "ja.de", en: "で", rom: "de", fr: "à / en / avec (lieu d'action, moyen)", exemple: { en: "でんしゃで いきます。", rom: "densha de ikimasu.", fr: "J'y vais en train." } },
    { id: "ja.to", en: "と", rom: "to", fr: "avec / et", exemple: { en: "ともだちと はなします。", rom: "tomodachi to hanashimasu.", fr: "Je parle avec un ami." } },
    { id: "ja.uchi", en: "うち", rom: "uchi", fr: "chez moi / maison", exemple: { en: "うちで えいがを みます。", rom: "uchi de eiga o mimasu.", fr: "Je regarde un film à la maison." } },
    { id: "ja.hashi", en: "はし", rom: "hashi", fr: "baguettes", exemple: { en: "はしで たべます。", rom: "hashi de tabemasu.", fr: "Je mange avec des baguettes." } },
  ],
  grammaire: `## La particule vient après le mot
| Particule | Rôle | Exemple |
|---|---|---|
| *は* wa | thème | *わたし**は*** |
| *を* o | objet | *すし**を** たべます* |
| *に* ni | destination, heure précise, où l'on **est** | *とうきょう**に** いきます* |
| *へ* e | direction | *とうきょう**へ** いきます* |
| *で* de | où l'on **agit**, moyen | *いえ**で** たべます* |
| *と* to | avec, et | *はは**と*** |
| *から / まで* | de / jusqu'à | *9じ**から** 5じ**まで*** |

## に ou で ?
- être quelque part : *いえ**に** います。* (ie ni imasu)
- faire quelque chose quelque part : *いえ**で** ねます。* (ie de nemasu)

## L'heure
avec *に* : *しちじ**に**, にちようび**に***. **Sans** *に* : *きのう, きょう, あした, まいにち*.`,
  romanisation: {"を":"o","で":"de","に":"ni","みずを のみます。":"mizu o nomimasu","とうきょうに いきます。":"Tōkyō ni ikimasu","とうきょうで いきます。":"Tōkyō de ikimasu","とうきょうを いきます。":"Tōkyō o ikimasu"},
  exercices: [
    { type: "trous", question: "すし___ たべます。", indice: "(objet)", reponses: ["を"] },
    { type: "paires", paires: [["を", "(marque l'objet)"], ["に", "à (but, heure)"], ["で", "à / en / avec (lieu d'action, moyen)"], ["と", "avec / et"], ["うち", "chez moi / maison"]] },
    { type: "trous", question: "バス___ いきます。", indice: "en", reponses: ["で"] },
    { type: "ordre", question: "Je regarde un film à la maison.", mots: ["うちで", "えいがを", "みます。"], reponses: ["うちで えいがを みます。"] },
    { type: "trous", question: "しちじ___ おきます。", indice: "à", reponses: ["に"] },
    { type: "dictee", audio: "みずを のみます。", traduction: "Je bois de l'eau.", reponses: ["みずを のみます。"] },
    { type: "trous", question: "レストラン___ たべます。", indice: "à (lieu d'action)", reponses: ["で"] },
    { type: "ecoute", audio: "しちじに おきます。", traduction: "Je me lève à sept heures.", options: ["しちじに おきます。", "でんしゃで いきます。", "ともだちと はなします。"], reponse: "しちじに おきます。" },
    { type: "traduction", sens: "fr-en", question: "Je bois de l'eau.", reponses: ["みずを のみます。 / 水を飲みます"] },
    { type: "ordre", question: "Je parle avec un ami.", mots: ["ともだちと", "はなします。"], reponses: ["ともだちと はなします。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je vais à Tokyo. »", options: ["とうきょうに いきます。", "とうきょうで いきます。", "とうきょうを いきます。"], reponse: "とうきょうに いきます。" },
    { type: "dictee", audio: "でんしゃで いきます。", traduction: "J'y vais en train.", reponses: ["でんしゃで いきます。"] },
  ],
});
