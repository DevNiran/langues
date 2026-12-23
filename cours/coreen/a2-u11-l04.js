Cours.lecon("coreen", {
  id: "a2-u11-l04",
  titre: "비가 와요 : la météo",
  objectifs: ["Parler du temps", "Nommer les saisons", "Dire qu'on a froid ou chaud"],
  vocabulaire: [
    { id: "ko.nalssi", en: "날씨", rom: "nalssi", fr: "temps (météo)", exemple: { en: "오늘 날씨가 어때요?", rom: "oneul nalssiga eottaeyo?", fr: "Quel temps fait-il aujourd'hui ?" } },
    { id: "ko.biga-oda", en: "비가 오다", rom: "biga oda", fr: "pleuvoir", note: "Mot à mot : la pluie vient.", exemple: { en: "밖에 비가 와요.", rom: "bakke biga wayo.", fr: "Il pleut dehors." } },
    { id: "ko.nuni-oda", en: "눈이 오다", rom: "nuni oda", fr: "neiger", exemple: { en: "겨울에 눈이 많이 와요.", rom: "gyeoure nuni mani wayo.", fr: "En hiver, il neige beaucoup." } },
    { id: "ko.chupda", en: "춥다", rom: "chupda", fr: "(il fait) froid", exemple: { en: "어제는 정말 추웠어요.", rom: "eojeneun jeongmal chuwosseoyo.", fr: "Hier, il faisait vraiment froid." } },
    { id: "ko.deopda", en: "덥다", rom: "deopda", fr: "(il fait) chaud", exemple: { en: "여름은 덥고 습해요.", rom: "yeoreumeun deopgo seupaeyo.", fr: "L'été est chaud et humide." } },
    { id: "ko.baram", en: "바람", rom: "baram", fr: "vent", exemple: { en: "바람이 많이 불어요.", rom: "barami mani bureoyo.", fr: "Il y a beaucoup de vent." } },
  ],
  grammaire: `## La pluie « vient », le vent « souffle »
| Coréen | Français |
|---|---|
| *비가 **와요*** | il pleut |
| *눈이 **와요*** | il neige |
| *바람이 **불어요*** | il y a du vent |
| *날씨가 **맑아요*** malgayo | il fait beau, clair |
| *날씨가 **흐려요*** heuryeoyo | il fait gris |

## Froid : trois mots
| Mot | Pour |
|---|---|
| *춥다* chupda | l'air, mon corps |
| *차갑다* chagapda | un objet au toucher |
| *시원하다* siwonhada | frais, agréable |

Même chose pour le chaud : *덥다* (l'air), *뜨겁다* tteugeopda (brûlant), *따뜻하다* ttatteuthada (doux).

## Les saisons
*봄* (bom) printemps, *여름* (yeoreum) été, *가을* (gaeul) automne, *겨울* (gyeoul) hiver. En hiver = *겨울**에***.

## Le ㅂ qui change
*춥다 → 추**워**요* (chuwoyo), *덥다 → 더**워**요* (deowoyo)`,
  romanisation: {"와요":"wayo","불어요":"bureoyo","춥다":"chupda","추다":"chuda","추워다":"chuwoda","뜨거워요":"tteugeowoyo","더워요":"deowoyo","추워요":"chuwoyo","오늘 날씨가 어때요?":"oneul nalssiga eottaeyo?","오늘 날씨 어때요?":"oneul nalssi eottaeyo?"},
  exercices: [
    { type: "trous", question: "밖에 비가 ___.", indice: "vient", reponses: ["와요"] },
    { type: "paires", paires: [["날씨", "temps (météo)"], ["비가 오다", "pleuvoir"], ["눈이 오다", "neiger"], ["춥다", "(il fait) froid"], ["덥다", "(il fait) chaud"]] },
    { type: "trous", question: "바람이 많이 ___.", indice: "souffle", reponses: ["불어요"] },
    { type: "ordre", question: "Quel temps fait-il aujourd'hui ?", mots: ["오늘", "날씨가", "어때요?"], reponses: ["오늘 날씨가 어때요?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 추워요 » vient de", options: ["춥다", "추다", "추워다"], reponse: "춥다" },
    { type: "dictee", audio: "밖에 비가 와요.", traduction: "Il pleut dehors.", reponses: ["밖에 비가 와요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Une soupe brûlante est", options: ["뜨거워요", "더워요", "추워요"], reponse: "뜨거워요" },
    { type: "ecoute", audio: "겨울에 눈이 많이 와요.", traduction: "En hiver, il neige beaucoup.", options: ["겨울에 눈이 많이 와요.", "어제는 정말 추웠어요.", "여름은 덥고 습해요."], reponse: "겨울에 눈이 많이 와요." },
    { type: "traduction", sens: "fr-en", question: "Quel temps fait-il aujourd'hui ?", reponses: ["오늘 날씨가 어때요? / 오늘 날씨 어때요?"] },
    { type: "ordre", question: "Il y a beaucoup de vent.", mots: ["바람이", "많이", "불어요."], reponses: ["바람이 많이 불어요."] },
    { type: "dictee", audio: "여름은 덥고 습해요.", traduction: "L'été est chaud et humide.", reponses: ["여름은 덥고 습해요."] },
  ],
});
