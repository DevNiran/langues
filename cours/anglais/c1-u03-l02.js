Cours.lecon("anglais", {
  id: "c1-u03-l02",
  titre: "L'argot courant",
  objectifs: ["Comprendre l'anglais des séries et des amis", "Savoir ce qui est risqué", "Repérer l'origine britannique ou américaine"],
  vocabulaire: [
    { id: "en.gutted", en: "gutted", fr: "dégoûté / très déçu", note: "Britannique.", exemple: { en: "I was gutted when we lost.", fr: "J'étais dégoûté quand on a perdu." } },
    { id: "en.knackered", en: "knackered", fr: "crevé", note: "Britannique, familier.", exemple: { en: "I'm absolutely knackered tonight.", fr: "Je suis complètement crevé ce soir." } },
    { id: "en.hang-out", en: "hang out", fr: "traîner / passer du temps", exemple: { en: "We hung out at my place.", fr: "On a traîné chez moi." } },
    { id: "en.awkward", en: "awkward", fr: "gênant / maladroit", exemple: { en: "Well, that was awkward.", fr: "Bon, c'était gênant." } },
    { id: "en.dude", en: "dude", fr: "mec", note: "Surtout américain.", exemple: { en: "Dude, where have you been?", fr: "Mec, t'étais où ?" } },
    { id: "en.quid", en: "quid", fr: "livre (sterling)", note: "Britannique ; invariable.", exemple: { en: "It only cost me ten quid.", fr: "Ça ne m'a coûté que dix livres." } },
    { id: "en.no-worries", en: "no worries", fr: "pas de souci", exemple: { en: "No worries, take your time.", fr: "Pas de souci, prends ton temps." } },
    { id: "en.mess-up", en: "mess up", fr: "tout gâcher / se planter", exemple: { en: "I really messed up the interview.", fr: "Je me suis vraiment planté à l'entretien." } },
  ],
  grammaire: `## Pourquoi l'apprendre ?
Pour **comprendre** d'abord. L'argot vieillit vite et dépend de l'âge, du pays et du groupe : utilisez-le quand vous l'entendez autour de vous.

## Des deux côtés de l'Atlantique
| Sens | Royaume-Uni | États-Unis |
|---|---|---|
| ami, mec | *mate* | *dude*, *buddy* |
| super | *brilliant*, *wicked* | *awesome* |
| crevé | *knackered* | *beat* |
| argent | *quid* (livres) | *bucks* (dollars) |
| merci, salut | *cheers* | *thanks* |

## Raccourcis de l'oral
- *ain't* — am not, is not, have not : très familier, jugé incorrect à l'écrit
- *y'all* — vous tous (sud des États-Unis)
- *dunno* — I don't know
- *'cause* — because

## Par message
*LOL* (mort de rire), *BTW* (au fait), *TBH* (honnêtement), *IMO* (à mon avis), *BRB* (je reviens)

## À éviter
Aucun de ces mots dans un entretien, un devoir ou un e-mail professionnel.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I'm knackered. »", options: ["Je suis crevé.", "Je suis ruiné.", "Je suis fâché."], reponse: "Je suis crevé." },
    { type: "paires", paires: [["gutted", "dégoûté / très déçu"], ["knackered", "crevé"], ["hang out", "traîner / passer du temps"], ["awkward", "gênant / maladroit"], ["dude", "mec"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ten quid »", options: ["dix livres", "dix dollars", "dix amis"], reponse: "dix livres" },
    { type: "ordre", question: "J'étais dégoûté quand on a perdu.", mots: ["I", "was", "gutted", "when", "we", "lost."], reponses: ["I was gutted when we lost."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« BTW »", options: ["by the way", "be there Wednesday", "back to work"], reponse: "by the way" },
    { type: "dictee", audio: "I'm absolutely knackered tonight.", traduction: "Je suis complètement crevé ce soir.", reponses: ["I'm absolutely knackered tonight. / I am absolutely knackered tonight."] },
    { type: "trous", question: "We ___ out at my place last night.", indice: "a traîné", reponses: ["hung"] },
    { type: "ecoute", audio: "We hung out at my place.", traduction: "On a traîné chez moi.", options: ["We hung out at my place.", "Well, that was awkward.", "Dude, where have you been?"], reponse: "We hung out at my place." },
    { type: "trous", question: "« dunno » = I don't ___", indice: "mot complet", reponses: ["know"] },
    { type: "ordre", question: "Je me suis vraiment planté à l'entretien.", mots: ["I", "really", "messed", "up", "the", "interview."], reponses: ["I really messed up the interview."] },
    { type: "traduction", sens: "fr-en", question: "Pas de souci, prends ton temps.", reponses: ["No worries, take your time. / No problem, take your time."] },
    { type: "dictee", audio: "No worries, take your time.", traduction: "Pas de souci, prends ton temps.", reponses: ["No worries, take your time."] },
  ],
});
