Cours.lecon("neerlandais", {
  id: "b2-u05-l02",
  titre: "Hoe… hoe, noch… noch : les doubles",
  objectifs: ["Employer les connecteurs doubles", "Dire plus… plus", "Placer les verbes"],
  vocabulaire: [
    { id: "nl.hoe-hoe", en: "hoe … hoe", fr: "plus … plus", exemple: { en: "Hoe meer ik lees, hoe meer ik leer.", fr: "Plus je lis, plus j'apprends." } },
    { id: "nl.zowel-als", en: "zowel … als", fr: "aussi bien … que", exemple: { en: "Zij spreekt zowel Frans als Duits.", fr: "Elle parle aussi bien français qu'allemand." } },
    { id: "nl.niet-alleen-maar-ook", en: "niet alleen … maar ook", fr: "non seulement … mais aussi", exemple: { en: "Hij is niet alleen slim, maar ook aardig.", fr: "Il est non seulement intelligent, mais aussi gentil." } },
    { id: "nl.of-of", en: "of … of", fr: "soit … soit", exemple: { en: "Je kiest of vis of vlees.", fr: "Tu choisis soit le poisson, soit la viande." } },
    { id: "nl.noch-noch", en: "noch … noch", fr: "ni … ni", exemple: { en: "Ik heb noch tijd noch geld.", fr: "Je n'ai ni temps ni argent." } },
    { id: "nl.weliswaar-maar", en: "weliswaar … maar", fr: "certes … mais", exemple: { en: "Het is weliswaar duur, maar goed.", fr: "C'est cher, certes, mais bon." } },
  ],
  grammaire: `## Le tableau
| Néerlandais | Français |
|---|---|
| *hoe… hoe / des te* | plus… plus |
| *zowel… als* | aussi bien… que |
| *niet alleen… maar ook* | non seulement… mais aussi |
| *of… of* | soit… soit |
| *noch… noch* | ni… ni |
| *weliswaar… maar* | certes… mais |
| *enerzijds… anderzijds* | d'un côté… de l'autre |

## Hoe… hoe : verbe à la fin des deux côtés
*Hoe langer ik **wacht**, hoe kwader ik **word**.* — Plus j'attends, plus je m'énerve.

En raccourci : *Hoe meer, hoe beter!* — Plus il y en a, mieux c'est ! *Hoe eerder, hoe beter.* — Le plus tôt sera le mieux.

## Noch… noch, ou plus simple
*noch… noch* est soigné ; à l'oral : *Ik heb **geen** tijd **en ook geen** geld.*`,
  exercices: [
    { type: "trous", question: "Hoe meer, ___ beter.", indice: "plus (mieux)", reponses: ["hoe"] },
    { type: "paires", paires: [["hoe … hoe", "plus … plus"], ["zowel … als", "aussi bien … que"], ["niet alleen … maar ook", "non seulement … mais aussi"], ["of … of", "soit … soit"], ["noch … noch", "ni … ni"]] },
    { type: "trous", question: "Niet alleen duur, ___ ook lelijk.", indice: "mais", reponses: ["maar"] },
    { type: "ordre", question: "Plus je lis, plus j'apprends.", mots: ["Hoe", "meer", "ik", "lees,", "hoe", "meer", "ik", "leer."], reponses: ["Hoe meer ik lees, hoe meer ik leer."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ni… ni »", options: ["noch… noch", "nog… nog", "niet… niet"], reponse: "noch… noch" },
    { type: "dictee", audio: "Zij spreekt zowel Frans als Duits.", traduction: "Elle parle aussi bien français qu'allemand.", reponses: ["Zij spreekt zowel Frans als Duits."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Hoe langer ik wacht, … »", options: ["hoe kwader ik word", "hoe word ik kwader", "hoe ik kwader word"], reponse: "hoe kwader ik word" },
    { type: "ecoute", audio: "Hij is niet alleen slim, maar ook aardig.", traduction: "Il est non seulement intelligent, mais aussi gentil.", options: ["Hij is niet alleen slim, maar ook aardig.", "Je kiest of vis of vlees.", "Ik heb noch tijd noch geld."], reponse: "Hij is niet alleen slim, maar ook aardig." },
    { type: "traduction", sens: "fr-en", question: "Le plus tôt sera le mieux.", reponses: ["Hoe eerder, hoe beter."] },
    { type: "ordre", question: "C'est cher, certes, mais bon.", mots: ["Het", "is", "weliswaar", "duur,", "maar", "goed."], reponses: ["Het is weliswaar duur, maar goed."] },
    { type: "dictee", audio: "Ik heb noch tijd noch geld.", traduction: "Je n'ai ni temps ni argent.", reponses: ["Ik heb noch tijd noch geld."] },
  ],
});
