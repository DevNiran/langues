Cours.lecon("coreen", {
  id: "a1-u09-l01",
  titre: "Le passé poli",
  objectifs: ["Former le passé poli", "Reconnaître les contractions", "Raconter sa journée"],
  vocabulaire: [
    { id: "ko.gasseoyo", en: "갔어요", rom: "gasseoyo", fr: "suis allé(e)", exemple: { en: "어제 시장에 갔어요.", rom: "eoje sijange gasseoyo.", fr: "Hier, je suis allé au marché." } },
    { id: "ko.meogeosseoyo", en: "먹었어요", rom: "meogeosseoyo", fr: "ai mangé", note: "Une façon de prendre des nouvelles !", exemple: { en: "점심 먹었어요?", rom: "jeomsim meogeosseoyo?", fr: "Tu as déjeuné ?" } },
    { id: "ko.haesseoyo", en: "했어요", rom: "haesseoyo", fr: "ai fait", exemple: { en: "숙제를 다 했어요.", rom: "sukjereul da haesseoyo.", fr: "J'ai fini mes devoirs." } },
    { id: "ko.eoje", en: "어제", rom: "eoje", fr: "hier", exemple: { en: "어제는 비가 왔어요.", rom: "eojeneun biga wasseoyo.", fr: "Hier, il a plu." } },
    { id: "ko.jinanju", en: "지난주", rom: "jinanju", fr: "la semaine dernière", exemple: { en: "지난주에 친구를 만났어요.", rom: "jinanjue chingureul mannasseoyo.", fr: "J'ai vu un ami la semaine dernière." } },
    { id: "ko.jaemiisseosseoyo", en: "재미있었어요", rom: "jaemiisseosseoyo", fr: "c'était amusant", exemple: { en: "여행은 정말 재미있었어요.", rom: "yeohaengeun jeongmal jaemiisseosseoyo.", fr: "Le voyage était vraiment amusant." } },
  ],
  grammaire: `## Le présent + ㅆ어요
| Radical | Présent | Passé |
|---|---|---|
| *가-* | *가요* | *갔**어요*** |
| *먹-* | *먹어요* | *먹**었어요*** |
| *보-* | *봐요* | *봤**어요*** (bwasseoyo) |
| *마시-* | *마셔요* | *마셨**어요*** (masyeosseoyo) |
| *하-* | *해요* | *했**어요*** |

Astuce : retirez *요*, ajoutez **ㅆ어요** : *가 → 갔어요*.

## Être au passé
| Consonne | Voyelle |
|---|---|
| *학생**이었어요*** (haksaengieosseoyo) | *의사**였어요*** (uisayeosseoyo) |

## Négatif
*안 갔어요* / *가지 않았어요* (gaji anasseoyo) ; *못 갔어요* : je n'ai pas pu

## Prononciation
*갔어요* se dit « ga-**sseo**-yo » : un s appuyé.`,
  romanisation: {"갔어요":"gasseoyo","했어요":"haesseoyo","봤어요":"bwasseoyo","보었어요":"boeosseoyo","봐었어요":"bwaeosseoyo","점심 먹었어요?":"jeomsim meogeosseoyo","점심을 먹었어요?":"jeomsimeul meogeosseoyo","어제 영화를 봤어요.":"eoje yeonghwareul bwasseoyo","어제 영화 봤어요.":"eoje yeonghwa bwasseoyo"},
  exercices: [
    { type: "trous", question: "어제 시장에 ___. (가다)", indice: "suis allé", reponses: ["갔어요"] },
    { type: "paires", paires: [["갔어요", "suis allé(e)"], ["먹었어요", "ai mangé"], ["했어요", "ai fait"], ["어제", "hier"], ["지난주", "la semaine dernière"]] },
    { type: "trous", question: "숙제를 다 ___. (하다)", indice: "ai fait", reponses: ["했어요"] },
    { type: "ordre", question: "Hier, je suis allé au marché.", mots: ["어제", "시장에", "갔어요."], reponses: ["어제 시장에 갔어요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "passé de « 봐요 »", options: ["봤어요", "보었어요", "봐었어요"], reponse: "봤어요" },
    { type: "dictee", audio: "숙제를 다 했어요.", traduction: "J'ai fini mes devoirs.", reponses: ["숙제를 다 했어요."] },
    { type: "traduction", sens: "fr-en", question: "Tu as déjeuné ?", reponses: ["점심 먹었어요? / 점심을 먹었어요?"] },
    { type: "ecoute", audio: "어제는 비가 왔어요.", traduction: "Hier, il a plu.", options: ["어제는 비가 왔어요.", "지난주에 친구를 만났어요.", "여행은 정말 재미있었어요."], reponse: "어제는 비가 왔어요." },
    { type: "traduction", sens: "fr-en", question: "Hier, j'ai vu un film.", reponses: ["어제 영화를 봤어요. / 어제 영화 봤어요."] },
    { type: "ordre", question: "Le voyage était vraiment amusant.", mots: ["여행은", "정말", "재미있었어요."], reponses: ["여행은 정말 재미있었어요."] },
    { type: "dictee", audio: "지난주에 친구를 만났어요.", traduction: "J'ai vu un ami la semaine dernière.", reponses: ["지난주에 친구를 만났어요."] },
  ],
});
