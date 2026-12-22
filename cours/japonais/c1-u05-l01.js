Cours.lecon("japonais", {
  id: "c1-u05-l01",
  titre: "Courriels et lettres",
  objectifs: ["Ouvrir et fermer un courriel", "Formuler une demande écrite", "Suivre l'usage des saisons"],
  vocabulaire: [
    { id: "ja.haikei", en: "拝啓", rom: "haikei", fr: "Madame, Monsieur (ouverture de lettre)", exemple: { en: "拝啓桜の季節となりました。", rom: "haikei sakura no kisetsu to narimashita.", fr: "Madame, Monsieur, voici la saison des cerisiers." } },
    { id: "ja.keigu", en: "敬具", rom: "keigu", fr: "salutations distinguées", exemple: { en: "手紙は「敬具」で終わる。", rom: "tegami wa \"keigu\" de owaru.", fr: "La lettre se termine par « keigu »." } },
    { id: "ja.kenmei", en: "件名", rom: "kenmei", fr: "objet (d'un courriel)", exemple: { en: "件名を必ず書いてください。", rom: "kenmei o kanarazu kaite kudasai.", fr: "Indiquez toujours l'objet." } },
    { id: "ja.tenpu", en: "添付", rom: "tenpu", fr: "pièce jointe", exemple: { en: "資料を添付いたします。", rom: "shiryō o tenpu itashimasu.", fr: "Je joins le document." } },
    { id: "ja.gokakunin-kudasai", en: "ご確認ください", rom: "gokakunin kudasai", fr: "merci de vérifier", exemple: { en: "添付をご確認ください。", rom: "tenpu o gokakunin kudasai.", fr: "Merci de consulter la pièce jointe." } },
    { id: "ja.yoroshiku-onegai-itashimasu", en: "よろしくお願いいたします", rom: "yoroshiku onegai itashimasu", fr: "cordialement (formule de fin)", exemple: { en: "何卒よろしくお願いいたします。", rom: "nanitozo yoroshiku onegai itashimasu.", fr: "Je vous en remercie par avance." } },
  ],
  grammaire: `## Un courriel type
| Partie | Exemple |
|---|---|
| destinataire | *〇〇株式会社 田中**様*** |
| salutation | *いつもお世話になっております。* |
| qui je suis | *△△社のデュポンです。* |
| sujet | *〜の件でご連絡いたしました。* (no ken de gorenraku itashimashita) |
| demande | *ご確認いただけますと幸いです。* (… to saiwai desu) |
| fin | *よろしくお願いいたします。* |

## La lettre traditionnelle
*拝啓* → **mot de saison** → santé du destinataire → sujet → vœux → *敬具*

| Mois | Mot de saison |
|---|---|
| avril | *桜の季節* sakura |
| août | *残暑* zansho, chaleur tardive |
| décembre | *師走* shiwasu |

## Adresser
*様* (sama) à une personne, *御中* (onchū) à un service, *各位* (kakui) à tous.

## Formules à garder
- *お忙しいところ恐れ入りますが* — bien que vous soyez occupé
- *取り急ぎお礼まで* — un mot rapide pour vous remercier`,
  romanisation: {"敬具":"keigu","各位":"kakui","件名":"kenmei","御中":"onchū","様":"sama","ちゃん":"chan","添付":"tenpu","ご確認ください。":"gokakunin kudasai","ご確認をお願いいたします。":"gokakunin o onegai itashimasu","ご確認お願いします。":"gokakunin onegai shimasu"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Une lettre commencée par 拝啓 finit par", options: ["敬具", "各位", "件名"], reponse: "敬具" },
    { type: "paires", paires: [["拝啓", "Madame, Monsieur (ouverture de lettre)"], ["敬具", "salutations distinguées"], ["件名", "objet (d'un courriel)"], ["添付", "pièce jointe"], ["ご確認ください", "merci de vérifier"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À un service entier :", options: ["御中", "様", "ちゃん"], reponse: "御中" },
    { type: "ordre", question: "Madame, Monsieur, voici la saison des cerisiers.", mots: ["拝啓", "桜の", "季節と", "なりました。"], reponses: ["拝啓 桜の 季節と なりました。"] },
    { type: "trous", question: "資料を___いたします。", indice: "joins", reponses: ["添付 / てんぷ"] },
    { type: "dictee", audio: "手紙は「敬具」で終わる。", traduction: "La lettre se termine par « keigu ».", reponses: ["手紙は「敬具」で終わる。"] },
    { type: "trous", question: "田中___ (courriel formel)", indice: "M. / Mme", reponses: ["様 / さま"] },
    { type: "ecoute", audio: "件名を必ず書いてください。", traduction: "Indiquez toujours l'objet.", options: ["件名を必ず書いてください。", "資料を添付いたします。", "添付をご確認ください。"], reponse: "件名を必ず書いてください。" },
    { type: "traduction", sens: "fr-en", question: "Merci de vérifier. (formel)", reponses: ["ご確認ください。 / ご確認をお願いいたします。 / ご確認お願いします。"] },
    { type: "ordre", question: "Je vous en remercie par avance.", mots: ["何卒", "よろしく", "お願い", "いたします。"], reponses: ["何卒 よろしく お願い いたします。"] },
    { type: "dictee", audio: "添付をご確認ください。", traduction: "Merci de consulter la pièce jointe.", reponses: ["添付をご確認ください。"] },
  ],
});
