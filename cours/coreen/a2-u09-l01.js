Cours.lecon("coreen", {
  id: "a2-u09-l01",
  titre: "Les transports",
  objectifs: ["Prendre le métro et le bus", "Demander son chemin", "Prendre un taxi"],
  vocabulaire: [
    { id: "ko.jihacheol", en: "지하철", rom: "jihacheol", fr: "métro", exemple: { en: "지하철역이 어디예요?", rom: "jihacheoryeogi eodiyeyo?", fr: "Où est la station de métro ?" } },
    { id: "ko.garatada", en: "갈아타다", rom: "garatada", fr: "prendre une correspondance", exemple: { en: "시청역에서 갈아타세요.", rom: "sicheongyeogeseo garataseyo.", fr: "Changez à la station City Hall." } },
    { id: "ko.pyo", en: "표", rom: "pyo", fr: "billet", exemple: { en: "부산 가는 표 한 장 주세요.", rom: "busan ganeun pyo han jang juseyo.", fr: "Un billet pour Busan, s'il vous plaît." } },
    { id: "ko.oreunjjok", en: "오른쪽", rom: "oreunjjok", fr: "droite", note: "Gauche : 왼쪽 (oenjjok).", exemple: { en: "오른쪽으로 가세요.", rom: "oreunjjogeuro gaseyo.", fr: "Allez à droite." } },
    { id: "ko.sewo-juseyo", en: "세워 주세요", rom: "sewo juseyo", fr: "arrêtez-vous (taxi)", exemple: { en: "저기에서 세워 주세요.", rom: "jeogieseo sewo juseyo.", fr: "Arrêtez-vous là-bas, s'il vous plaît." } },
    { id: "ko.geollida", en: "걸리다", rom: "geollida", fr: "prendre (du temps)", exemple: { en: "버스로 얼마나 걸려요?", rom: "beoseuro eolmana geollyeoyo?", fr: "Combien de temps ça prend en bus ?" } },
    { id: "ko.jeongnyujang", en: "정류장", rom: "jeongnyujang", fr: "arrêt de bus", exemple: { en: "다음 정류장에서 내리세요.", rom: "daeum jeongnyujangeseo naeriseyo.", fr: "Descendez au prochain arrêt." } },
  ],
  grammaire: `## Se déplacer
| Coréen | Français |
|---|---|
| *어떻게 가요?* (eotteoke gayo) | Comment y va-t-on ? |
| *얼마나 걸려요?* (eolmana geollyeoyo) | Combien de temps ça prend ? |
| *쭉 가세요.* (jjuk gaseyo) | Allez tout droit. |
| *이 버스 강남 가요?* | Ce bus va-t-il à Gangnam ? |
| *다음 역은…* (daeum yeogeun) | La prochaine station est… |

## La particule (으)로
| Emploi | Exemple |
|---|---|
| direction | *왼쪽**으로*** à gauche, *서울**로*** vers Séoul |
| moyen | *버스**로*** en bus, *지하철**로*** en métro |

Après une voyelle **ou ㄹ** : *로*. Après une autre consonne : *으로*.

## Monter, descendre, changer
*타다* (tada) monter, *내리다* (naerida) descendre, *갈아타다* changer : *2호선을 **타고** 시청역에서 **내리세요**.*

## Bon à savoir
La carte **T-money** marche dans le métro, le bus et le taxi. Les places rose et jaune du métro sont **réservées**.`,
  romanisation: {"갈아타세요":"garataseyo","으로":"euro","지하철로":"jihacheollo","지하철으로":"jihacheoreuro","지하철에":"jihacheore","얼마나 걸려요?":"eolmana geollyeoyo?","시간이 얼마나 걸려요?":"sigani eolmana geollyeoyo?"},
  exercices: [
    { type: "trous", question: "시청역에서 ___.", indice: "changez", reponses: ["갈아타세요"] },
    { type: "paires", paires: [["지하철", "métro"], ["갈아타다", "prendre une correspondance"], ["표", "billet"], ["오른쪽", "droite"], ["세워 주세요", "arrêtez-vous (taxi)"]] },
    { type: "trous", question: "오른쪽___ 가세요.", indice: "vers", reponses: ["으로"] },
    { type: "ordre", question: "Un billet pour Busan, s'il vous plaît.", mots: ["부산", "가는", "표", "한", "장", "주세요."], reponses: ["부산 가는 표 한 장 주세요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 쭉 가세요 »", options: ["tout droit", "demi-tour", "à gauche"], reponse: "tout droit" },
    { type: "dictee", audio: "저기에서 세워 주세요.", traduction: "Arrêtez-vous là-bas, s'il vous plaît.", reponses: ["저기에서 세워 주세요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« en métro »", options: ["지하철로", "지하철으로", "지하철에"], reponse: "지하철로" },
    { type: "ecoute", audio: "버스로 얼마나 걸려요?", traduction: "Combien de temps ça prend en bus ?", options: ["버스로 얼마나 걸려요?", "다음 정류장에서 내리세요.", "지하철역이 어디예요?"], reponse: "버스로 얼마나 걸려요?" },
    { type: "traduction", sens: "fr-en", question: "Combien de temps ça prend ?", reponses: ["얼마나 걸려요? / 시간이 얼마나 걸려요?"] },
    { type: "ordre", question: "Où est la station de métro ?", mots: ["지하철역이", "어디예요?"], reponses: ["지하철역이 어디예요?"] },
    { type: "dictee", audio: "다음 정류장에서 내리세요.", traduction: "Descendez au prochain arrêt.", reponses: ["다음 정류장에서 내리세요."] },
  ],
});
