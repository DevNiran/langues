Cours.lecon("coreen", {
  id: "c1-u05-l01",
  titre: "Rédiger un essai",
  objectifs: ["Employer le style en -다", "Structurer trois parties", "Nuancer une thèse"],
  vocabulaire: [
    { id: "ko.yeonghyangeul-michida", en: "영향을 미치다", rom: "yeonghyangeul michida", fr: "influencer", exemple: { en: "광고는 소비에 큰 영향을 미친다.", rom: "gwanggoneun sobie keun yeonghyangeul michinda.", fr: "La publicité influence fortement la consommation." } },
    { id: "ko.jujanghada", en: "주장하다", rom: "jujanghada", fr: "soutenir, affirmer", exemple: { en: "일부 전문가는 반대로 주장한다.", rom: "ilbu jeonmunganeun bandaero jujanghanda.", fr: "Certains experts soutiennent le contraire." } },
    { id: "ko.piryoga-itda", en: "필요가 있다", rom: "piryoga itda", fr: "il est nécessaire", exemple: { en: "이 문제를 다시 생각할 필요가 있다.", rom: "i munjereul dasi saenggakal piryoga itda.", fr: "Il est nécessaire de repenser ce problème." } },
    { id: "ko.e-ttareumyeon", en: "에 따르면", rom: "e ttareumyeon", fr: "selon", exemple: { en: "조사에 따르면 절반이 반대한다.", rom: "josae ttareumyeon jeolbani bandaehanda.", fr: "Selon une enquête, la moitié est contre." } },
    { id: "ko.go-bol-su-itda", en: "고 볼 수 있다", rom: "go bol su itda", fr: "on peut considérer que", exemple: { en: "이것은 성공이라고 볼 수 있다.", rom: "igeoseun seonggongirago bol su itda.", fr: "On peut considérer cela comme un succès." } },
    { id: "ko.gyeollonjeogeuro", en: "결론적으로", rom: "gyeollonjeogeuro", fr: "en conclusion", exemple: { en: "결론적으로 교육이 가장 중요하다.", rom: "gyeollonjeogeuro gyoyugi gajang jungyohada.", fr: "En conclusion, l'éducation est le plus important." } },
  ],
  grammaire: `## Le style écrit : -(느)ㄴ다
| | Verbe | Adjectif | Nom |
|---|---|---|---|
| présent | *간다, 먹는다* | *크다* | *학생이다* |
| passé | *갔다* | *컸다* | *학생이었다* |
| négation | *가지 않는다* | *크지 않다* | *학생이 아니다* |

Pas de *저*, pas de *-요* : on écrit *나* ou *필자* (pilja, l'auteur), ou rien.

## Le plan
1. **서론** (seoron) : *최근 … 에 대한 관심이 높아지고 있다.* (gwansimi nopajigo itda) — L'intérêt pour… grandit.
2. **본론** (bollon) : *첫째* (cheotjjae)…, *둘째* (duljjae)…, *마지막으로*…
3. **결론** (gyeollon) : *이상에서 살펴본 바와 같이…* (isangeseo salpyeobon bawa gachi) — Comme on vient de le voir…

## Nuancer
- *-(으)ㄹ 수도 있다* — il se peut que
- *-는 것은 아니다* — ce n'est pas que : *모두 그런 **것은 아니다*** (modu geureon geoseun anida) ce n'est pas le cas de tous
- *어느 정도* (eoneu jeongdo) — dans une certaine mesure
- *-(으)ㄴ/는 셈이다* (semida) — cela revient à

## Changer de mot
| Oral | Écrit |
|---|---|
| *되게, 진짜* | *매우* (maeu) |
| *근데* | *그러나* |
| *-한테* | *-에게* |
| *이랑, 하고* | *와 / 과* |
| *좀* | *다소* (daso) |`,
  romanisation: {"매우 중요하다":"maeu jungyohada","진짜 중요해요":"jinjja jungyohaeyo","되게 중요하거든요":"doege jungyohageodeunyo","따르면":"ttareumyeon","먹는다":"meongneunda","먹다":"meokda","먹은다":"meogeunda","미친다":"michinda","이 문제를 다시 생각할 필요가 있다.":"i munjereul dasi saenggakal piryoga itda.","이 문제를 다시 생각할 필요가 있습니다.":"i munjereul dasi saenggakal piryoga itseumnida."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Dans un essai, on écrit", options: ["매우 중요하다", "진짜 중요해요", "되게 중요하거든요"], reponse: "매우 중요하다" },
    { type: "paires", paires: [["영향을 미치다", "influencer"], ["주장하다", "soutenir, affirmer"], ["필요가 있다", "il est nécessaire"], ["에 따르면", "selon"], ["고 볼 수 있다", "on peut considérer que"]] },
    { type: "trous", question: "조사에 ___ 절반이 반대한다.", indice: "selon", reponses: ["따르면"] },
    { type: "ordre", question: "La publicité influence fortement la consommation.", mots: ["광고는", "소비에", "큰", "영향을", "미친다."], reponses: ["광고는 소비에 큰 영향을 미친다."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "먹다, style écrit au présent :", options: ["먹는다", "먹다", "먹은다"], reponse: "먹는다" },
    { type: "dictee", audio: "일부 전문가는 반대로 주장한다.", traduction: "Certains experts soutiennent le contraire.", reponses: ["일부 전문가는 반대로 주장한다."] },
    { type: "trous", question: "광고는 소비에 영향을 ___.", indice: "influence", reponses: ["미친다"] },
    { type: "ecoute", audio: "이 문제를 다시 생각할 필요가 있다.", traduction: "Il est nécessaire de repenser ce problème.", options: ["이 문제를 다시 생각할 필요가 있다.", "조사에 따르면 절반이 반대한다.", "이것은 성공이라고 볼 수 있다."], reponse: "이 문제를 다시 생각할 필요가 있다." },
    { type: "traduction", sens: "fr-en", question: "Il est nécessaire de repenser ce problème.", reponses: ["이 문제를 다시 생각할 필요가 있다. / 이 문제를 다시 생각할 필요가 있습니다."] },
    { type: "ordre", question: "En conclusion, l'éducation est le plus important.", mots: ["결론적으로", "교육이", "가장", "중요하다."], reponses: ["결론적으로 교육이 가장 중요하다."] },
    { type: "dictee", audio: "이것은 성공이라고 볼 수 있다.", traduction: "On peut considérer cela comme un succès.", reponses: ["이것은 성공이라고 볼 수 있다."] },
  ],
});
