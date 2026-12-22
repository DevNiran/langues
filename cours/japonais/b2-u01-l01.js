Cours.lecon("japonais", {
  id: "b2-u01-l01",
  titre: "Le keigo au travail",
  objectifs: ["Répondre au téléphone", "Parler de sa société", "Formuler une demande professionnelle"],
  vocabulaire: [
    { id: "ja.osewa-ni-natte-orimasu", en: "お世話になっております", rom: "osewa ni natte orimasu", fr: "merci de votre collaboration (formule d'ouverture)", exemple: { en: "いつもお世話になっております。", rom: "itsumo osewa ni natte orimasu.", fr: "Merci pour votre collaboration constante." } },
    { id: "ja.heisha", en: "弊社", rom: "heisha", fr: "notre société (humble)", exemple: { en: "弊社の製品をご紹介します。", rom: "heisha no seihin o goshōkai shimasu.", fr: "Je vous présente les produits de notre société." } },
    { id: "ja.onsha", en: "御社", rom: "onsha", fr: "votre société (respectueux, oral)", note: "À l'écrit : 貴社 (kisha).", exemple: { en: "御社のご意見を伺いたいです。", rom: "onsha no goiken o ukagaitai desu.", fr: "J'aimerais connaître l'avis de votre société." } },
    { id: "ja.seki-o-hazushite-orimasu", en: "席を外しております", rom: "seki o hazushite orimasu", fr: "être absent de son bureau", exemple: { en: "田中は席を外しております。", rom: "Tanaka wa seki o hazushite orimasu.", fr: "Tanaka n'est pas à son bureau." } },
    { id: "ja.kashikomarimashita", en: "かしこまりました", rom: "kashikomarimashita", fr: "bien entendu / c'est noté", exemple: { en: "かしこまりました。すぐお調べします。", rom: "kashikomarimashita. sugu oshirabe shimasu.", fr: "Bien entendu. Je vérifie tout de suite." } },
    { id: "ja.osore-irimasu-ga", en: "恐れ入りますが", rom: "osore irimasu ga", fr: "excusez-moi de vous déranger, mais", exemple: { en: "恐れ入りますが、お名前をお願いします。", rom: "osore irimasu ga, onamae o onegai shimasu.", fr: "Excusez-moi, puis-je avoir votre nom ?" } },
  ],
  grammaire: `## Dedans, dehors (uchi / soto)
Devant un **client**, même le patron de **ma** société fait partie de « nous » : on le désigne **sans さん** et avec modestie.
- entre collègues : *社長は**いらっしゃいます**。*
- à un client : *社長の山田は**おります**。*

## Au téléphone
| Étape | Phrase |
|---|---|
| décrocher | *はい、〇〇社でございます。* (… de gozaimasu) |
| saluer | *いつもお世話になっております。* |
| passer | *少々お待ちくださいませ。* |
| absent | *あいにく席を外しております。* |
| raccrocher | *失礼いたします。* (shitsurei itashimasu) |

## Demander avec des coussins
*恐れ入りますが* / *お手数ですが* (otesū desu ga) + *〜ていただけますでしょうか* (te itadakemasu deshō ka)

## Éviter le double keigo
*おっしゃられる* ✘ → *おっしゃる* ✔`,
  romanisation: {"弊社":"heisha","御社":"onsha","貴社":"kisha","田中":"Tanaka","田中さん":"Tanaka-san","田中様":"Tanaka-sama","かしこまりました":"kashikomarimashita","うん、いいよ":"un, ii yo","ご苦労さま":"gokurōsama","世話":"sewa","田中は席を外しております。":"Tanaka wa seki o hazushite orimasu"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Notre société », devant un client", options: ["弊社", "御社", "貴社"], reponse: "弊社" },
    { type: "paires", paires: [["お世話になっております", "merci de votre collaboration (formule d'ouverture)"], ["弊社", "notre société (humble)"], ["御社", "votre société (respectueux, oral)"], ["席を外しております", "être absent de son bureau"], ["かしこまりました", "bien entendu / c'est noté"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À un client, votre collègue Tanaka est", options: ["田中", "田中さん", "田中様"], reponse: "田中" },
    { type: "ordre", question: "Merci pour votre collaboration constante.", mots: ["いつも", "お世話に", "なっております。"], reponses: ["いつも お世話に なっております。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Accepter une demande d'un client :", options: ["かしこまりました", "うん、いいよ", "ご苦労さま"], reponse: "かしこまりました" },
    { type: "dictee", audio: "弊社の製品をご紹介します。", traduction: "Je vous présente les produits de notre société.", reponses: ["弊社の製品をご紹介します。"] },
    { type: "trous", question: "いつもお___になっております。", indice: "collaboration", reponses: ["世話 / せわ"] },
    { type: "ecoute", audio: "御社のご意見を伺いたいです。", traduction: "J'aimerais connaître l'avis de votre société.", options: ["御社のご意見を伺いたいです。", "田中は席を外しております。", "かしこまりました。すぐお調べします。"], reponse: "御社のご意見を伺いたいです。" },
    { type: "traduction", sens: "fr-en", question: "Tanaka n'est pas à son bureau.", reponses: ["田中は席を外しております。 / たなかは せきを はずしております"] },
    { type: "ordre", question: "Excusez-moi, puis-je avoir votre nom ?", mots: ["恐れ入りますが、", "お名前を", "お願いします。"], reponses: ["恐れ入りますが、 お名前を お願いします。"] },
    { type: "dictee", audio: "かしこまりました。すぐお調べします。", traduction: "Bien entendu. Je vérifie tout de suite.", reponses: ["かしこまりました。すぐお調べします。"] },
  ],
});
