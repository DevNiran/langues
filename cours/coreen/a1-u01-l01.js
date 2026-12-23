Cours.lecon("coreen", {
  id: "a1-u01-l01",
  titre: "Annyeonghaseyo : saluer",
  objectifs: ["Saluer poliment", "Dire au revoir à celui qui part ou à celui qui reste", "Se présenter : 저는 〜입니다"],
  vocabulaire: [
    { id: "ko.annyeonghaseyo", en: "안녕하세요", rom: "annyeonghaseyo", fr: "bonjour", note: "À toute heure, avec tout le monde (poli). Mot à mot : « êtes-vous en paix ? ».", exemple: { en: "안녕하세요, 민수 씨.", rom: "annyeonghaseyo, Minsu-ssi.", fr: "Bonjour, Minsu." } },
    { id: "ko.annyeong", en: "안녕", rom: "annyeong", fr: "salut (en arrivant et en partant)", note: "Familier : seulement avec des amis proches ou des enfants.", exemple: { en: "안녕, 지수!", rom: "annyeong, Jisu!", fr: "Salut, Jisu !" } },
    { id: "ko.annyeonghi-gaseyo", en: "안녕히 가세요", rom: "annyeonghi gaseyo", fr: "au revoir (à quelqu'un qui part)", note: "Mot à mot : « allez en paix ». Vous restez, l'autre s'en va." },
    { id: "ko.annyeonghi-gyeseyo", en: "안녕히 계세요", rom: "annyeonghi gyeseyo", fr: "au revoir (à quelqu'un qui reste)", note: "Mot à mot : « restez en paix ». C'est vous qui partez." },
    { id: "ko.bangapseumnida", en: "반갑습니다", rom: "bangapseumnida", fr: "enchanté(e)", note: "Se prononce « ban-gap-sseum-ni-da »." },
    { id: "ko.mannaseo", en: "만나서 반가워요", rom: "mannaseo bangawoyo", fr: "ravi(e) de vous rencontrer", note: "Un peu moins formel que « 반갑습니다 »." },
    { id: "ko.jeoneun", en: "저는", rom: "jeoneun", fr: "moi, je (poli)", exemple: { en: "저는 안나입니다.", rom: "jeoneun Anna-imnida.", fr: "Je suis Anna." } },
    { id: "ko.imnida", en: "〜입니다", rom: "~ imnida", fr: "je suis… / c'est… (formel)", note: "Se place à la fin. Se prononce « im-ni-da »." },
    { id: "ko.ireumi-mwoyeyo", en: "이름이 뭐예요?", rom: "ireumi mwoyeyo?", fr: "comment vous appelez-vous ?", note: "Mot à mot : « le nom, c'est quoi ? »." },
    { id: "ko.ne-aniyo", en: "네 / 아니요", rom: "ne / aniyo", fr: "oui / non", note: "« 네 » sert aussi à dire « je vous écoute », « d'accord »." },
    { id: "ko.ssi", en: "〜 씨", rom: "~ ssi", fr: "M. / Mme (après le prénom)", note: "Jamais pour soi-même. Avec un supérieur, on préfère son titre (선생님, professeur)." },
    { id: "ko.jal-jayo", en: "잘 자요", rom: "jal jayo", fr: "bonne nuit", note: "Mot à mot : « dormez bien »." },
  ],
  romanisation: {
    "안녕!": "annyeong!", "민수": "Minsu", "지수": "Jisu", "안나": "Anna", "저는 안나예요.": "jeoneun Anna-yeyo.",
    "저 는 안나 입니다.": "jeo neun Anna imnida.", "저": "jeo", "는": "neun", "입니다.": "imnida.", "입니다": "imnida",
    "안녕하세요, 지수 씨.": "annyeonghaseyo, Jisu-ssi.", "저는 민수입니다. 반갑습니다.": "jeoneun Minsu-imnida. bangapseumnida.",
  },
  grammaire: `## Bonjour, à toute heure
**안녕하세요** (annyeonghaseyo) sert le matin, l'après-midi et le soir. Entre amis proches : **안녕**.

## Deux façons de dire au revoir
C'est la grande particularité du coréen : on choisit selon **qui part**.

| Situation | Vous dites | Lecture |
|---|---|---|
| L'autre part, vous restez | *안녕히 가세요* | annyeonghi gaseyo (« allez en paix ») |
| Vous partez, l'autre reste | *안녕히 계세요* | annyeonghi gyeseyo (« restez en paix ») |
| Les deux partent | *안녕히 가세요* | annyeonghi gaseyo |

## Se présenter
1. *안녕하세요.* — Bonjour.
2. *저는 안나입니다.* — Je suis Anna.
3. *반갑습니다.* — Enchantée.

**입니다** se colle au nom et vient **à la fin** : en coréen, le verbe est toujours en dernier.

## 씨 : jamais pour soi
On ajoute **씨** après le prénom des **autres** : *민수 씨*. Jamais pour soi-même.

## Comment lire le coréen ?
Le coréen s'écrit en **hangul**, un alphabet dont les lettres sont groupées en **syllabes** : *안* = ㅇ + ㅏ + ㄴ. Sous chaque mot, vous voyez sa lecture en lettres latines : vous pouvez **répondre en romanisation**. Dès la leçon suivante, on apprend à lire le hangul.`,
  exercices: [
    { type: "paires", paires: [["안녕하세요", "bonjour"], ["잘 자요", "bonne nuit"], ["반갑습니다", "enchanté"], ["네", "oui"]] },
    { type: "qcm", question: "안녕하세요", audio: "안녕하세요", options: ["bonjour", "au revoir", "merci"], reponse: "bonjour" },
    { type: "qcm", consigne: "Vous quittez le bureau ; vos collègues restent. Que dites-vous ?", question: "Prendre congé", options: ["안녕히 계세요", "안녕히 가세요"], reponse: "안녕히 계세요", explication: "C'est vous qui partez : « restez en paix » → 안녕히 계세요." },
    { type: "qcm", consigne: "Un client quitte votre boutique. Que lui dites-vous ?", question: "Prendre congé", options: ["안녕히 가세요", "안녕히 계세요"], reponse: "안녕히 가세요", explication: "C'est lui qui part : « allez en paix » → 안녕히 가세요." },
    { type: "traduction", sens: "fr-en", question: "Bonjour.", reponses: ["안녕하세요"], explication: "Vous pouvez répondre en romanisation : « annyeonghaseyo »." },
    { type: "traduction", sens: "en-fr", question: "잘 자요", reponses: ["Bonne nuit / Dors bien / Dormez bien"] },
    { type: "ecoute", audio: "반갑습니다", traduction: "Enchanté(e)", options: ["반갑습니다", "안녕하세요", "아니요"], reponse: "반갑습니다" },
    { type: "ordre", question: "Je suis Anna.", mots: ["저", "는", "안나", "입니다."], reponses: ["저 는 안나 입니다."] },
    { type: "dictee", audio: "안녕하세요, 지수 씨.", traduction: "Bonjour, Jisu.", reponses: ["안녕하세요, 지수 씨."] },
    { type: "traduction", sens: "fr-en", question: "Salut ! (entre amis)", reponses: ["안녕!"] },
    { type: "qcm", consigne: "Minsu se présente. Que dit-il ?", question: "Se présenter", options: ["저는 민수입니다.", "저는 민수 씨입니다."], reponse: "저는 민수입니다.", explication: "« 씨 » ne s'utilise jamais pour soi-même." },
    { type: "trous", question: "저는 안나___. (je suis, formel)", indice: "je suis", reponses: ["입니다"] },
    { type: "dictee", audio: "이름이 뭐예요?", traduction: "Comment vous appelez-vous ?", reponses: ["이름이 뭐예요?"] },
    { type: "traduction", sens: "fr-en", question: "Je suis Minsu. Enchanté.", reponses: ["저는 민수입니다. 반갑습니다."] },
    { type: "traduction", sens: "en-fr", question: "만나서 반가워요.", reponses: ["Ravi de vous rencontrer. / Ravie de vous rencontrer. / Enchanté. / Enchantée."] },
  ],
});
