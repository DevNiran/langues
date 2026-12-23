Cours.lecon("thai", {
  id: "a2-u07-l06",
  titre: "พี่, น้อง, เรา, เธอ : quel pronom ?",
  objectifs: ["Choisir comment dire « je »", "Choisir comment dire « tu »", "Éviter คุณ avec les proches"],
  vocabulaire: [
    { id: "th.phii-a2-u07-l06", en: "พี่", rom: "phîi", fr: "tu / je (aîné)", exemple: { en: "พี่กินข้าวหรือยัง", rom: "phîi kin khâao rǔue yang", fr: "Tu as déjà mangé (toi, mon aîné) ?" } },
    { id: "th.naawng-a2-u07-l06", en: "น้อง", rom: "náawng", fr: "tu / je (cadet)", note: "Pour appeler un serveur jeune.", exemple: { en: "น้องขอน้ำสองขวด", rom: "náawng khǎaw náam sǎawng khùat", fr: "S'il te plaît, deux bouteilles d'eau." } },
    { id: "th.rao-a2-u07-l06", en: "เรา", rom: "rao", fr: "nous / je (entre amis)", exemple: { en: "เราไปก่อนนะ", rom: "rao pai kàawn ná", fr: "Je m'en vais, hein." } },
    { id: "th.thooe", en: "เธอ", rom: "thooe", fr: "tu (intime) / elle", exemple: { en: "เธอว่างไหมวันนี้", rom: "thooe wâang mái wan-níi", fr: "Tu es libre aujourd'hui ?" } },
    { id: "th.nuu", en: "หนู", rom: "nǔu", fr: "je (enfant, jeune femme)", note: "Mot à mot : souris.", exemple: { en: "หนูอยากกลับบ้าน", rom: "nǔu yàak klàp bâan", fr: "Moi (petite), je veux rentrer." } },
    { id: "th.thaan-a2-u07-l06", en: "ท่าน", rom: "thâan", fr: "vous (très respectueux)", exemple: { en: "ท่านมาถึงแล้ว", rom: "thâan maa thǔeng láew", fr: "Il (monsieur) est arrivé." } },
  ],
  grammaire: `## On s'appelle comme en famille
Même un inconnu reçoit un mot de famille, selon l'âge :
| Mot | Pour |
|---|---|
| *พี่* | un peu plus âgé que moi |
| *น้อง* | plus jeune |
| *ลุง* lung, *ป้า* pâa | âge de mes parents |
| *ตา* taa, *ยาย* yaai | personne âgée |

Le même mot sert pour « tu » **et** pour « je » : *เดี๋ยว**พี่**ช่วย* (dǐao phîi chûai) — Attends, **je** t'aide (dit par l'aîné).

## Dire « je »
| Situation | Homme | Femme |
|---|---|---|
| poli | *ผม* | *ดิฉัน* dì-chǎn, *ฉัน* |
| entre amis | *เรา* | *เรา, ฉัน* |
| à un aîné | *ผม* | *หนู* |

## Dire « tu »
*คุณ* est poli mais distant. Avec un ami : son **surnom** (*ชื่อเล่น* chûue lên), ou *เธอ*.

## Le plus naturel : rien
Quand c'est clair, on saute le pronom : *กินข้าวหรือยัง* (kin khâao rǔue yang) — Tu as mangé ?

## À ne pas employer
*กู* (kuu) je et *มึง* (mueng) tu : entre amis très proches seulement, sinon insultants.`,
  romanisation: {"น้อง":"náawng","ท่าน":"thâan","มึง":"mueng","พี่":"phîi","หนู":"nǔu","เธอ":"thooe","พี่กินข้าวหรือยัง":"phîi kin khâao rǔue yang","พี่กินข้าวหรือยังครับ":"phîi kin khâao rǔue yang khráp","พี่กินข้าวหรือยังคะ":"phîi kin khâao rǔue yang khá"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous appelez une serveuse plus jeune :", options: ["น้อง", "ท่าน", "มึง"], reponse: "น้อง" },
    { type: "paires", paires: [["พี่", "tu / je (aîné)"], ["น้อง", "tu / je (cadet)"], ["เรา", "nous / je (entre amis)"], ["เธอ", "tu (intime) / elle"], ["หนู", "je (enfant, jeune femme)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Votre collègue est un peu plus âgé :", options: ["พี่", "น้อง", "หนู"], reponse: "พี่" },
    { type: "ordre", question: "Tu as déjà mangé (toi, mon aîné) ?", mots: ["พี่", "กิน", "ข้าว", "หรือยัง"], reponses: ["พี่ กิน ข้าว หรือยัง"] },
    { type: "trous", question: "___ว่างไหมวันนี้", indice: "tu (intime)", reponses: ["เธอ"] },
    { type: "dictee", audio: "น้องขอน้ำสองขวด", traduction: "S'il te plaît, deux bouteilles d'eau.", reponses: ["น้องขอน้ำสองขวด"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« เดี๋ยวพี่ช่วย », dit par l'aîné", options: ["Attends, je t'aide.", "Attends, tu m'aides.", "Mon frère est en retard."], reponse: "Attends, je t'aide." },
    { type: "ecoute", audio: "เราไปก่อนนะ", traduction: "Je m'en vais, hein.", options: ["เราไปก่อนนะ", "เธอว่างไหมวันนี้", "หนูอยากกลับบ้าน"], reponse: "เราไปก่อนนะ" },
    { type: "traduction", sens: "fr-en", question: "Tu as déjà mangé (à un aîné) ?", reponses: ["พี่กินข้าวหรือยัง / พี่กินข้าวหรือยังครับ / พี่กินข้าวหรือยังคะ"] },
    { type: "ordre", question: "Il (monsieur) est arrivé.", mots: ["ท่าน", "มา", "ถึง", "แล้ว"], reponses: ["ท่าน มา ถึง แล้ว"] },
    { type: "dictee", audio: "หนูอยากกลับบ้าน", traduction: "Moi (petite), je veux rentrer.", reponses: ["หนูอยากกลับบ้าน"] },
  ],
});
