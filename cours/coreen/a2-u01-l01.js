Cours.lecon("coreen", {
  id: "a2-u01-l01",
  titre: "Le style formel",
  objectifs: ["Former le style formel", "Savoir quand l'employer", "Poser une question formelle"],
  vocabulaire: [
    { id: "ko.imnida-a2-u01-l01", en: "입니다", rom: "imnida", fr: "c'est / je suis (formel)", exemple: { en: "저는 학생입니다.", rom: "jeoneun haksaengimnida.", fr: "Je suis étudiant." } },
    { id: "ko.seumnida", en: "〜습니다 / ㅂ니다", rom: "seumnida / mnida", fr: "(fin formelle)", exemple: { en: "매일 아침 신문을 읽습니다.", rom: "maeil achim sinmuneul ikseumnida.", fr: "Je lis le journal chaque matin." } },
    { id: "ko.hamnida", en: "합니다", rom: "hamnida", fr: "faire (formel)", exemple: { en: "회사에서 일을 합니다.", rom: "hoesaeseo ireul hamnida.", fr: "Je travaille dans une entreprise." } },
    { id: "ko.seumnikka", en: "〜습니까?", rom: "seumnikka", fr: "(question formelle)", exemple: { en: "질문이 있습니까?", rom: "jilmuni itseumnikka?", fr: "Avez-vous des questions ?" } },
    { id: "ko.bangapseumnida-a2-u01-l01", en: "반갑습니다", rom: "bangapseumnida", fr: "ravi de vous rencontrer", exemple: { en: "만나서 반갑습니다.", rom: "mannaseo bangapseumnida.", fr: "Ravi de vous rencontrer." } },
    { id: "ko.balpyo", en: "발표", rom: "balpyo", fr: "présentation / exposé", exemple: { en: "발표를 시작하겠습니다.", rom: "balpyoreul sijakagesseumnida.", fr: "Je vais commencer mon exposé." } },
  ],
  grammaire: `## Former
| Radical | Affirmation | Question |
|---|---|---|
| voyelle | *가 + **ㅂ니다** → 갑니다* | *갑**니까**?* |
| consonne | *먹 + **습니다** → 먹습니다* | *먹**습니까**?* |
| passé | *갔**습니다*** | *갔**습니까**?* |

Prononciation : ㅂ devant ㄴ devient **m** : « gam-ni-da ».

## Quel style, quand ?
| Style | Où |
|---|---|
| **formel** *-습니다* | discours, armée, annonces, entretien, clients |
| **poli** *-아요 / 어요* | presque partout |
| **familier** (banmal) | amis, enfants |

On **mélange** formel et poli dans une même conversation respectueuse.

## Autres fins formelles
- ordre : *앉으**십시오*** (anjeusipsio) — asseyez-vous
- proposition : *갑**시다*** (gapsida) — allons-y
- intention : *하**겠습니다*** (hagesseumnida) — je vais le faire`,
  romanisation: {"갑니다":"gamnida","가습니다":"gaseumnida","갔니다":"gatnida","먹습니다":"meokseumnida","먹니다":"meongnida","먹읍니다":"meogeumnida","입니다":"imnida","습니까":"seumnikka","만나서 반갑습니다.":"mannaseo bangapseumnida","반갑습니다.":"bangapseumnida"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "formel de « 가요 »", options: ["갑니다", "가습니다", "갔니다"], reponse: "갑니다" },
    { type: "paires", paires: [["입니다", "c'est / je suis (formel)"], ["〜습니다 / ㅂ니다", "(fin formelle)"], ["합니다", "faire (formel)"], ["〜습니까?", "(question formelle)"], ["반갑습니다", "ravi de vous rencontrer"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "formel de « 먹어요 »", options: ["먹습니다", "먹니다", "먹읍니다"], reponse: "먹습니다" },
    { type: "ordre", question: "Je lis le journal chaque matin.", mots: ["매일", "아침", "신문을", "읽습니다."], reponses: ["매일 아침 신문을 읽습니다."] },
    { type: "trous", question: "저는 학생___. (formel)", indice: "suis", reponses: ["입니다"] },
    { type: "dictee", audio: "회사에서 일을 합니다.", traduction: "Je travaille dans une entreprise.", reponses: ["회사에서 일을 합니다."] },
    { type: "trous", question: "질문이 있___?", indice: "(question formelle)", reponses: ["습니까"] },
    { type: "ecoute", audio: "저는 학생입니다.", traduction: "Je suis étudiant.", options: ["저는 학생입니다.", "질문이 있습니까?", "만나서 반갑습니다."], reponse: "저는 학생입니다." },
    { type: "traduction", sens: "fr-en", question: "Ravi de vous rencontrer. (formel)", reponses: ["만나서 반갑습니다. / 반갑습니다."] },
    { type: "ordre", question: "Ravi de vous rencontrer.", mots: ["만나서", "반갑습니다."], reponses: ["만나서 반갑습니다."] },
    { type: "dictee", audio: "질문이 있습니까?", traduction: "Avez-vous des questions ?", reponses: ["질문이 있습니까?"] },
  ],
});
