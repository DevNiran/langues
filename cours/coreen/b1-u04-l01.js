Cours.lecon("coreen", {
  id: "b1-u04-l01",
  titre: "네요, 지요, 잖아요 : le ton de la conversation",
  objectifs: ["Réagir à une découverte", "Chercher une confirmation", "Rappeler une évidence"],
  vocabulaire: [
    { id: "ko.neyo", en: "〜네요", rom: "neyo", fr: "tiens ! / dites donc", exemple: { en: "한국말 잘하시네요!", rom: "hangungmal jalhasineyo!", fr: "Vous parlez bien coréen, dites donc !" } },
    { id: "ko.jiyo", en: "〜지요 / 죠", rom: "jiyo / jyo", fr: "n'est-ce pas", exemple: { en: "오늘 날씨 좋죠?", rom: "oneul nalssi jochyo?", fr: "Il fait beau aujourd'hui, hein ?" } },
    { id: "ko.janayo", en: "〜잖아요", rom: "janayo", fr: "tu sais bien que", exemple: { en: "제가 말했잖아요.", rom: "jega malhaetjanayo.", fr: "Je vous l'avais bien dit." } },
    { id: "ko.geodeunyo", en: "〜거든요", rom: "geodeunyo", fr: "c'est que", exemple: { en: "배가 안 고파요. 아까 먹었거든요.", rom: "baega an gopayo. akka meogeotgeodeunyo.", fr: "Je n'ai pas faim. C'est que j'ai mangé tout à l'heure." } },
    { id: "ko.gunyo", en: "〜군요", rom: "gunyo", fr: "ah, je vois", exemple: { en: "아, 그렇군요.", rom: "a, geureokunyo.", fr: "Ah, je vois." } },
    { id: "ko.nayo", en: "〜나요?", rom: "nayo", fr: "(question douce)", exemple: { en: "여기 자리 있나요?", rom: "yeogi jari innayo?", fr: "Y a-t-il une place ici ?" } },
  ],
  grammaire: `## La fin du verbe porte l'attitude
| Fin | Je veux dire |
|---|---|
| *-네요* | je viens de le remarquer, ça me surprend |
| *-군요* | ah, je comprends (plus posé) |
| *-죠* | vous êtes d'accord, non ? |
| *-잖아요* | vous le savez pourtant |
| *-거든요* | laissez-moi vous expliquer pourquoi |
| *-나요?* | question douce |

## Comparer
- *비싸**요**.* — C'est cher. (fait)
- *비싸**네요**.* — Oh, c'est cher ! (je découvre)
- *비싸**죠**?* — C'est cher, hein ?
- *비싸**잖아요**.* — Mais c'est cher, enfin !

## Attention
*-잖아요* et *-거든요* sur un ton sec paraissent **agacés**. À éviter avec un supérieur.

## Entre amis
*-네, -지, -잖아, -거든* : on retire *요*.`,
  romanisation: {"비싸네요!":"bissaneyo","비싸잖아요.":"bissajanayo","비싸거든요.":"bissageodeunyo","좋죠?":"jochyo","좋거든요.":"jokeodeunyo","좋군요.":"jokunyo","잖아요":"janayo","오늘 날씨 좋죠?":"oneul nalssi jochyo","오늘 날씨가 좋죠?":"oneul nalssiga jochyo","오늘 날씨 좋지요?":"oneul nalssi jochiyo"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous découvrez un prix élevé :", options: ["비싸네요!", "비싸잖아요.", "비싸거든요."], reponse: "비싸네요!" },
    { type: "paires", paires: [["〜네요", "tiens ! / dites donc"], ["〜지요 / 죠", "n'est-ce pas"], ["〜잖아요", "tu sais bien que"], ["〜거든요", "c'est que"], ["〜군요", "ah, je vois"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous cherchez l'accord :", options: ["좋죠?", "좋거든요.", "좋군요."], reponse: "좋죠?" },
    { type: "ordre", question: "Il fait beau aujourd'hui, hein ?", mots: ["오늘", "날씨", "좋죠?"], reponses: ["오늘 날씨 좋죠?"] },
    { type: "trous", question: "제가 말했___.", indice: "je vous l'avais bien (dit)", reponses: ["잖아요"] },
    { type: "dictee", audio: "배가 안 고파요. 아까 먹었거든요.", traduction: "Je n'ai pas faim. C'est que j'ai mangé tout à l'heure.", reponses: ["배가 안 고파요. 아까 먹었거든요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 그렇군요 »", options: ["Ah, je vois.", "Pas du tout.", "C'est comment ?"], reponse: "Ah, je vois." },
    { type: "ecoute", audio: "여기 자리 있나요?", traduction: "Y a-t-il une place ici ?", options: ["여기 자리 있나요?", "한국말 잘하시네요!", "제가 말했잖아요."], reponse: "여기 자리 있나요?" },
    { type: "traduction", sens: "fr-en", question: "Il fait beau aujourd'hui, hein ?", reponses: ["오늘 날씨 좋죠? / 오늘 날씨가 좋죠? / 오늘 날씨 좋지요?"] },
    { type: "ordre", question: "Je vous l'avais bien dit.", mots: ["제가", "말했잖아요."], reponses: ["제가 말했잖아요."] },
    { type: "dictee", audio: "한국말 잘하시네요!", traduction: "Vous parlez bien coréen, dites donc !", reponses: ["한국말 잘하시네요!"] },
  ],
});
