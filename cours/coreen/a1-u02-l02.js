Cours.lecon("coreen", {
  id: "a1-u02-l02",
  titre: "저는 〜예요",
  objectifs: ["Se présenter", "Employer 이에요 et 예요", "Marquer le thème avec 은 et 는"],
  vocabulaire: [
    { id: "ko.jeo", en: "저", rom: "jeo", fr: "je / moi (modeste)", exemple: { en: "저는 마리예요.", rom: "jeoneun mariyeyo.", fr: "Je suis Marie." } },
    { id: "ko.ieyo", en: "이에요 / 예요", rom: "ieyo / yeyo", fr: "c'est / je suis / il est", exemple: { en: "이것은 책이에요.", rom: "igeoseun chaegieyo.", fr: "C'est un livre." } },
    { id: "ko.haksaeng", en: "학생", rom: "haksaeng", fr: "étudiant(e) / élève", exemple: { en: "저는 학생이에요.", rom: "jeoneun haksaengieyo.", fr: "Je suis étudiant(e)." } },
    { id: "ko.hoesawon", en: "회사원", rom: "hoesawon", fr: "employé(e) de bureau", exemple: { en: "민수 씨는 회사원이에요.", rom: "minsu ssineun hoesawonieyo.", fr: "Minsu est employé de bureau." } },
    { id: "ko.ireum", en: "이름", rom: "ireum", fr: "nom / prénom", exemple: { en: "이름이 뭐예요?", rom: "ireumi mwoyeyo?", fr: "Comment vous appelez-vous ?" } },
    { id: "ko.anieyo", en: "아니에요", rom: "anieyo", fr: "ce n'est pas / non", exemple: { en: "저는 의사가 아니에요.", rom: "jeoneun uisaga anieyo.", fr: "Je ne suis pas médecin." } },
  ],
  grammaire: `## 이에요 ou 예요 ?
| Le nom finit par | Forme | Exemple |
|---|---|---|
| une **consonne** | *이에요* | *학생**이에요*** (haksaengieyo) |
| une **voyelle** | *예요* | *의사**예요*** (uisayeyo) |

Collé au nom, à la **fin** de la phrase.

## 은 ou 는 ? le thème
| Consonne + **은** | Voyelle + **는** |
|---|---|
| *선생님**은*** | *저**는*** |

« En ce qui concerne moi… »

## Ne pas être
nom + *이* (consonne) / *가* (voyelle) + *아니에요* : *학생**이** 아니에요.*

## 씨 : après le prénom
*민수 **씨*** (minsu ssi) : poli, jamais pour soi, jamais pour un supérieur.`,
  romanisation: {"이에요":"ieyo","예요":"yeyo","는":"neun","저는 학생이에요.":"jeoneun haksaengieyo","학생이에요.":"haksaengieyo","이름이 뭐예요?":"ireumi mwoyeyo","성함이 어떻게 되세요?":"seonghami eotteoke doeseyo","저는 의사가 아니에요.":"jeoneun uisaga anieyo","저는 의사예요.":"jeoneun uisayeyo","저는 안 의사예요.":"jeoneun an uisayeyo"},
  exercices: [
    { type: "trous", question: "저는 학생___.", indice: "suis", reponses: ["이에요"] },
    { type: "paires", paires: [["저", "je / moi (modeste)"], ["이에요 / 예요", "c'est / je suis / il est"], ["학생", "étudiant(e) / élève"], ["회사원", "employé(e) de bureau"], ["이름", "nom / prénom"]] },
    { type: "trous", question: "저는 의사___.", indice: "suis", reponses: ["예요"] },
    { type: "ordre", question: "Minsu est employé de bureau.", mots: ["민수", "씨는", "회사원이에요."], reponses: ["민수 씨는 회사원이에요."] },
    { type: "trous", question: "저___ 마리예요.", indice: "(thème)", reponses: ["는"] },
    { type: "dictee", audio: "저는 의사가 아니에요.", traduction: "Je ne suis pas médecin.", reponses: ["저는 의사가 아니에요."] },
    { type: "traduction", sens: "fr-en", question: "Je suis étudiant.", reponses: ["저는 학생이에요. / 학생이에요."] },
    { type: "ecoute", audio: "저는 마리예요.", traduction: "Je suis Marie.", options: ["저는 마리예요.", "이것은 책이에요.", "저는 학생이에요."], reponse: "저는 마리예요." },
    { type: "traduction", sens: "fr-en", question: "Comment vous appelez-vous ?", reponses: ["이름이 뭐예요? / 성함이 어떻게 되세요?"] },
    { type: "ordre", question: "Je suis étudiant(e).", mots: ["저는", "학생이에요."], reponses: ["저는 학생이에요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je ne suis pas médecin. »", options: ["저는 의사가 아니에요.", "저는 의사예요.", "저는 안 의사예요."], reponse: "저는 의사가 아니에요." },
    { type: "dictee", audio: "이것은 책이에요.", traduction: "C'est un livre.", reponses: ["이것은 책이에요."] },
  ],
});
