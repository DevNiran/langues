Cours.lecon("coreen", {
  id: "a1-u03-l03",
  titre: "L'âge, les prix, les compteurs",
  objectifs: ["Dire son âge", "Demander un prix", "Employer les compteurs"],
  vocabulaire: [
    { id: "ko.sal", en: "살", rom: "sal", fr: "an(s) (âge)", exemple: { en: "몇 살이에요?", rom: "myeot sarieyo?", fr: "Quel âge as-tu ?" } },
    { id: "ko.eolmayeyo", en: "얼마예요", rom: "eolmayeyo", fr: "combien ça coûte", exemple: { en: "이거 얼마예요?", rom: "igeo eolmayeyo?", fr: "Combien ça coûte ?" } },
    { id: "ko.won", en: "원", rom: "won", fr: "won (monnaie)", exemple: { en: "모두 오천 원이에요.", rom: "modu ocheon wonieyo.", fr: "Ça fait cinq mille wons en tout." } },
    { id: "ko.byeong", en: "병", rom: "byeong", fr: "bouteille", exemple: { en: "맥주 두 병 주세요.", rom: "maekju du byeong juseyo.", fr: "Deux bouteilles de bière, s'il vous plaît." } },
    { id: "ko.gwon", en: "권", rom: "gwon", fr: "(compteur de livres)", exemple: { en: "책 한 권을 샀어요.", rom: "chaek han gwoneul sasseoyo.", fr: "J'ai acheté un livre." } },
    { id: "ko.mari", en: "마리", rom: "mari", fr: "(compteur d'animaux)", exemple: { en: "개 한 마리가 있어요.", rom: "gae han mariga isseoyo.", fr: "J'ai un chien." } },
  ],
  grammaire: `## L'âge : nombre coréen + 살
*스물다섯 **살**이에요.* (seumuldaseot sarieyo) — J'ai 25 ans.

On demande vite son âge en Corée : il décide du **niveau de politesse**. À un aîné : *연세가 어떻게 되세요?* (yeonsega eotteoke doeseyo)

Depuis juin 2023, l'âge **officiel** est l'âge international (*만 나이*).

## Les compteurs
| | |
|---|---|
| *개* gae | objets |
| *명 / 분* | personnes |
| *마리* | animaux |
| *잔* jan | tasses, verres |
| *병* | bouteilles |
| *권* | livres |
| *장* jang | feuilles, billets |

## L'ordre
**chose + nombre + compteur** : *맥주 두 병* — « bière deux bouteilles »

## Les prix : sino-coréen
*삼만 오천 원* (samman ocheon won) = 35 000 ₩`,
  romanisation: {"얼마":"eolma","살":"sal","개 두 마리":"gae du mari","개 두 명":"gae du myeong","두 개 마리":"du gae mari","얼마예요?":"eolmayeyo","이거 얼마예요?":"igeo eolmayeyo","오천 원":"ocheon won"},
  exercices: [
    { type: "trous", question: "이거 ___예요?", indice: "combien", reponses: ["얼마"] },
    { type: "paires", paires: [["살", "an(s) (âge)"], ["얼마예요", "combien ça coûte"], ["원", "won (monnaie)"], ["병", "bouteille"], ["권", "(compteur de livres)"]] },
    { type: "trous", question: "스물다섯 ___이에요.", indice: "ans", reponses: ["살"] },
    { type: "ordre", question: "Ça fait cinq mille wons en tout.", mots: ["모두", "오천", "원이에요."], reponses: ["모두 오천 원이에요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Deux chiens", options: ["개 두 마리", "개 두 명", "두 개 마리"], reponse: "개 두 마리" },
    { type: "dictee", audio: "맥주 두 병 주세요.", traduction: "Deux bouteilles de bière, s'il vous plaît.", reponses: ["맥주 두 병 주세요."] },
    { type: "traduction", sens: "fr-en", question: "Combien ça coûte ?", reponses: ["얼마예요? / 이거 얼마예요?"] },
    { type: "ecoute", audio: "책 한 권을 샀어요.", traduction: "J'ai acheté un livre.", options: ["책 한 권을 샀어요.", "개 한 마리가 있어요.", "몇 살이에요?"], reponse: "책 한 권을 샀어요." },
    { type: "traduction", sens: "fr-en", question: "cinq mille wons", reponses: ["오천 원 / 오천원 / 5000원"] },
    { type: "ordre", question: "Quel âge as-tu ?", mots: ["몇", "살이에요?"], reponses: ["몇 살이에요?"] },
    { type: "dictee", audio: "개 한 마리가 있어요.", traduction: "J'ai un chien.", reponses: ["개 한 마리가 있어요."] },
  ],
});
