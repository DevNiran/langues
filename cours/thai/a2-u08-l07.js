Cours.lecon("thai", {
  id: "a2-u08-l07",
  titre: "พัน, หมื่น, แสน, ล้าน : les grands nombres",
  objectifs: ["Compter après cent", "Dire un gros prix", "Dire environ et presque"],
  vocabulaire: [
    { id: "th.raauy", en: "ร้อย", rom: "ráauy", fr: "cent", exemple: { en: "ตั๋วใบละสามร้อยบาท", rom: "tǔua bai lá sǎam ráauy bàat", fr: "Le billet coûte trois cents bahts." } },
    { id: "th.phan", en: "พัน", rom: "phan", fr: "mille", exemple: { en: "ค่าห้องคืนละสองพัน", rom: "khâa hâawng khuuen lá sǎawng phan", fr: "La chambre coûte deux mille la nuit." } },
    { id: "th.muuen", en: "หมื่น", rom: "mùuen", fr: "dix mille", exemple: { en: "เงินเดือนสามหมื่นบาท", rom: "ngooen-duean sǎam mùuen bàat", fr: "Le salaire est de trente mille bahts." } },
    { id: "th.saaen", en: "แสน", rom: "sǎaen", fr: "cent mille", exemple: { en: "รถคันนี้ห้าแสน", rom: "rót khan níi hâa sǎaen", fr: "Cette voiture coûte cinq cent mille." } },
    { id: "th.laan", en: "ล้าน", rom: "láan", fr: "million", exemple: { en: "กรุงเทพฯมีคนสิบล้าน", rom: "krung-thêep mii khon sìp láan", fr: "Bangkok a dix millions d'habitants." } },
    { id: "th.pra-maan", en: "ประมาณ", rom: "prà-maan", fr: "environ", exemple: { en: "ใช้เวลาประมาณหนึ่งชั่วโมง", rom: "chái wee-laa prà-maan nùeng chûa-moong", fr: "Cela prend environ une heure." } },
  ],
  grammaire: `## Un mot pour chaque zéro
| Nombre | Thaï |
|---|---|
| 100 | *หนึ่งร้อย* nùeng ráauy |
| 1 000 | *หนึ่งพัน* nùeng phan |
| 10 000 | *หนึ่งหมื่น* nùeng mùuen |
| 100 000 | *หนึ่งแสน* nùeng sǎaen |
| 1 000 000 | *หนึ่งล้าน* nùeng láan |

Le piège : 30 000 n'est **pas** « trente mille » mais *สาม**หมื่น*** (trois dix-mille).

## Lire un nombre
2 550 = *สอง**พัน**ห้า**ร้อย**ห้า**สิบ*** (sǎawng phan hâa ráauy hâa sìp)

## À l'oral, on raccourcit
*สองพันห้า* (sǎawng phan hâa) = **2 500**, pas 2 005 !

## Les chiffres thaïs
| ๑ | ๒ | ๓ | ๔ | ๕ |
|---|---|---|---|---|
| 1 | 2 | 3 | 4 | 5 |

| ๖ | ๗ | ๘ | ๙ | ๐ |
|---|---|---|---|---|
| 6 | 7 | 8 | 9 | 0 |

On les voit dans les temples et les documents officiels.`,
  romanisation: {"สามหมื่น":"sǎam mùuen","สามสิบพัน":"sǎam sìp phan","สามแสน":"sǎam sǎaen","แสน":"sǎaen","ใช้เวลาประมาณหนึ่งชั่วโมง":"chái wee-laa prà-maan nùeng chûa-moong","ใช้เวลาประมาณชั่วโมงหนึ่ง":"chái wee-laa prà-maan chûa-moong nùeng"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "30 000", options: ["สามหมื่น", "สามสิบพัน", "สามแสน"], reponse: "สามหมื่น" },
    { type: "paires", paires: [["ร้อย", "cent"], ["พัน", "mille"], ["หมื่น", "dix mille"], ["แสน", "cent mille"], ["ล้าน", "million"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« สองพันห้า » (un prix)", options: ["2 500", "2 005", "25 000"], reponse: "2 500" },
    { type: "ordre", question: "Le billet coûte trois cents bahts.", mots: ["ตั๋ว", "ใบ", "ละ", "สาม", "ร้อย", "บาท"], reponses: ["ตั๋ว ใบ ละ สาม ร้อย บาท"] },
    { type: "trous", question: "รถคันนี้ห้า___", indice: "cent mille", reponses: ["แสน"] },
    { type: "dictee", audio: "ค่าห้องคืนละสองพัน", traduction: "La chambre coûte deux mille la nuit.", reponses: ["ค่าห้องคืนละสองพัน"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ๔๗ »", options: ["47", "56", "74"], reponse: "47" },
    { type: "ecoute", audio: "เงินเดือนสามหมื่นบาท", traduction: "Le salaire est de trente mille bahts.", options: ["เงินเดือนสามหมื่นบาท", "รถคันนี้ห้าแสน", "กรุงเทพฯมีคนสิบล้าน"], reponse: "เงินเดือนสามหมื่นบาท" },
    { type: "traduction", sens: "fr-en", question: "Cela prend environ une heure.", reponses: ["ใช้เวลาประมาณหนึ่งชั่วโมง / ใช้เวลาประมาณชั่วโมงหนึ่ง"] },
    { type: "ordre", question: "Cela prend environ une heure.", mots: ["ใช้", "เวลา", "ประมาณ", "หนึ่ง", "ชั่วโมง"], reponses: ["ใช้ เวลา ประมาณ หนึ่ง ชั่วโมง"] },
    { type: "dictee", audio: "กรุงเทพฯมีคนสิบล้าน", traduction: "Bangkok a dix millions d'habitants.", reponses: ["กรุงเทพฯมีคนสิบล้าน"] },
  ],
});
