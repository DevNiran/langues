Cours.lecon("thai", {
  id: "a2-u08-l06",
  titre: "เอง, ตัวเอง, กัน : soi-même et ensemble",
  objectifs: ["Dire moi-même", "Dire l'un l'autre", "Dire seul ou ensemble"],
  vocabulaire: [
    { id: "th.eeng", en: "เอง", rom: "eeng", fr: "soi-même (en personne)", exemple: { en: "ฉันทำกับข้าวเอง", rom: "chǎn tham kàp-khâao eeng", fr: "Je cuisine moi-même." } },
    { id: "th.tua-eeng", en: "ตัวเอง", rom: "tua eeng", fr: "soi-même (se, objet)", exemple: { en: "ดูแลตัวเองด้วยนะ", rom: "duu-laae tua eeng dûai ná", fr: "Prends soin de toi." } },
    { id: "th.kan", en: "กัน", rom: "kan", fr: "l'un l'autre / se", exemple: { en: "เขาสองคนรักกัน", rom: "khǎo sǎawng khon rák kan", fr: "Tous les deux s'aiment." } },
    { id: "th.duai-kan", en: "ด้วยกัน", rom: "dûai kan", fr: "ensemble", exemple: { en: "ไปกินข้าวด้วยกันไหม", rom: "pai kin khâao dûai kan mái", fr: "On va manger ensemble ?" } },
    { id: "th.khon-diao", en: "คนเดียว", rom: "khon diao", fr: "seul", exemple: { en: "เขาอยู่คนเดียวมานาน", rom: "khǎo yùu khon diao maa naan", fr: "Il vit seul depuis longtemps." } },
    { id: "th.jooe-kan", en: "เจอกัน", rom: "jooe kan", fr: "se retrouver / se voir", exemple: { en: "เจอกันพรุ่งนี้เก้าโมง", rom: "jooe kan phrûng-níi kâo moong", fr: "On se retrouve demain à neuf heures." } },
  ],
  grammaire: `## เอง ou ตัวเอง ?
| Mot | Emploi | Exemple |
|---|---|---|
| *เอง* | insiste sur celui qui fait | *ทำ**เอง*** le faire soi-même |
| *ตัวเอง* | « se », objet du verbe | *รัก**ตัวเอง*** s'aimer soi-même |

## กัน : entre nous
Placé après le verbe :
- l'un l'autre : *ช่วย**กัน*** (chûai kan) s'entraider, *คุย**กัน*** (khui kan) se parler
- à plusieurs : *ไป**กัน**เถอะ* (pai kan thòe) allons-y

## Seul, ensemble, avec
| Thaï | Français |
|---|---|
| *คนเดียว* | seul |
| *ด้วยกัน* | ensemble |
| *กับ* kàp + personne | avec |

*ผมไป**กับ**เพื่อน* (phǒm pai kàp phûean) — J'y vais avec un ami.`,
  romanisation: {"เอง":"eeng","กัน":"kan","ดูแลตัวเองด้วยนะ":"duu-laae tua eeng dûai ná","ดูแลกันด้วยนะ":"duu-laae kan dûai ná","ดูแลเองคนเดียว":"duu-laae eeng khon diao","ไปกินข้าวด้วยกันไหม":"pai kin khâao dûai kan mái","ไปกินข้าวด้วยกันไหมครับ":"pai kin khâao dûai kan mái khráp","ไปกินข้าวด้วยกันไหมคะ":"pai kin khâao dûai kan mái khá"},
  exercices: [
    { type: "trous", question: "ฉันทำกับข้าว___", indice: "moi-même", reponses: ["เอง"] },
    { type: "paires", paires: [["เอง", "soi-même (en personne)"], ["ตัวเอง", "soi-même (se, objet)"], ["กัน", "l'un l'autre / se"], ["ด้วยกัน", "ensemble"], ["คนเดียว", "seul"]] },
    { type: "trous", question: "เขาสองคนรัก___", indice: "l'un l'autre", reponses: ["กัน"] },
    { type: "ordre", question: "Je cuisine moi-même.", mots: ["ฉัน", "ทำ", "กับข้าว", "เอง"], reponses: ["ฉัน ทำ กับข้าว เอง"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ช่วยกัน »", options: ["s'entraider", "au secours", "aider seul"], reponse: "s'entraider" },
    { type: "dictee", audio: "ดูแลตัวเองด้วยนะ", traduction: "Prends soin de toi.", reponses: ["ดูแลตัวเองด้วยนะ"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Prends soin de toi. »", options: ["ดูแลตัวเองด้วยนะ", "ดูแลกันด้วยนะ", "ดูแลเองคนเดียว"], reponse: "ดูแลตัวเองด้วยนะ" },
    { type: "ecoute", audio: "เขาสองคนรักกัน", traduction: "Tous les deux s'aiment.", options: ["เขาสองคนรักกัน", "ไปกินข้าวด้วยกันไหม", "เขาอยู่คนเดียวมานาน"], reponse: "เขาสองคนรักกัน" },
    { type: "traduction", sens: "fr-en", question: "On va manger ensemble ?", reponses: ["ไปกินข้าวด้วยกันไหม / ไปกินข้าวด้วยกันไหมครับ / ไปกินข้าวด้วยกันไหมคะ"] },
    { type: "ordre", question: "On se retrouve demain à neuf heures.", mots: ["เจอกัน", "พรุ่งนี้", "เก้า", "โมง"], reponses: ["เจอกัน พรุ่งนี้ เก้า โมง"] },
    { type: "dictee", audio: "เขาอยู่คนเดียวมานาน", traduction: "Il vit seul depuis longtemps.", reponses: ["เขาอยู่คนเดียวมานาน"] },
  ],
});
