Cours.lecon("coreen", {
  id: "a2-u12-l04",
  titre: "누군가, 아무도, 모두 : quelqu'un, personne, tous",
  objectifs: ["Dire quelqu'un, quelque chose", "Dire personne, rien", "Dire tous et chacun"],
  vocabulaire: [
    { id: "ko.nugunga", en: "누군가", rom: "nugunga", fr: "quelqu'un", exemple: { en: "누군가 문을 두드려요.", rom: "nugunga muneul dudeuryeoyo.", fr: "Quelqu'un frappe à la porte." } },
    { id: "ko.amudo", en: "아무도", rom: "amudo", fr: "personne (+ négation)", exemple: { en: "집에 아무도 없어요.", rom: "jibe amudo eopseoyo.", fr: "Il n'y a personne à la maison." } },
    { id: "ko.amugeotdo", en: "아무것도", rom: "amugeotdo", fr: "rien (+ négation)", exemple: { en: "아무것도 안 먹었어요.", rom: "amugeotdo an meogeosseoyo.", fr: "Je n'ai rien mangé." } },
    { id: "ko.modu", en: "모두", rom: "modu", fr: "tous / en tout", exemple: { en: "모두 얼마예요?", rom: "modu eolmayeyo?", fr: "C'est combien en tout ?" } },
    { id: "ko.da", en: "다", rom: "da", fr: "tout / tous", exemple: { en: "숙제를 다 했어요.", rom: "sukjereul da haesseoyo.", fr: "J'ai fini tous mes devoirs." } },
    { id: "ko.amugeona", en: "아무거나", rom: "amugeona", fr: "n'importe quoi", exemple: { en: "저는 아무거나 괜찮아요.", rom: "jeoneun amugeona gwaenchanayo.", fr: "N'importe quoi me va." } },
    { id: "ko.dareun-saram", en: "다른 사람", rom: "dareun saram", fr: "quelqu'un d'autre", exemple: { en: "다른 사람에게 물어보세요.", rom: "dareun saramege mureoboseyo.", fr: "Demandez à quelqu'un d'autre." } },
  ],
  grammaire: `## Question, quelque, aucun, n'importe
| | Un | Aucun | Tout |
|---|---|---|---|
| qui | *누군가* | *아무도* | *아무나* |
| quoi | *뭔가* | *아무것도* | *아무거나* |
| où | *어딘가* | *아무 데도* | *아무 데나* |

Un = quelqu'un, quelque chose, quelque part ; Aucun = personne, rien, nulle part ; Tout = n'importe qui, quoi, où.

*아무도* exige toujours *안, 못* ou *없다*.

## À l'oral, le mot de question suffit
La voix fait la différence :
- *누가 왔**어요?*** (nuga wasseoyo) voix montante à la fin : Quelqu'un est venu ?
- ***누가** 왔어요?* voix haute sur *누가* : Qui est venu ?

## Tous, chaque
- *다, 모두* : tous, tout — devant le verbe
- *모든* (modeun) + nom : *모든 사람* tout le monde
- *-마다* : chaque — *사람**마다** 달라요.* (sarammada dallayo) — Ça dépend des gens.`,
  romanisation: {"아무도":"amudo","아무것도":"amugeotdo","모두 얼마예요?":"modu eolmayeyo?","다 얼마예요?":"da eolmayeyo?","전부 얼마예요?":"jeonbu eolmayeyo?"},
  exercices: [
    { type: "trous", question: "집에 ___ 없어요.", indice: "personne", reponses: ["아무도"] },
    { type: "paires", paires: [["누군가", "quelqu'un"], ["아무도", "personne (+ négation)"], ["아무것도", "rien (+ négation)"], ["모두", "tous / en tout"], ["다", "tout / tous"]] },
    { type: "trous", question: "___ 안 먹었어요.", indice: "rien", reponses: ["아무것도"] },
    { type: "ordre", question: "Quelqu'un frappe à la porte.", mots: ["누군가", "문을", "두드려요."], reponses: ["누군가 문을 두드려요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 아무거나 괜찮아요 »", options: ["N'importe quoi me va.", "Rien ne me va.", "Quelque chose ne va pas."], reponse: "N'importe quoi me va." },
    { type: "dictee", audio: "집에 아무도 없어요.", traduction: "Il n'y a personne à la maison.", reponses: ["집에 아무도 없어요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 사람마다 달라요 »", options: ["Ça dépend des gens.", "Personne n'est différent.", "Tout le monde est là."], reponse: "Ça dépend des gens." },
    { type: "ecoute", audio: "아무것도 안 먹었어요.", traduction: "Je n'ai rien mangé.", options: ["아무것도 안 먹었어요.", "숙제를 다 했어요.", "저는 아무거나 괜찮아요."], reponse: "아무것도 안 먹었어요." },
    { type: "traduction", sens: "fr-en", question: "C'est combien en tout ?", reponses: ["모두 얼마예요? / 다 얼마예요? / 전부 얼마예요?"] },
    { type: "ordre", question: "Demandez à quelqu'un d'autre.", mots: ["다른", "사람에게", "물어보세요."], reponses: ["다른 사람에게 물어보세요."] },
    { type: "dictee", audio: "저는 아무거나 괜찮아요.", traduction: "N'importe quoi me va.", reponses: ["저는 아무거나 괜찮아요."] },
  ],
});
