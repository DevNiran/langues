Cours.lecon("coreen", {
  id: "b2-u03-l01",
  titre: "Expressions avancées",
  objectifs: ["Rejeter une faute sur une cause", "Ajouter une idée", "Exprimer un presque"],
  vocabulaire: [
    { id: "ko.neun-barame", en: "〜는 바람에", rom: "neun barame", fr: "à cause de (imprévu fâcheux)", exemple: { en: "늦잠을 자는 바람에 지각했어요.", rom: "neutjameul janeun barame jigakaesseoyo.", fr: "Je ne me suis pas réveillé, du coup je suis arrivé en retard." } },
    { id: "ko.eul-ppunman-anira", en: "〜(으)ㄹ 뿐만 아니라", rom: "eul ppunman anira", fr: "non seulement… mais aussi", exemple: { en: "예쁠 뿐만 아니라 똑똑해요.", rom: "yeppeul ppunman anira ttokttokaeyo.", fr: "Elle est non seulement jolie, mais aussi intelligente." } },
    { id: "ko.eul-ppeonhaesseoyo", en: "〜(으)ㄹ 뻔했어요", rom: "eul ppeonhaesseoyo", fr: "avoir failli", exemple: { en: "넘어질 뻔했어요. 조심하세요.", rom: "neomeojil ppeonhaesseoyo. josimhaseyo.", fr: "J'ai failli tomber. Faites attention." } },
    { id: "ko.deokbune", en: "덕분에", rom: "deokbune", fr: "grâce à", exemple: { en: "선생님 덕분에 합격했어요.", rom: "seonsaengnim deokbune hapgyeokaesseoyo.", fr: "J'ai réussi grâce à vous, professeur." } },
    { id: "ko.eun-b2-u03-l01", en: "〜(으)ㄴ / 는 척하다", rom: "eun / neun cheokada", fr: "faire semblant de", exemple: { en: "자는 척하지 마세요.", rom: "janeun cheokaji maseyo.", fr: "Ne faites pas semblant de dormir." } },
    { id: "ko.eulsurok", en: "〜(으)ㄹ수록", rom: "eulsurok", fr: "plus… plus", exemple: { en: "들을수록 좋은 노래예요.", rom: "deureulsurok joeun noraeyeyo.", fr: "Plus on écoute cette chanson, plus elle est belle." } },
  ],
  grammaire: `## Grâce à, à cause de
| Expression | Ton |
|---|---|
| nom + *덕분에* | positif, reconnaissance |
| nom + *때문에* | neutre ou négatif |
| *-는 바람에* | imprévu fâcheux, indépendant de moi |
| *-느라고* (neurago) | j'étais occupé à… : *공부하**느라고** 못 잤어요* |

## Plus… plus
*-(으)면 -(으)ㄹ수록* : *보**면** 볼**수록** 예뻐요.* (bomyeon bolsurok yeppeoyo)

## Autres expressions très utiles
| | |
|---|---|
| *-(으)ㄹ 수밖에 없다* | ne pas pouvoir faire autrement que |
| *-(으)ㄴ / 는데도* | alors que, bien que |
| *-자마자* | dès que : *도착하**자마자*** |
| *-다가* | en plein milieu de : *자**다가** 깼어요* je me suis réveillé en pleine nuit |`,
  romanisation: {"덕분":"deokbun","수록":"surok","는 바람에":"neun barame","덕분에":"deokbune","뿐만 아니라":"ppunman anira","자는 척하지 마세요.":"janeun cheokaji maseyo","자는 척하지 마요.":"janeun cheokaji mayo"},
  exercices: [
    { type: "trous", question: "선생님 ___에 합격했어요.", indice: "grâce à", reponses: ["덕분"] },
    { type: "paires", paires: [["〜는 바람에", "à cause de (imprévu fâcheux)"], ["〜(으)ㄹ 뿐만 아니라", "non seulement… mais aussi"], ["〜(으)ㄹ 뻔했어요", "avoir failli"], ["덕분에", "grâce à"], ["〜(으)ㄴ / 는 척하다", "faire semblant de"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 넘어질 뻔했어요 »", options: ["j'ai failli tomber", "je suis tombé", "je vais tomber"], reponse: "j'ai failli tomber" },
    { type: "ordre", question: "Je ne me suis pas réveillé, du coup je suis arrivé en retard.", mots: ["늦잠을", "자는", "바람에", "지각했어요."], reponses: ["늦잠을 자는 바람에 지각했어요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 도착하자마자 »", options: ["dès l'arrivée", "avant l'arrivée", "malgré l'arrivée"], reponse: "dès l'arrivée" },
    { type: "dictee", audio: "예쁠 뿐만 아니라 똑똑해요.", traduction: "Elle est non seulement jolie, mais aussi intelligente.", reponses: ["예쁠 뿐만 아니라 똑똑해요."] },
    { type: "trous", question: "들을___ 좋은 노래예요.", indice: "plus… plus", reponses: ["수록"] },
    { type: "ecoute", audio: "넘어질 뻔했어요. 조심하세요.", traduction: "J'ai failli tomber. Faites attention.", options: ["넘어질 뻔했어요. 조심하세요.", "선생님 덕분에 합격했어요.", "자는 척하지 마세요."], reponse: "넘어질 뻔했어요. 조심하세요." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Un imprévu vous a mis en retard :", options: ["는 바람에", "덕분에", "뿐만 아니라"], reponse: "는 바람에" },
    { type: "ordre", question: "Plus on écoute cette chanson, plus elle est belle.", mots: ["들을수록", "좋은", "노래예요."], reponses: ["들을수록 좋은 노래예요."] },
    { type: "traduction", sens: "fr-en", question: "Ne faites pas semblant de dormir.", reponses: ["자는 척하지 마세요. / 자는 척하지 마요."] },
    { type: "dictee", audio: "자는 척하지 마세요.", traduction: "Ne faites pas semblant de dormir.", reponses: ["자는 척하지 마세요."] },
  ],
});
