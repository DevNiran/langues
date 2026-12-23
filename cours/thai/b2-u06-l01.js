Cours.lecon("thai", {
  id: "b2-u06-l01",
  titre: "ประชุม ส่งอีเมล ขอลา",
  objectifs: ["Participer à une réunion", "Écrire un courriel", "Demander un congé"],
  vocabulaire: [
    { id: "th.pra-chum", en: "ประชุม", rom: "prà-chum", fr: "réunion, se réunir", exemple: { en: "พรุ่งนี้เรามีประชุมเก้าโมง", rom: "phrûng-níi rao mii prà-chum kâao moong", fr: "Demain, nous avons une réunion à neuf heures." } },
    { id: "th.huua-naa", en: "หัวหน้า", rom: "hǔua-nâa", fr: "chef", exemple: { en: "หัวหน้าขอให้แก้รายงาน", rom: "hǔua-nâa khǎaw hâi kâae raai-ngaan", fr: "Le chef demande de corriger le rapport." } },
    { id: "th.rian", en: "เรียน", rom: "rian", fr: "à l'attention de, cher (courriel)", exemple: { en: "เรียนคุณสมชายที่นับถือ", rom: "rian khun sǒm-chaai thîi náp-thǔue", fr: "Cher Monsieur Somchai," } },
    { id: "th.naaep-fai", en: "แนบไฟล์", rom: "nâaep fai", fr: "joindre un fichier", exemple: { en: "ผมแนบไฟล์มาด้วยครับ", rom: "phǒm nâaep fai maa dûai khráp", fr: "Je joins aussi le fichier." } },
    { id: "th.khaaw-laa", en: "ขอลา", rom: "khǎaw laa", fr: "demander un congé", exemple: { en: "ดิฉันขอลาพักร้อนสามวัน", rom: "dì-chǎn khǎaw laa phák-ráawn sǎam wan", fr: "Je demande trois jours de vacances." } },
    { id: "th.kam-not-song", en: "กำหนดส่ง", rom: "kam-nòt sòng", fr: "date limite", exemple: { en: "กำหนดส่งคือวันศุกร์", rom: "kam-nòt sòng khuue wan sùk", fr: "La date limite est vendredi." } },
  ],
  grammaire: `## Le courriel
1. *เรียน คุณ… (ที่นับถือ)* — Cher / Chère…
2. *ดิฉัน / ผม ขอแจ้งว่า…* (khǎaw jâaeng wâa) — Je vous informe que…
3. *รบกวน**ช่วย**…* (róp-kuan chûai) — Puis-je vous demander de…
4. *จึงเรียนมาเพื่อทราบ* (jueng rian maa phûuea sâap) — Pour votre information. (formule figée)
5. *ขอแสดงความนับถือ* (khǎaw sà-daaeng khwaam náp-thǔue) — Cordialement

## Au téléphone
- *ขอสายคุณ… หน่อยครับ* (khǎaw sǎai khun … nòi khráp) — Pourrais-je parler à… ?
- *กรุณาถือสายรอสักครู่* (kà-rú-naa thǔue sǎai raaw sàk khrûu) — Veuillez patienter.

## En réunion : ne pas faire perdre la face
| On évite | On dit |
|---|---|
| *ไม่เห็นด้วย* | *ผมมีอีกความเห็นหนึ่ง* (mii ìik khwaam-hěn nùeng) j'ai un autre avis |
| *ผิด* | *อาจจะต้องดูอีกที* (àat jà tâwng duu ìik thii) il faudrait peut-être revoir |
| *ไม่ได้* | *คงจะลำบากหน่อย* (khong jà lam-bàak nòi) ce sera un peu difficile |

*เกรงใจ* (kreeng-jai), ne pas vouloir déranger, explique beaucoup de « oui » qui veulent dire « non ».`,
  romanisation: {"เรียน คุณสมชาย":"rian khun sǒm-chaai","หวัดดี สมชาย":"wàt-dii sǒm-chaai","สมชายจ๋า":"sǒm-chaai jǎa","แนบ":"nâaep","กำหนดส่งคือวันศุกร์":"kam-nòt sòng khuue wan sùk"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Début d'un courriel poli :", options: ["เรียน คุณสมชาย", "หวัดดี สมชาย", "สมชายจ๋า"], reponse: "เรียน คุณสมชาย" },
    { type: "paires", paires: [["ประชุม", "réunion, se réunir"], ["หัวหน้า", "chef"], ["เรียน", "à l'attention de, cher (courriel)"], ["แนบไฟล์", "joindre un fichier"], ["ขอลา", "demander un congé"]] },
    { type: "trous", question: "ผม___ไฟล์มาด้วยครับ", indice: "joins", reponses: ["แนบ"] },
    { type: "ordre", question: "Demain, nous avons une réunion à neuf heures.", mots: ["พรุ่งนี้", "เรา", "มี", "ประชุม", "เก้า", "โมง"], reponses: ["พรุ่งนี้ เรา มี ประชุม เก้า โมง"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Votre chef répond « คงจะลำบากหน่อย ». Il pense :", options: ["non", "oui, sans problème", "qu'il est malade"], reponse: "non" },
    { type: "dictee", audio: "หัวหน้าขอให้แก้รายงาน", traduction: "Le chef demande de corriger le rapport.", reponses: ["หัวหน้าขอให้แก้รายงาน"] },
    { type: "traduction", sens: "fr-en", question: "La date limite est vendredi.", reponses: ["กำหนดส่งคือวันศุกร์"] },
    { type: "ecoute", audio: "เรียนคุณสมชายที่นับถือ", traduction: "Cher Monsieur Somchai,", options: ["เรียนคุณสมชายที่นับถือ", "ผมแนบไฟล์มาด้วยครับ", "ดิฉันขอลาพักร้อนสามวัน"], reponse: "เรียนคุณสมชายที่นับถือ" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ขอสายคุณมาลีหน่อยครับ »", options: ["Je voudrais parler à Mali (au téléphone).", "Je voudrais la ligne de métro Mali.", "Mali est en retard."], reponse: "Je voudrais parler à Mali (au téléphone)." },
    { type: "ordre", question: "La date limite est vendredi.", mots: ["กำหนด", "ส่ง", "คือ", "วัน", "ศุกร์"], reponses: ["กำหนด ส่ง คือ วัน ศุกร์"] },
    { type: "dictee", audio: "ดิฉันขอลาพักร้อนสามวัน", traduction: "Je demande trois jours de vacances.", reponses: ["ดิฉันขอลาพักร้อนสามวัน"] },
  ],
});
