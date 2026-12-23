Cours.lecon("thai", {
  id: "b2-u04-l01",
  titre: "การ ความ นัก ผู้",
  objectifs: ["Transformer un verbe en nom", "Nommer un métier ou une personne", "Lire des titres"],
  vocabulaire: [
    { id: "th.kaan-rian", en: "การเรียน", rom: "kaan-rian", fr: "les études, l'apprentissage", exemple: { en: "การเรียนภาษาต้องใช้เวลา", rom: "kaan rian phaa-sǎa tâwng chái wee-laa", fr: "Apprendre une langue demande du temps." } },
    { id: "th.khwaam-rak", en: "ความรัก", rom: "khwaam-rák", fr: "l'amour", exemple: { en: "ความรักทำให้คนเปลี่ยน", rom: "khwaam-rák tham hâi khon plìan", fr: "L'amour change les gens." } },
    { id: "th.khwaam-khit", en: "ความคิด", rom: "khwaam-khít", fr: "idée, pensée", exemple: { en: "นี่เป็นความคิดที่ดีมาก", rom: "nîi pen khwaam-khít thîi dii mâak", fr: "C'est une très bonne idée." } },
    { id: "th.nak-khian", en: "นักเขียน", rom: "nák-khǐan", fr: "écrivain", exemple: { en: "เธอเป็นนักเขียนที่มีชื่อเสียง", rom: "thooe pen nák-khǐan thîi mii chûue-sǐang", fr: "C'est une écrivaine célèbre." } },
    { id: "th.phuu-dooi-saan", en: "ผู้โดยสาร", rom: "phûu-dooi-sǎan", fr: "passager", exemple: { en: "ผู้โดยสารทุกคนต้องมีตั๋ว", rom: "phûu-dooi-sǎan thúk khon tâwng mii tǔua", fr: "Tous les passagers doivent avoir un billet." } },
    { id: "th.chang-fai", en: "ช่างไฟ", rom: "châng fai", fr: "électricien", exemple: { en: "ช่างไฟจะมาตอนบ่าย", rom: "châng fai jà maa taawn bàai", fr: "L'électricien viendra cet après-midi." } },
  ],
  grammaire: `## การ + action
*เดินทาง* voyager → ***การ**เดินทาง* le voyage ; *ทำงาน* → ***การ**ทำงาน* le travail (le fait de travailler).

## ความ + état, idée, sentiment
| Verbe, adjectif | Nom |
|---|---|
| *สุข* heureux | ***ความ**สุข* (khwaam-sùk) bonheur |
| *จริง* vrai | ***ความ**จริง* (khwaam-jing) vérité |
| *รู้* savoir | ***ความ**รู้* (khwaam-rúu) savoir |
| *จำ* se souvenir | ***ความ**จำ* (khwaam-jam) mémoire |

Astuce : si le mot répond à « faire quoi ? », *การ* ; s'il désigne ce qu'on **ressent** ou **est**, *ความ*.

## Les personnes
| Préfixe | Emploi | Exemple |
|---|---|---|
| *นัก* | qui pratique, spécialiste | *นักร้อง* (nák-ráawng) chanteur, *นักเรียน* élève |
| *ผู้* | celui qui (soigné) | *ผู้จัดการ* (phûu-jàt-kaan) directeur, *ผู้หญิง* femme |
| *ช่าง* | artisan, technicien | *ช่างตัดผม* (châng tàt phǒm) coiffeur |
| *คน* | courant | *คนขับรถ* (khon khàp rót) chauffeur |
| *ชาว* | peuple, groupe | *ชาวนา* (chaao naa) riziculteur |

## Autres briques
*น่า-* : digne de, *น่ารัก* mignon, *น่ากลัว* effrayant. *ขี้-* : enclin à, *ขี้เกียจ* paresseux, *ขี้ลืม* tête en l'air. *โรง-* : bâtiment, *โรงเรียน, โรงพยาบาล*.`,
  romanisation: {"ความ":"khwaam","การ":"kaan","นักร้อง":"nák-ráawng","การร้อง":"kaan-ráawng","ความร้อง":"khwaam-ráawng","นี่เป็นความคิดที่ดีมาก":"nîi pen khwaam-khít thîi dii mâak","เป็นความคิดที่ดีมาก":"pen khwaam-khít thîi dii mâak"},
  exercices: [
    { type: "trous", question: "___สุข", indice: "bonheur", reponses: ["ความ"] },
    { type: "paires", paires: [["การเรียน", "les études, l'apprentissage"], ["ความรัก", "l'amour"], ["ความคิด", "idée, pensée"], ["นักเขียน", "écrivain"], ["ผู้โดยสาร", "passager"]] },
    { type: "trous", question: "___เดินทาง", indice: "le voyage", reponses: ["การ"] },
    { type: "ordre", question: "Apprendre une langue demande du temps.", mots: ["การ", "เรียน", "ภาษา", "ต้อง", "ใช้", "เวลา"], reponses: ["การ เรียน ภาษา ต้อง ใช้ เวลา"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« chanteur »", options: ["นักร้อง", "การร้อง", "ความร้อง"], reponse: "นักร้อง" },
    { type: "dictee", audio: "ความรักทำให้คนเปลี่ยน", traduction: "L'amour change les gens.", reponses: ["ความรักทำให้คนเปลี่ยน"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ขี้ลืม »", options: ["qui oublie tout", "qui se souvient bien", "inoubliable"], reponse: "qui oublie tout" },
    { type: "ecoute", audio: "นี่เป็นความคิดที่ดีมาก", traduction: "C'est une très bonne idée.", options: ["นี่เป็นความคิดที่ดีมาก", "เธอเป็นนักเขียนที่มีชื่อเสียง", "ผู้โดยสารทุกคนต้องมีตั๋ว"], reponse: "นี่เป็นความคิดที่ดีมาก" },
    { type: "traduction", sens: "fr-en", question: "C'est une très bonne idée.", reponses: ["นี่เป็นความคิดที่ดีมาก / เป็นความคิดที่ดีมาก"] },
    { type: "ordre", question: "L'électricien viendra cet après-midi.", mots: ["ช่างไฟ", "จะ", "มา", "ตอน", "บ่าย"], reponses: ["ช่างไฟ จะ มา ตอน บ่าย"] },
    { type: "dictee", audio: "ผู้โดยสารทุกคนต้องมีตั๋ว", traduction: "Tous les passagers doivent avoir un billet.", reponses: ["ผู้โดยสารทุกคนต้องมีตั๋ว"] },
  ],
});
