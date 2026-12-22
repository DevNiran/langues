Cours.lecon("italien", {
  id: "a1-u12-l02",
  titre: "Mi, ti, gli, le",
  objectifs: ["Dire à qui", "Distinguer gli et le", "Employer les verbes de communication"],
  vocabulaire: [
    { id: "it.mi", en: "mi", fr: "me / à moi", exemple: { en: "Mi dai il tuo indirizzo?", fr: "Tu me donnes ton adresse ?" } },
    { id: "it.ti", en: "ti", fr: "te / à toi", exemple: { en: "Ti scrivo domani.", fr: "Je t'écris demain." } },
    { id: "it.gli", en: "gli", fr: "lui (homme) / leur", exemple: { en: "Gli telefono stasera.", fr: "Je lui téléphone ce soir." } },
    { id: "it.le-a1-u12-l02", en: "le", fr: "lui (femme)", exemple: { en: "Le compro dei fiori.", fr: "Je lui achète des fleurs." } },
    { id: "it.ci", en: "ci", fr: "nous / à nous", exemple: { en: "Ci racconta una storia.", fr: "Il nous raconte une histoire." } },
    { id: "it.dare", en: "dare", fr: "donner", exemple: { en: "Vi do una mano.", fr: "Je vous donne un coup de main." } },
  ],
  grammaire: `## À qui ?
| | |
|---|---|
| *mi* | à moi |
| *ti* | à toi |
| *gli* | à lui |
| *le* | à elle |
| *Le* | à vous (poli) |
| *ci* | à nous |
| *vi* | à vous |
| *gli* | à eux, à elles |

## Le et le
- *Le vedo.* — Je **les** vois. (direct)
- *Le parlo.* — Je **lui** parle, à elle. (indirect)

## Dare
*do, dai, dà, diamo, date, danno*

## Verbes suivis de « à »
*telefonare a, scrivere a, chiedere a, rispondere a, dire a*`,
  exercices: [
    { type: "trous", question: "(a Marco) ___ telefono stasera.", indice: "lui", reponses: ["Gli"] },
    { type: "paires", paires: [["mi", "me / à moi"], ["ti", "te / à toi"], ["gli", "lui (homme) / leur"], ["le", "lui (femme)"], ["ci", "nous / à nous"]] },
    { type: "trous", question: "(ad Anna) ___ scrivo una lettera.", indice: "lui", reponses: ["Le"] },
    { type: "ordre", question: "Tu me donnes ton adresse ?", mots: ["Mi", "dai", "il", "tuo", "indirizzo?"], reponses: ["Mi dai il tuo indirizzo?"] },
    { type: "traduction", sens: "fr-en", question: "Tu me donnes ton numéro ?", reponses: ["Mi dai il tuo numero?"] },
    { type: "dictee", audio: "Ti scrivo domani.", traduction: "Je t'écris demain.", reponses: ["Ti scrivo domani."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je leur parle. »", options: ["Gli parlo.", "Li parlo.", "Loro parlo."], reponse: "Gli parlo." },
    { type: "ecoute", audio: "Gli telefono stasera.", traduction: "Je lui téléphone ce soir.", options: ["Gli telefono stasera.", "Le compro dei fiori.", "Ci racconta una storia."], reponse: "Gli telefono stasera." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Le parlo. » =", options: ["Je lui parle (à elle).", "Je les parle.", "Il lui parle."], reponse: "Je lui parle (à elle)." },
    { type: "ordre", question: "Je vous donne un coup de main.", mots: ["Vi", "do", "una", "mano."], reponses: ["Vi do una mano."] },
    { type: "dictee", audio: "Ci racconta una storia.", traduction: "Il nous raconte une histoire.", reponses: ["Ci racconta una storia."] },
  ],
});
