Cours.lecon("japonais", {
  id: "a2-u01-l01",
  titre: "Forme du dictionnaire",
  objectifs: ["Trouver la forme du dictionnaire", "Reconnaître les trois groupes", "Parler entre amis"],
  vocabulaire: [
    { id: "ja.taberu", en: "たべる", rom: "taberu", fr: "manger (forme neutre)", exemple: { en: "なに たべる？", rom: "nani taberu?", fr: "Tu manges quoi ?" } },
    { id: "ja.iku", en: "いく", rom: "iku", fr: "aller (forme neutre)", exemple: { en: "あした いく？", rom: "ashita iku?", fr: "Tu y vas demain ?" } },
    { id: "ja.nomu", en: "のむ", rom: "nomu", fr: "boire (forme neutre)", exemple: { en: "コーヒー、 のむ？", rom: "kōhī, nomu?", fr: "Tu bois un café ?" } },
    { id: "ja.suru", en: "する", rom: "suru", fr: "faire (forme neutre)", exemple: { en: "きょう なに する？", rom: "kyō nani suru?", fr: "On fait quoi aujourd'hui ?" } },
    { id: "ja.kuru", en: "くる", rom: "kuru", fr: "venir", exemple: { en: "ともだちが くる。", rom: "tomodachi ga kuru.", fr: "Un ami vient." } },
    { id: "ja.un", en: "うん", rom: "un", fr: "ouais / oui (familier)", note: "Non familier : ううん (uun).", exemple: { en: "うん、 いく。", rom: "un, iku.", fr: "Ouais, j'y vais." } },
  ],
  grammaire: `## Deux politesses pour chaque verbe
| Poli | Neutre |
|---|---|
| *たべ**ます*** | *たべ**る*** |
| *いき**ます*** | *い**く*** |

La forme neutre est celle du **dictionnaire**. On l'emploie avec les amis et la famille.

## Les trois groupes
| Groupe | De -ます au dictionnaire | Exemple |
|---|---|---|
| **2** | *ます → る* | *たべます → たべ**る*** |
| **1** | son **i → u** | *の**み**ます → の**む*** , *い**き**ます → い**く*** |
| **3** | à part | *します → **する***, *きます → **くる*** |

## Entre amis
- *か* disparaît, la voix monte : *いく？*
- les particules sautent : *なに たべる？*
- *です* tombe : *がくせい？ — うん、がくせい。*

## Avec qui ?
Jamais avec un inconnu, un aîné ou un professeur sans y être invité.`,
  romanisation: {"のむ":"nomu","のみる":"nomiru","のる":"noru","する":"suru","しる":"shiru","すむ":"sumu","たべる":"taberu","あした いく？":"ashita iku?","いきますか":"ikimasu ka","いく？":"iku?","うん":"un"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "forme neutre de « のみます »", options: ["のむ", "のみる", "のる"], reponse: "のむ" },
    { type: "paires", paires: [["たべる", "manger (forme neutre)"], ["いく", "aller (forme neutre)"], ["のむ", "boire (forme neutre)"], ["する", "faire (forme neutre)"], ["くる", "venir"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "forme neutre de « します »", options: ["する", "しる", "すむ"], reponse: "する" },
    { type: "ordre", question: "On fait quoi aujourd'hui ?", mots: ["きょう", "なに", "する？"], reponses: ["きょう なに する？"] },
    { type: "trous", question: "なに ___？(たべます, entre amis)", indice: "manges", reponses: ["たべる / 食べる"] },
    { type: "dictee", audio: "なに たべる？", traduction: "Tu manges quoi ?", reponses: ["なに たべる？"] },
    { type: "traduction", sens: "fr-en", question: "Tu y vas demain ? (entre amis)", reponses: ["あした いく？ / 明日行く？"] },
    { type: "ecoute", audio: "あした いく？", traduction: "Tu y vas demain ?", options: ["あした いく？", "コーヒー、 のむ？", "ともだちが くる。"], reponse: "あした いく？" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À votre professeur, dites", options: ["いきますか", "いく？", "うん"], reponse: "いきますか" },
    { type: "ordre", question: "Un ami vient.", mots: ["ともだちが", "くる。"], reponses: ["ともだちが くる。"] },
    { type: "dictee", audio: "コーヒー、 のむ？", traduction: "Tu bois un café ?", reponses: ["コーヒー、 のむ？"] },
  ],
});
