Cours.lecon("japonais", {
  id: "c1-u07-l01",
  titre: "Texte : parler deux langues",
  objectifs: ["Lire un texte de niveau journal", "Repérer les tournures écrites", "Défendre une idée"],
  vocabulaire: [
    { id: "ja.hattatsu", en: "発達", rom: "hattatsu", fr: "développement", exemple: { en: "子供の発達を助ける。", rom: "kodomo no hattatsu o tasukeru.", fr: "Cela aide le développement de l'enfant." } },
    { id: "ja.samatageru", en: "妨げる", rom: "samatageru", fr: "entraver", exemple: { en: "騒音は集中を妨げる。", rom: "sōon wa shūchū o samatageru.", fr: "Le bruit entrave la concentration." } },
    { id: "ja.kenkyusha", en: "研究者", rom: "kenkyūsha", fr: "chercheur", exemple: { en: "研究者は反対のことを言う。", rom: "kenkyūsha wa hantai no koto o iu.", fr: "Les chercheurs disent le contraire." } },
    { id: "ja.muishiki", en: "無意識", rom: "muishiki", fr: "inconscient", exemple: { en: "無意識のうちに選んでいる。", rom: "muishiki no uchi ni erande iru.", fr: "On choisit inconsciemment." } },
    { id: "ja.gokai", en: "誤解", rom: "gokai", fr: "malentendu", exemple: { en: "それはよくある誤解だ。", rom: "sore wa yoku aru gokai da.", fr: "C'est un malentendu fréquent." } },
    { id: "ja.shiten", en: "視点", rom: "shiten", fr: "point de vue", exemple: { en: "別の視点から考える。", rom: "betsu no shiten kara kangaeru.", fr: "Réfléchir d'un autre point de vue." } },
  ],
  grammaire: `## Le texte
*長い間、二つの言語を話すことは子供の発達を妨げると考えられてきた。* *しかし、現在の研究者たちは、むしろその逆だと主張している。*

*二つの言語を話す人は、無意識のうちに絶えず言葉を選んでいる。* *このような訓練は集中力を高めるという。*

*とはいえ、大げさに考えるべきではない。* *二つの言語を知っていても、頭がよくなるわけではない。* *ただ、もう一つの扉が開かれるだけである。*

*子供のうちに始めなければ流暢に話せるようにならないというのも、よくある誤解だ。* *実際には、その言語をどれだけ頻繁に使うかにかかっている。*

*別の言語を話すということは、単に言葉を置き換えることではなく、世界を別の視点から見ることなのである。*

## La traduction
On a longtemps considéré que parler deux langues entravait le développement de l'enfant. Mais les chercheurs actuels soutiennent plutôt l'inverse. Ceux qui parlent deux langues choisissent sans cesse leurs mots, inconsciemment. Un tel entraînement améliorerait la concentration. Cela dit, il ne faut pas exagérer. Connaître deux langues ne rend pas plus intelligent : une autre porte s'ouvre, voilà tout. Qu'on ne puisse parler couramment sans commencer enfant est aussi un malentendu fréquent. En réalité, tout dépend de la fréquence à laquelle on emploie la langue. Parler une autre langue, ce n'est pas simplement remplacer des mots, c'est voir le monde d'un autre point de vue.

## À repérer
- *〜と考えられて**きた*** — on a considéré jusqu'ici que
- *むしろその逆だ* (mushiro sono gyaku da) — c'est plutôt l'inverse
- *〜**という*** en fin de phrase — dit-on, paraît-il
- *とはいえ* (to wa ie) — cela dit
- *〜に**かかっている*** (ni kakatte iru) — dépendre de
- *Aでは**なく**、B* — non pas A, mais B`,
  romanisation: {"発達を妨げる":"hattatsu o samatageru","集中力を高める":"shūchūryoku o takameru","頭がよくなる":"atama ga yoku naru","ない":"nai","それはよくある誤解だ。":"sore wa yoku aru gokai da.","それはよくある誤解です。":"sore wa yoku aru gokai desu.","よくある誤解だ。":"yoku aru gokai da."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "昔はどう考えられていましたか。", options: ["発達を妨げる", "集中力を高める", "頭がよくなる"], reponse: "発達を妨げる" },
    { type: "paires", paires: [["発達", "développement"], ["妨げる", "entraver"], ["研究者", "chercheur"], ["無意識", "inconscient"], ["誤解", "malentendu"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Selon le texte, un adulte peut-il parler couramment ?", options: ["Oui, s'il emploie souvent la langue.", "Non, il faut commencer enfant.", "Oui, s'il est très intelligent."], reponse: "Oui, s'il emploie souvent la langue." },
    { type: "ordre", question: "Cela aide le développement de l'enfant.", mots: ["子供", "の", "発達", "を", "助ける。"], reponses: ["子供 の 発達 を 助ける。"] },
    { type: "trous", question: "頭がよくなるわけでは___。", indice: "cela ne veut pas dire que", reponses: ["ない"] },
    { type: "dictee", audio: "騒音は集中を妨げる。", traduction: "Le bruit entrave la concentration.", reponses: ["騒音は集中を妨げる。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 集中力を高めるという » : le という final veut dire", options: ["paraît-il", "s'appelle", "c'est-à-dire"], reponse: "paraît-il" },
    { type: "ecoute", audio: "研究者は反対のことを言う。", traduction: "Les chercheurs disent le contraire.", options: ["研究者は反対のことを言う。", "無意識のうちに選んでいる。", "それはよくある誤解だ。"], reponse: "研究者は反対のことを言う。" },
    { type: "traduction", sens: "fr-en", question: "C'est un malentendu fréquent.", reponses: ["それはよくある誤解だ。 / それはよくある誤解です。 / よくある誤解だ。"] },
    { type: "ordre", question: "Réfléchir d'un autre point de vue.", mots: ["別", "の", "視点", "から", "考える。"], reponses: ["別 の 視点 から 考える。"] },
    { type: "dictee", audio: "それはよくある誤解だ。", traduction: "C'est un malentendu fréquent.", reponses: ["それはよくある誤解だ。"] },
  ],
});
