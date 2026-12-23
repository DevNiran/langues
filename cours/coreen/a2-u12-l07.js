Cours.lecon("coreen", {
  id: "a2-u12-l07",
  titre: "백, 천, 만 : les grands nombres",
  objectifs: ["Compter après cent", "Dire un gros prix", "Dire environ"],
  vocabulaire: [
    { id: "ko.baek", en: "백", rom: "baek", fr: "cent", exemple: { en: "학생이 백 명 있어요.", rom: "haksaengi baek myeong isseoyo.", fr: "Il y a cent étudiants." } },
    { id: "ko.cheon", en: "천", rom: "cheon", fr: "mille", exemple: { en: "천 원짜리 있어요?", rom: "cheon wonjjari isseoyo?", fr: "Vous avez un billet de mille wons ?" } },
    { id: "ko.man-a2-u12-l07", en: "만", rom: "man", fr: "dix mille", exemple: { en: "이 책은 이만 원이에요.", rom: "i chaegeun iman wonieyo.", fr: "Ce livre coûte vingt mille wons." } },
    { id: "ko.simman", en: "십만", rom: "simman", fr: "cent mille", exemple: { en: "비행기 표가 십만 원이에요.", rom: "bihaenggi pyoga simman wonieyo.", fr: "Le billet d'avion coûte cent mille wons." } },
    { id: "ko.baengman", en: "백만", rom: "baengman", fr: "million", exemple: { en: "월급이 삼백만 원이에요.", rom: "wolgeubi sambaengman wonieyo.", fr: "Le salaire est de trois millions de wons." } },
    { id: "ko.jjeum", en: "쯤", rom: "jjeum", fr: "environ", exemple: { en: "한 시간쯤 걸려요.", rom: "han siganjjeum geollyeoyo.", fr: "Cela prend environ une heure." } },
  ],
  grammaire: `## On compte par dix mille
| Nombre | Coréen | Mot à mot |
|---|---|---|
| 1 000 | *천* | mille |
| 10 000 | *만* | un « man » |
| 100 000 | *십만* | dix man |
| 1 000 000 | *백만* | cent man |
| 100 000 000 | *억* eok | un « eok » |

Le piège : 30 000 n'est **pas** *삼십천* mais ***삼만*** (samman).

## Lire un prix
25 500 won = *이**만** 오**천** 오**백** 원* (iman ocheon obaek won). Astuce : placer la virgule tous les **quatre** chiffres : 2,5500.

## Pas de « un » devant
100 = *백*, 1 000 = *천*, 10 000 = *만*. Jamais *일백, 일천* à l'oral.

## Le nombre change le son
*십만* → **sim**man, *백만* → **baeng**man`,
  romanisation: {"삼만":"samman","삼십천":"samsipcheon","삼천":"samcheon","쯤":"jjeum","정도":"jeongdo","이만 오천오백":"iman ocheonobaek","이십오천오백":"isibocheonobaek","이천오백오십":"icheonobaegosip","이 책은 이만 원이에요.":"i chaegeun iman wonieyo."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "30 000", options: ["삼만", "삼십천", "삼천"], reponse: "삼만" },
    { type: "paires", paires: [["백", "cent"], ["천", "mille"], ["만", "dix mille"], ["십만", "cent mille"], ["백만", "million"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 백만 »", options: ["un million", "cent mille", "dix mille"], reponse: "un million" },
    { type: "ordre", question: "Il y a cent étudiants.", mots: ["학생이", "백", "명", "있어요."], reponses: ["학생이 백 명 있어요."] },
    { type: "trous", question: "한 시간___ 걸려요.", indice: "environ", reponses: ["쯤 / 정도"] },
    { type: "dictee", audio: "천 원짜리 있어요?", traduction: "Vous avez un billet de mille wons ?", reponses: ["천 원짜리 있어요?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "25 500", options: ["이만 오천오백", "이십오천오백", "이천오백오십"], reponse: "이만 오천오백" },
    { type: "ecoute", audio: "이 책은 이만 원이에요.", traduction: "Ce livre coûte vingt mille wons.", options: ["이 책은 이만 원이에요.", "비행기 표가 십만 원이에요.", "월급이 삼백만 원이에요."], reponse: "이 책은 이만 원이에요." },
    { type: "traduction", sens: "fr-en", question: "Ce livre coûte vingt mille wons.", reponses: ["이 책은 이만 원이에요. / 이 책은 2만 원이에요."] },
    { type: "ordre", question: "Cela prend environ une heure.", mots: ["한", "시간쯤", "걸려요."], reponses: ["한 시간쯤 걸려요."] },
    { type: "dictee", audio: "월급이 삼백만 원이에요.", traduction: "Le salaire est de trois millions de wons.", reponses: ["월급이 삼백만 원이에요."] },
  ],
});
