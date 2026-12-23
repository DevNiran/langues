Cours.lecon("coreen", {
  id: "b2-u06-l01",
  titre: "에도 불구하고, 반면에, 위해서",
  objectifs: ["Concéder et opposer", "Exprimer le but", "Construire un paragraphe"],
  vocabulaire: [
    { id: "ko.bulguhago", en: "불구하고", rom: "bulguhago", fr: "malgré", exemple: { en: "비가 오는데도 불구하고 많이 왔어요.", rom: "biga oneundedo bulguhago mani wasseoyo.", fr: "Malgré la pluie, beaucoup de gens sont venus." } },
    { id: "ko.banmyeone", en: "반면에", rom: "banmyeone", fr: "en revanche", exemple: { en: "값은 싼 반면에 질이 나빠요.", rom: "gapseun ssan banmyeone jiri nappayo.", fr: "Le prix est bas, en revanche la qualité est mauvaise." } },
    { id: "ko.wihaeseo", en: "위해서", rom: "wihaeseo", fr: "pour, afin de", exemple: { en: "건강을 위해서 매일 걸어요.", rom: "geongangeul wihaeseo maeil georeoyo.", fr: "Je marche tous les jours pour ma santé." } },
    { id: "ko.daesin", en: "대신", rom: "daesin", fr: "au lieu de, à la place", exemple: { en: "커피 대신 물을 마셔요.", rom: "keopi daesin mureul masyeoyo.", fr: "Je bois de l'eau au lieu du café." } },
    { id: "ko.ppunman-anira", en: "뿐만 아니라", rom: "ppunman anira", fr: "non seulement", exemple: { en: "노래뿐만 아니라 춤도 잘 춰요.", rom: "noraeppunman anira chumdo jal chwoyo.", fr: "Non seulement il chante bien, mais il danse bien aussi." } },
    { id: "ko.ttaraseo", en: "따라서", rom: "ttaraseo", fr: "par conséquent", exemple: { en: "따라서 계획을 바꿔야 합니다.", rom: "ttaraseo gyehoegeul bakkwoya hamnida.", fr: "Par conséquent, nous devons changer de plan." } },
  ],
  grammaire: `## Concéder
| Forme | Registre |
|---|---|
| *-지만* | courant |
| *-(으)ㄴ/는데도* | bien que (résultat inattendu) |
| *-(으)ㅁ에도 불구하고* | écrit |
| *아무리 -아/어도* | *아무리 바빠**도*** (amuri bappado) si occupé qu'on soit |

## But
- nom : *가족**을 위해서*** (gajogeul wihaeseo) — pour la famille
- verbe : *배우**기 위해서*** (baeugi wihaeseo) — afin d'apprendre
- pour que : *잘 들리**도록*** (jal deullidorok) — pour qu'on entende bien
- plus simple : *배우**려고*** (baeuryeogo)

## Opposer, remplacer
- *-(으)ㄴ/는 **반면에*** — tandis que
- *-는 **대신에*** — au lieu de
- *오히려* (ohiryeo) — au contraire, plutôt

## En tête de phrase
| Oral | Écrit |
|---|---|
| *그래서* donc | *따라서* |
| *그런데* mais | *그러나* (geureona), *하지만* |
| *그리고* et | *또한* (ttohan) |
| *그러니까* | *즉* (jeuk) c'est-à-dire |`,
  romanisation: {"위해서":"wihaeseo","위해":"wihae","대신":"daesin","대신에":"daesine","아무리 바빠도":"amuri bappado","아무리 바빠서":"amuri bappaseo","바쁘기 위해서":"bappeugi wihaeseo","따라서":"ttaraseo","그런데":"geureonde","오히려":"ohiryeo","노래뿐만 아니라 춤도 잘 춰요.":"noraeppunman anira chumdo jal chwoyo."},
  exercices: [
    { type: "trous", question: "건강을 ___ 운동해요.", indice: "pour", reponses: ["위해서 / 위해"] },
    { type: "paires", paires: [["불구하고", "malgré"], ["반면에", "en revanche"], ["위해서", "pour, afin de"], ["대신", "au lieu de, à la place"], ["뿐만 아니라", "non seulement"]] },
    { type: "trous", question: "커피 ___ 차를 마셔요.", indice: "au lieu de", reponses: ["대신 / 대신에"] },
    { type: "ordre", question: "Malgré la pluie, beaucoup de gens sont venus.", mots: ["비가", "오는데도", "불구하고", "많이", "왔어요."], reponses: ["비가 오는데도 불구하고 많이 왔어요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« si occupé qu'on soit »", options: ["아무리 바빠도", "아무리 바빠서", "바쁘기 위해서"], reponse: "아무리 바빠도" },
    { type: "dictee", audio: "값은 싼 반면에 질이 나빠요.", traduction: "Le prix est bas, en revanche la qualité est mauvaise.", reponses: ["값은 싼 반면에 질이 나빠요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Version écrite de 그래서 :", options: ["따라서", "그런데", "오히려"], reponse: "따라서" },
    { type: "ecoute", audio: "건강을 위해서 매일 걸어요.", traduction: "Je marche tous les jours pour ma santé.", options: ["건강을 위해서 매일 걸어요.", "커피 대신 물을 마셔요.", "노래뿐만 아니라 춤도 잘 춰요."], reponse: "건강을 위해서 매일 걸어요." },
    { type: "traduction", sens: "fr-en", question: "Non seulement il chante bien, mais il danse bien aussi.", reponses: ["노래뿐만 아니라 춤도 잘 춰요."] },
    { type: "ordre", question: "Par conséquent, nous devons changer de plan.", mots: ["따라서", "계획을", "바꿔야", "합니다."], reponses: ["따라서 계획을 바꿔야 합니다."] },
    { type: "dictee", audio: "노래뿐만 아니라 춤도 잘 춰요.", traduction: "Non seulement il chante bien, mais il danse bien aussi.", reponses: ["노래뿐만 아니라 춤도 잘 춰요."] },
  ],
});
