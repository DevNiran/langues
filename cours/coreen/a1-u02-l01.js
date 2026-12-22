Cours.lecon("coreen", {
  id: "a1-u02-l01",
  titre: "Gamsahamnida : la politesse",
  objectifs: ["Remercier et répondre", "S'excuser", "Demander poliment"],
  vocabulaire: [
    { id: "ko.gamsahamnida", en: "감사합니다", rom: "gamsahamnida", fr: "merci", exemple: { en: "정말 감사합니다.", rom: "jeongmal gamsahamnida.", fr: "Merci beaucoup." } },
    { id: "ko.gomawoyo", en: "고마워요", rom: "gomawoyo", fr: "merci (plus familier)", exemple: { en: "도와줘서 고마워요.", rom: "dowajwoseo gomawoyo.", fr: "Merci de m'avoir aidé." } },
    { id: "ko.joesonghamnida", en: "죄송합니다", rom: "joesonghamnida", fr: "je suis désolé(e)", exemple: { en: "늦어서 죄송합니다.", rom: "neujeoseo joesonghamnida.", fr: "Désolé d'être en retard." } },
    { id: "ko.gwaenchanayo", en: "괜찮아요", rom: "gwaenchanayo", fr: "ce n'est pas grave / ça va", note: "Sert aussi à refuser : « non merci, ça ira ».", exemple: { en: "네, 저는 괜찮아요.", rom: "ne, jeoneun gwaenchanayo.", fr: "Oui, moi, ça va." } },
    { id: "ko.jeogiyo", en: "저기요", rom: "jeogiyo", fr: "s'il vous plaît ! (pour appeler)", exemple: { en: "저기요, 물 좀 주세요.", rom: "jeogiyo, mul jom juseyo.", fr: "S'il vous plaît, de l'eau !" } },
    { id: "ko.cheonmaneyo", en: "천만에요", rom: "cheonmaneyo", fr: "de rien", note: "À l'oral, on dit surtout 아니에요.", exemple: { en: "아니에요, 천만에요.", rom: "anieyo, cheonmaneyo.", fr: "Mais non, de rien." } },
  ],
  grammaire: `## Deux pardons
| Mot | Emploi |
|---|---|
| *죄송합니다* (joesonghamnida) | respectueux, à un inconnu, un aîné |
| *미안해요* (mianhaeyo) | plus proche |

## Deux mercis
*감사합니다* (gamsahamnida) est toujours sûr. *고마워요* (gomawoyo) est plus chaleureux.

## 주세요 : donnez-moi
*물 **주세요**.* (mul juseyo) — De l'eau, s'il vous plaît. Ajoutez *좀* (jom, « un peu ») pour adoucir.

## Les gestes
On donne et on reçoit **à deux mains**, ou la main gauche soutenant le bras droit, avec une légère inclinaison.`,
  romanisation: {"저기요":"jeogiyo","죄송해요":"joesonghaeyo","천만에요":"cheonmaneyo","괜찮아요":"gwaenchanayo","주세요":"juseyo","정말 감사합니다.":"jeongmal gamsahamnida","대단히 감사합니다.":"daedanhi gamsahamnida","정말 고마워요.":"jeongmal gomawoyo","물 주세요.":"mul juseyo","물 좀 주세요.":"mul jom juseyo","죄송합니다":"joesonghamnida","미안해요":"mianhaeyo"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous appelez le serveur :", options: ["저기요", "죄송해요", "천만에요"], reponse: "저기요" },
    { type: "paires", paires: [["감사합니다", "merci"], ["고마워요", "merci (plus familier)"], ["죄송합니다", "je suis désolé(e)"], ["괜찮아요", "ce n'est pas grave / ça va"], ["저기요", "s'il vous plaît ! (pour appeler)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelqu'un s'excuse, vous répondez :", options: ["괜찮아요", "주세요", "저기요"], reponse: "괜찮아요" },
    { type: "ordre", question: "Oui, moi, ça va.", mots: ["네,", "저는", "괜찮아요."], reponses: ["네, 저는 괜찮아요."] },
    { type: "traduction", sens: "fr-en", question: "Merci beaucoup.", reponses: ["정말 감사합니다. / 대단히 감사합니다. / 정말 고마워요."] },
    { type: "dictee", audio: "저기요, 물 좀 주세요.", traduction: "S'il vous plaît, de l'eau !", reponses: ["저기요, 물 좀 주세요."] },
    { type: "traduction", sens: "fr-en", question: "De l'eau, s'il vous plaît.", reponses: ["물 주세요. / 물 좀 주세요."] },
    { type: "ecoute", audio: "정말 감사합니다.", traduction: "Merci beaucoup.", options: ["정말 감사합니다.", "도와줘서 고마워요.", "늦어서 죄송합니다."], reponse: "정말 감사합니다." },
    { type: "trous", question: "늦어서 ___.", indice: "désolé", reponses: ["죄송합니다 / 죄송해요 / 미안해요"] },
    { type: "ordre", question: "Désolé d'être en retard.", mots: ["늦어서", "죄송합니다."], reponses: ["늦어서 죄송합니다."] },
    { type: "dictee", audio: "도와줘서 고마워요.", traduction: "Merci de m'avoir aidé.", reponses: ["도와줘서 고마워요."] },
  ],
});
