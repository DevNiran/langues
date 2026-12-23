Cours.lecon("coreen", {
  id: "b1-u08-l01",
  titre: "면서, 자마자, 다가",
  objectifs: ["Faire deux choses à la fois", "Enchaîner sans attendre", "Interrompre une action"],
  vocabulaire: [
    { id: "ko.deureumyeonseo", en: "들으면서", rom: "deureumyeonseo", fr: "en écoutant", exemple: { en: "음악을 들으면서 공부해요.", rom: "eumageul deureumyeonseo gongbuhaeyo.", fr: "J'étudie en écoutant de la musique." } },
    { id: "ko.dochakajamaja", en: "도착하자마자", rom: "dochakajamaja", fr: "dès l'arrivée", exemple: { en: "도착하자마자 전화하세요.", rom: "dochakajamaja jeonhwahaseyo.", fr: "Appelez-moi dès que vous arrivez." } },
    { id: "ko.gadaga", en: "가다가", rom: "gadaga", fr: "en y allant (interrompu)", exemple: { en: "집에 가다가 친구를 만났어요.", rom: "jibe gadaga chingureul mannasseoyo.", fr: "En rentrant chez moi, j'ai rencontré un ami." } },
    { id: "ko.jagi-jeone", en: "자기 전에", rom: "jagi jeone", fr: "avant de dormir", exemple: { en: "자기 전에 책을 읽어요.", rom: "jagi jeone chaegeul ilgeoyo.", fr: "Je lis avant de dormir." } },
    { id: "ko.meogeun-hue", en: "먹은 후에", rom: "meogeun hue", fr: "après avoir mangé", exemple: { en: "밥을 먹은 후에 약을 드세요.", rom: "babeul meogeun hue yageul deuseyo.", fr: "Prenez le médicament après avoir mangé." } },
    { id: "ko.dongan", en: "동안", rom: "dongan", fr: "pendant", exemple: { en: "방학 동안 여행을 했어요.", rom: "banghak dongan yeohaengeul haesseoyo.", fr: "J'ai voyagé pendant les vacances." } },
  ],
  grammaire: `## Le temps entre deux actions
| Forme | Sens |
|---|---|
| *-(으)면서* | en faisant (même sujet) |
| *-는 동안* | pendant que (sujets différents possibles) |
| *-자마자* | dès que |
| *-다가* | au milieu de l'action, changement |
| *-기 전에* | avant de |
| *-(으)ㄴ 후에 / 다음에* | après avoir |
| *-(으)ㄹ 때* | quand |

## -다가 : l'action s'interrompt
- *자**다가** 깼어요.* (jadaga kkaesseoyo) — Je me suis réveillé au milieu de mon sommeil.
- *똑바로 가**다가** 왼쪽으로 가세요.* (ttokbaro gadaga oenjjogeuro gaseyo) — Allez tout droit, puis tournez à gauche.

Avec un passé, l'action était finie : *갔**다가** 왔어요* (gatdaga wasseoyo) — j'y suis allé et j'en suis revenu. D'où *다녀오다*.

## Le même sujet
*-면서* exige le même sujet. Deux personnes : *내가 요리하**는 동안** 동생은 청소했어요.* (naega yorihaneun dongan dongsaengeun cheongsohaesseoyo) — Pendant que je cuisinais, mon petit frère faisait le ménage.`,
  romanisation: {"면서":"myeonseo","다가":"daga","눕자마자 잠들었어요.":"nupjamaja jamdeureosseoyo.","눕기 전에 잠들었어요.":"nupgi jeone jamdeureosseoyo.","누우면서 잠들었어요.":"nuumyeonseo jamdeureosseoyo.","자기 전에 책을 읽어요.":"jagi jeone chaegeul ilgeoyo.","저는 자기 전에 책을 읽어요.":"jeoneun jagi jeone chaegeul ilgeoyo.","-는 동안":"neun dongan","-(으)면서":"eumyeonseo","-자마자":"jamaja"},
  exercices: [
    { type: "trous", question: "음악을 들으___ 운동해요.", indice: "en écoutant", reponses: ["면서"] },
    { type: "paires", paires: [["들으면서", "en écoutant"], ["도착하자마자", "dès l'arrivée"], ["가다가", "en y allant (interrompu)"], ["자기 전에", "avant de dormir"], ["먹은 후에", "après avoir mangé"]] },
    { type: "trous", question: "집에 가___ 비를 만났어요.", indice: "en chemin (interrompu)", reponses: ["다가"] },
    { type: "ordre", question: "J'étudie en écoutant de la musique.", mots: ["음악을", "들으면서", "공부해요."], reponses: ["음악을 들으면서 공부해요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Dès que je me suis allongé, je me suis endormi. »", options: ["눕자마자 잠들었어요.", "눕기 전에 잠들었어요.", "누우면서 잠들었어요."], reponse: "눕자마자 잠들었어요." },
    { type: "dictee", audio: "집에 가다가 친구를 만났어요.", traduction: "En rentrant chez moi, j'ai rencontré un ami.", reponses: ["집에 가다가 친구를 만났어요."] },
    { type: "traduction", sens: "fr-en", question: "Je lis avant de dormir.", reponses: ["자기 전에 책을 읽어요. / 저는 자기 전에 책을 읽어요."] },
    { type: "ecoute", audio: "자기 전에 책을 읽어요.", traduction: "Je lis avant de dormir.", options: ["자기 전에 책을 읽어요.", "밥을 먹은 후에 약을 드세요.", "방학 동안 여행을 했어요."], reponse: "자기 전에 책을 읽어요." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Deux sujets différents : « pendant que »", options: ["-는 동안", "-(으)면서", "-자마자"], reponse: "-는 동안" },
    { type: "ordre", question: "J'ai voyagé pendant les vacances.", mots: ["방학", "동안", "여행을", "했어요."], reponses: ["방학 동안 여행을 했어요."] },
    { type: "dictee", audio: "밥을 먹은 후에 약을 드세요.", traduction: "Prenez le médicament après avoir mangé.", reponses: ["밥을 먹은 후에 약을 드세요."] },
  ],
});
