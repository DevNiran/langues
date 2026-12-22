Cours.lecon("allemand", {
  id: "b2-u07-l01",
  titre: "L'oral rapide",
  objectifs: ["Comprendre l'allemand rapide", "Repérer les réductions", "Suivre malgré le débit"],
  vocabulaire: [
    { id: "de.haste", en: "haste", fr: "hast du (oral)", exemple: { en: "Haste mal 'nen Euro?", fr: "T'as pas un euro ?" } },
    { id: "de.sozusagen", en: "sozusagen", fr: "pour ainsi dire", exemple: { en: "Das ist sozusagen mein Hobby.", fr: "C'est pour ainsi dire mon loisir." } },
    { id: "de.irgendwie", en: "irgendwie", fr: "d'une certaine façon / je ne sais pas", exemple: { en: "Das ist irgendwie komisch.", fr: "C'est bizarre, je ne sais pas." } },
    { id: "de.halt", en: "halt", fr: "c'est comme ça / ben", exemple: { en: "Das ist halt so.", fr: "C'est comme ça, voilà." } },
    { id: "de.keine-ahnung", en: "keine Ahnung", fr: "aucune idée", exemple: { en: "Keine Ahnung, frag ihn.", fr: "Aucune idée, demande-lui." } },
    { id: "de.ne", en: "ne", fr: "hein / n'est-ce pas", note: "Nord ; au sud : gell?", exemple: { en: "Schön hier, ne?", fr: "C'est beau ici, hein ?" } },
  ],
  grammaire: `## Ce qui disparaît
| Écrit | Entendu |
|---|---|
| *haben* | « ham » |
| *einen* | « 'nen » |
| *hast du* | « haste » |
| *kommst du* | « kommste » |
| *wir haben es* | « wir ham's » |
| *nichts* | « nix » |
| *ich habe* | « ich hab » |

## Le -en final
*machen* → « machn », *geben* → « gebm » : le **e** s'éteint.

## Suivre une longue phrase
Attendez le **dernier** mot : le verbe y est souvent. Repérez *weil, dass, wenn* : ils annoncent un verbe final.

À l'oral, *weil* est souvent suivi d'un ordre normal : *…, weil – ich **habe** keine Zeit.* Toléré en parlant, pas à l'écrit.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Haste Zeit? » =", options: ["Hast du Zeit?", "Hasst du Zeit?", "Hat sie Zeit?"], reponse: "Hast du Zeit?" },
    { type: "paires", paires: [["haste", "hast du (oral)"], ["sozusagen", "pour ainsi dire"], ["irgendwie", "d'une certaine façon / je ne sais pas"], ["halt", "c'est comme ça / ben"], ["keine Ahnung", "aucune idée"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« wir ham's » =", options: ["wir haben es", "wir hämmern", "wir holen es"], reponse: "wir haben es" },
    { type: "ordre", question: "T'as pas un euro ?", mots: ["Haste", "mal", "'nen", "Euro?"], reponses: ["Haste mal 'nen Euro?"] },
    { type: "trous", question: "« nix » = ___", indice: "forme standard", reponses: ["nichts"] },
    { type: "dictee", audio: "Das ist sozusagen mein Hobby.", traduction: "C'est pour ainsi dire mon loisir.", reponses: ["Das ist sozusagen mein Hobby."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« gell? » s'entend surtout", options: ["au sud", "au nord", "à Berlin"], reponse: "au sud" },
    { type: "ecoute", audio: "Das ist irgendwie komisch.", traduction: "C'est bizarre, je ne sais pas.", options: ["Das ist irgendwie komisch.", "Das ist halt so.", "Keine Ahnung, frag ihn."], reponse: "Das ist irgendwie komisch." },
    { type: "traduction", sens: "fr-en", question: "C'est comme ça.", reponses: ["Das ist halt so. / Das ist so. / Es ist halt so. / So ist das."] },
    { type: "ordre", question: "C'est beau ici, hein ?", mots: ["Schön", "hier,", "ne?"], reponses: ["Schön hier, ne?"] },
    { type: "dictee", audio: "Keine Ahnung, frag ihn.", traduction: "Aucune idée, demande-lui.", reponses: ["Keine Ahnung, frag ihn."] },
  ],
});
