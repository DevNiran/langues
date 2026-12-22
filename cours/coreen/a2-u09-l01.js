Cours.lecon("coreen", {
  id: "a2-u09-l01",
  titre: "En voyage",
  objectifs: ["Prendre les transports", "Demander son chemin", "Arriver à l'hôtel"],
  vocabulaire: [
    { id: "ko.jihacheol", en: "지하철", rom: "jihacheol", fr: "métro", exemple: { en: "지하철역이 어디예요?", rom: "jihacheollyeogi eodiyeyo?", fr: "Où est la station de métro ?" } },
    { id: "ko.garatada", en: "갈아타다", rom: "garatada", fr: "prendre une correspondance", exemple: { en: "시청역에서 갈아타세요.", rom: "sicheongyeogeseo garataseyo.", fr: "Changez à la station City Hall." } },
    { id: "ko.pyo", en: "표", rom: "pyo", fr: "billet", exemple: { en: "부산 가는 표 한 장 주세요.", rom: "busan ganeun pyo han jang juseyo.", fr: "Un billet pour Busan, s'il vous plaît." } },
    { id: "ko.oreunjjok", en: "오른쪽", rom: "oreunjjok", fr: "droite", note: "Gauche : 왼쪽 (oenjjok).", exemple: { en: "오른쪽으로 가세요.", rom: "oreunjjogeuro gaseyo.", fr: "Allez à droite." } },
    { id: "ko.yeyak", en: "예약", rom: "yeyak", fr: "réservation", exemple: { en: "예약했어요. 뒤퐁이에요.", rom: "yeyakaesseoyo. dwipongieyo.", fr: "J'ai réservé. C'est au nom de Dupont." } },
    { id: "ko.sewo-juseyo", en: "세워 주세요", rom: "sewo juseyo", fr: "arrêtez-vous (taxi)", exemple: { en: "저기에서 세워 주세요.", rom: "jeogieseo sewo juseyo.", fr: "Arrêtez-vous là-bas, s'il vous plaît." } },
  ],
  grammaire: `## Se déplacer
| Coréen | Français |
|---|---|
| *어떻게 가요?* (eotteoke gayo) | Comment y va-t-on ? |
| *얼마나 걸려요?* (eolmana geollyeoyo) | Combien de temps ça prend ? |
| *쭉 가세요.* (jjuk gaseyo) | Allez tout droit. |
| *이 버스 강남 가요?* | Ce bus va-t-il à Gangnam ? |
| *다음 역은…* (daeum yeogeun) | La prochaine station est… |

## Vers : (으)로
*왼쪽**으로***, *서울**로*** : direction ; et moyen : *버스**로*** en bus

## À l'hôtel
- *체크인하고 싶어요.* (chekeuinhago sipeoyo)
- *와이파이 비밀번호가 뭐예요?* (waipai bimilbeonhoga mwoyeyo) — le mot de passe du wifi
- *방이 추워요.* (bangi chuwoyo) — la chambre est froide

## Bon à savoir
La carte **T-money** marche dans le métro, le bus et le taxi. Les places rose et jaune du métro sont **réservées**.`,
  romanisation: {"갈아타세요":"garataseyo","으로":"euro","지하철역이 어디예요?":"jihacheollyeogi eodiyeyo","지하철역이 어디에 있어요?":"jihacheollyeogi eodie isseoyo","지하철역 어디예요?":"jihacheollyeok eodiyeyo","얼마나 걸려요?":"eolmana geollyeoyo","시간이 얼마나 걸려요?":"sigani eolmana geollyeoyo"},
  exercices: [
    { type: "trous", question: "시청역에서 ___.", indice: "changez", reponses: ["갈아타세요"] },
    { type: "paires", paires: [["지하철", "métro"], ["갈아타다", "prendre une correspondance"], ["표", "billet"], ["오른쪽", "droite"], ["예약", "réservation"]] },
    { type: "trous", question: "오른쪽___ 가세요.", indice: "vers", reponses: ["으로"] },
    { type: "ordre", question: "Un billet pour Busan, s'il vous plaît.", mots: ["부산", "가는", "표", "한", "장", "주세요."], reponses: ["부산 가는 표 한 장 주세요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 쭉 가세요 »", options: ["tout droit", "demi-tour", "à gauche"], reponse: "tout droit" },
    { type: "dictee", audio: "저기에서 세워 주세요.", traduction: "Arrêtez-vous là-bas, s'il vous plaît.", reponses: ["저기에서 세워 주세요."] },
    { type: "traduction", sens: "fr-en", question: "Où est la station de métro ?", reponses: ["지하철역이 어디예요? / 지하철역이 어디에 있어요? / 지하철역 어디예요?"] },
    { type: "ecoute", audio: "지하철역이 어디예요?", traduction: "Où est la station de métro ?", options: ["지하철역이 어디예요?", "시청역에서 갈아타세요.", "오른쪽으로 가세요."], reponse: "지하철역이 어디예요?" },
    { type: "traduction", sens: "fr-en", question: "Combien de temps ça prend ?", reponses: ["얼마나 걸려요? / 시간이 얼마나 걸려요?"] },
    { type: "ordre", question: "Allez à droite.", mots: ["오른쪽으로", "가세요."], reponses: ["오른쪽으로 가세요."] },
    { type: "dictee", audio: "시청역에서 갈아타세요.", traduction: "Changez à la station City Hall.", reponses: ["시청역에서 갈아타세요."] },
  ],
});
