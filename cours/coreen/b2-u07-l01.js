Cours.lecon("coreen", {
  id: "b2-u07-l01",
  titre: "기, 음, 는 것",
  objectifs: ["Choisir la bonne forme", "Lire les notes et panneaux", "Employer les tournures figées"],
  vocabulaire: [
    { id: "ko.baeugi", en: "배우기", rom: "baeugi", fr: "le fait d'apprendre", exemple: { en: "한국어는 배우기 어려워요.", rom: "hangugeoneun baeugi eoryeowoyo.", fr: "Le coréen est difficile à apprendre." } },
    { id: "ko.geonneun-geot", en: "걷는 것", rom: "geonneun geot", fr: "marcher, le fait de marcher", exemple: { en: "저는 걷는 것을 좋아해요.", rom: "jeoneun geonneun geoseul joahaeyo.", fr: "J'aime marcher." } },
    { id: "ko.sijakagiro-hada", en: "시작하기로 하다", rom: "sijakagiro hada", fr: "décider de commencer", exemple: { en: "운동을 시작하기로 했어요.", rom: "undongeul sijakagiro haesseoyo.", fr: "J'ai décidé de me mettre au sport." } },
    { id: "ko.useum", en: "웃음", rom: "useum", fr: "rire", exemple: { en: "아기 웃음이 정말 예뻐요.", rom: "agi useumi jeongmal yeppeoyo.", fr: "Le rire du bébé est vraiment beau." } },
    { id: "ko.churip-geumji", en: "출입 금지", rom: "churip geumji", fr: "entrée interdite", exemple: { en: "여기는 출입 금지예요.", rom: "yeogineun churip geumjiyeyo.", fr: "L'entrée est interdite ici." } },
    { id: "ko.gi-sijakada", en: "기 시작하다", rom: "gi sijakada", fr: "se mettre à", exemple: { en: "갑자기 비가 오기 시작했어요.", rom: "gapjagi biga ogi sijakaesseoyo.", fr: "Il s'est mis à pleuvoir soudainement." } },
  ],
  grammaire: `## Trois nominalisations
| Forme | Idée | Avec |
|---|---|---|
| *-는 것* | passe-partout | *좋아하다, 알다, 중요하다* |
| *-기* | action, but, activité | *쉽다, 어렵다, 시작하다, 싫다, 바라다* |
| *-(으)ㅁ* | fait établi, écrit | notes, dictionnaires, *틀림없다* |

À l'oral, *것이* devient *게*, *것을* devient *걸* : *걷는 **게** 좋아요* (geonneun ge joayo).

## Tournures avec -기
- *-기**로 하다*** — décider de
- *-기 **시작하다*** — se mettre à
- *-기 **바라다*** — souhaiter : *오시**기 바랍니다***
- *-기**만 하다*** — ne faire que : *웃**기만 해요*** (utgiman haeyo) il ne fait que rire
- *-기는요* — pensez-vous ! : *잘하**기는요**!* (jalhagineunyo) réponse modeste à un compliment

## Notes en -음
*내일 회의 있**음**.* (naeil hoeui isseum) — Réunion demain. *담배 피우지 말 것.* (dambae piuji mal geot) — Ne pas fumer.

## Devenus des noms
*웃다 → 웃음* ; *울다 → 울음* pleurs ; *꾸다 → 꿈* rêve ; *추다 → 춤* danse ; *자다 → 잠* sommeil ; *믿다 → 믿음* foi ; *말하기, 듣기, 읽기, 쓰기* : les quatre épreuves d'un examen.`,
  romanisation: {"기":"gi","했어요":"haesseoyo","잘하기는요.":"jalhagineunyo.","잘하기로 해요.":"jalhagiro haeyo.","잘함.":"jalham.","저는 걷는 것을 좋아해요.":"jeoneun geonneun geoseul joahaeyo.","걷는 것을 좋아해요.":"geonneun geoseul joahaeyo.","걷는 걸 좋아해요.":"geonneun geol joahaeyo.","저는 걷는 걸 좋아해요.":"jeoneun geonneun geol joahaeyo."},
  exercices: [
    { type: "trous", question: "한국어는 배우___ 쉬워요.", indice: "à (apprendre)", reponses: ["기"] },
    { type: "paires", paires: [["배우기", "le fait d'apprendre"], ["걷는 것", "marcher, le fait de marcher"], ["시작하기로 하다", "décider de commencer"], ["웃음", "rire"], ["출입 금지", "entrée interdite"]] },
    { type: "trous", question: "운동을 하기로 ___.", indice: "j'ai décidé", reponses: ["했어요"] },
    { type: "ordre", question: "Le coréen est difficile à apprendre.", mots: ["한국어는", "배우기", "어려워요."], reponses: ["한국어는 배우기 어려워요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "On vous félicite. Réponse modeste :", options: ["잘하기는요.", "잘하기로 해요.", "잘함."], reponse: "잘하기는요." },
    { type: "dictee", audio: "저는 걷는 것을 좋아해요.", traduction: "J'aime marcher.", reponses: ["저는 걷는 것을 좋아해요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Sur un tableau de bureau : « 내일 회의 있음 »", options: ["Réunion demain.", "Pas de réunion demain.", "Y a-t-il une réunion demain ?"], reponse: "Réunion demain." },
    { type: "ecoute", audio: "운동을 시작하기로 했어요.", traduction: "J'ai décidé de me mettre au sport.", options: ["운동을 시작하기로 했어요.", "아기 웃음이 정말 예뻐요.", "여기는 출입 금지예요."], reponse: "운동을 시작하기로 했어요." },
    { type: "traduction", sens: "fr-en", question: "J'aime marcher.", reponses: ["저는 걷는 것을 좋아해요. / 걷는 것을 좋아해요. / 걷는 걸 좋아해요. / 저는 걷는 걸 좋아해요."] },
    { type: "ordre", question: "Il s'est mis à pleuvoir soudainement.", mots: ["갑자기", "비가", "오기", "시작했어요."], reponses: ["갑자기 비가 오기 시작했어요."] },
    { type: "dictee", audio: "여기는 출입 금지예요.", traduction: "L'entrée est interdite ici.", reponses: ["여기는 출입 금지예요."] },
  ],
});
