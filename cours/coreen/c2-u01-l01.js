Cours.lecon("coreen", {
  id: "c2-u01-l01",
  titre: "L'implicite : le nunchi",
  objectifs: ["Sentir la situation", "Comprendre un refus voilé", "Goûter l'humour coréen"],
  vocabulaire: [
    { id: "ko.nunchi", en: "눈치", rom: "nunchi", fr: "sens de la situation / tact", exemple: { en: "눈치가 빠른 사람이에요.", rom: "nunchiga ppareun saramieyo.", fr: "C'est quelqu'un qui sent vite les choses." } },
    { id: "ko.jeong", en: "정", rom: "jeong", fr: "attachement / affection", exemple: { en: "정이 많이 들었어요.", rom: "jeongi mani deureosseoyo.", fr: "Je m'y suis beaucoup attaché." } },
    { id: "ko.chemyeon", en: "체면", rom: "chemyeon", fr: "la face / l'honneur", exemple: { en: "체면 때문에 말을 못 했어요.", rom: "chemyeon ttaemune mareul mot haesseoyo.", fr: "Je n'ai rien pu dire, pour ne pas perdre la face." } },
    { id: "ko.eonje-bap-hanbeon-meokja", en: "언제 밥 한번 먹자", rom: "eonje bap hanbeon meokja", fr: "on se fait une bouffe un de ces jours", note: "Formule d'au revoir, pas une vraie invitation.", exemple: { en: "그래, 언제 밥 한번 먹자.", rom: "geurae, eonje bap hanbeon meokja.", fr: "Oui, on se fait un repas un de ces jours." } },
    { id: "ko.saenggakae-bolgeyo", en: "생각해 볼게요", rom: "saenggakae bolgeyo", fr: "je vais y réfléchir", note: "Souvent un non.", exemple: { en: "네, 한번 생각해 볼게요.", rom: "ne, hanbeon saenggakae bolgeyo.", fr: "Oui, je vais y réfléchir." } },
    { id: "ko.ajae-gaegeu", en: "아재 개그", rom: "ajae gaegeu", fr: "blague de papa", exemple: { en: "또 아재 개그예요?", rom: "tto ajae gaegeuyeyo?", fr: "Encore une blague de papa ?" } },
  ],
  grammaire: `## Le nunchi
« Mesurer avec les yeux » : deviner l'humeur, le rang, ce qu'on attend de vous, **sans qu'on le dise**.
| | |
|---|---|
| *눈치가 빠르다* | comprendre vite |
| *눈치가 없다* | mettre les pieds dans le plat |
| *눈치를 보다* | surveiller les réactions des autres |

## Entre les lignes
| On dit | On veut dire |
|---|---|
| *언제 밥 한번 먹자.* | au revoir, à bientôt |
| *생각해 볼게요.* | sans doute non |
| *좀 어려울 것 같아요.* | non |
| *밥 먹었어?* | comment vas-tu ? |

## Refuser puis accepter
Devant un cadeau, on refuse souvent **une ou deux fois** avant d'accepter.

## L'humour
Jeux de mots sur les sons : *세상에서 가장 뜨거운 과일은? — **천도**복숭아!* « Le fruit le plus chaud du monde ? — La nectarine » : *천도* sonne comme « mille degrés ».`,
  romanisation: {"정":"jeong","생각해 볼게요.":"saenggakae bolgeyo","한번 생각해 볼게요.":"hanbeon saenggakae bolgeyo","생각해 보겠습니다.":"saenggakae bogesseumnida"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 좀 어려울 것 같아요. »", options: ["un refus poli", "un examen difficile", "une demande d'aide"], reponse: "un refus poli" },
    { type: "paires", paires: [["눈치", "sens de la situation / tact"], ["정", "attachement / affection"], ["체면", "la face / l'honneur"], ["언제 밥 한번 먹자", "on se fait une bouffe un de ces jours"], ["생각해 볼게요", "je vais y réfléchir"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 언제 밥 한번 먹자. »", options: ["une façon de dire au revoir", "un rendez-vous précis", "une question sur l'heure"], reponse: "une façon de dire au revoir" },
    { type: "ordre", question: "C'est quelqu'un qui sent vite les choses.", mots: ["눈치가", "빠른", "사람이에요."], reponses: ["눈치가 빠른 사람이에요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 눈치가 없다 »", options: ["manquer de tact", "être aveugle", "être rapide"], reponse: "manquer de tact" },
    { type: "dictee", audio: "정이 많이 들었어요.", traduction: "Je m'y suis beaucoup attaché.", reponses: ["정이 많이 들었어요."] },
    { type: "trous", question: "___이 많이 들었어요.", indice: "attachement", reponses: ["정"] },
    { type: "ecoute", audio: "체면 때문에 말을 못 했어요.", traduction: "Je n'ai rien pu dire, pour ne pas perdre la face.", options: ["체면 때문에 말을 못 했어요.", "그래, 언제 밥 한번 먹자.", "네, 한번 생각해 볼게요."], reponse: "체면 때문에 말을 못 했어요." },
    { type: "traduction", sens: "fr-en", question: "Je vais y réfléchir.", reponses: ["생각해 볼게요. / 한번 생각해 볼게요. / 생각해 보겠습니다."] },
    { type: "ordre", question: "Encore une blague de papa ?", mots: ["또", "아재", "개그예요?"], reponses: ["또 아재 개그예요?"] },
    { type: "dictee", audio: "네, 한번 생각해 볼게요.", traduction: "Oui, je vais y réfléchir.", reponses: ["네, 한번 생각해 볼게요."] },
  ],
});
