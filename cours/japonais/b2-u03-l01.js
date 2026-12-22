Cours.lecon("japonais", {
  id: "b2-u03-l01",
  titre: "わけ, はず, べき",
  objectifs: ["Tirer une conclusion", "Exprimer une attente", "Exprimer un devoir moral"],
  vocabulaire: [
    { id: "ja.wake-da", en: "わけだ", rom: "wake da", fr: "c'est donc pour ça que", exemple: { en: "窓が開いている。寒いわけだ。", rom: "mado ga aite iru. samui wake da.", fr: "La fenêtre est ouverte. Voilà pourquoi il fait froid." } },
    { id: "ja.wake-de-wa-nai", en: "わけではない", rom: "wake de wa nai", fr: "ça ne veut pas dire que", exemple: { en: "嫌いなわけではない。", rom: "kirai na wake de wa nai.", fr: "Ce n'est pas que je déteste." } },
    { id: "ja.wake-ni-wa-ikanai", en: "わけにはいかない", rom: "wake ni wa ikanai", fr: "ne pas pouvoir (moralement)", exemple: { en: "今休むわけにはいかない。", rom: "ima yasumu wake ni wa ikanai.", fr: "Je ne peux pas me permettre de me reposer maintenant." } },
    { id: "ja.hazu", en: "はず", rom: "hazu", fr: "devoir (logiquement)", exemple: { en: "もう着いているはずです。", rom: "mō tsuite iru hazu desu.", fr: "Il devrait déjà être arrivé." } },
    { id: "ja.hazu-ga-nai", en: "はずがない", rom: "hazu ga nai", fr: "c'est impossible que", exemple: { en: "彼が嘘をつくはずがない。", rom: "kare ga uso o tsuku hazu ga nai.", fr: "Il est impossible qu'il mente." } },
    { id: "ja.beki", en: "べき", rom: "beki", fr: "il convient de / devoir", exemple: { en: "約束は守るべきだ。", rom: "yakusoku wa mamoru beki da.", fr: "Il faut tenir ses promesses." } },
  ],
  grammaire: `## わけ : la logique de la situation
| Forme | Sens |
|---|---|
| *わけだ* | voilà pourquoi, donc |
| *わけではない* | ce n'est pas (tout à fait) que |
| *わけがない* | impossible ! |
| *わけにはいかない* | je ne peux pas (par devoir) |

## はず : j'ai de bonnes raisons d'y croire
*鍵はここにある**はず**だ。* (kagi wa koko ni aru hazu da) — La clé devrait être ici.
*はず**だった*** : c'était censé (mais non).

## べき : c'est ce qu'il faut faire
dictionnaire + *べき* ; *する → する**べき** / **すべき*** ; négatif : *〜**べきではない***

## Trois « devoir »
| Français | Japonais |
|---|---|
| je **dois** partir (contrainte) | *行かなければならない* |
| tu **devrais** (morale) | *行くべきだ* |
| il **doit** être là (logique) | *いるはずだ* |`,
  romanisation: {"はず":"hazu","べき":"beki","彼が嘘をつくはずがない。":"kare ga uso o tsuku hazu ga nai","彼が嘘をつくわけがない。":"kare ga uso o tsuku wake ga nai"},
  exercices: [
    { type: "trous", question: "もう着いている___です。", indice: "devrait (logique)", reponses: ["はず"] },
    { type: "paires", paires: [["わけだ", "c'est donc pour ça que"], ["わけではない", "ça ne veut pas dire que"], ["わけにはいかない", "ne pas pouvoir (moralement)"], ["はず", "devoir (logiquement)"], ["はずがない", "c'est impossible que"]] },
    { type: "trous", question: "約束は守る___だ。", indice: "il convient de", reponses: ["べき"] },
    { type: "ordre", question: "La fenêtre est ouverte. Voilà pourquoi il fait froid.", mots: ["窓が", "開いている。", "寒い", "わけだ。"], reponses: ["窓が 開いている。 寒い わけだ。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 休むわけにはいかない »", options: ["Je ne peux pas me permettre de me reposer.", "Je n'ai pas envie de me reposer.", "Je ne suis pas fatigué."], reponse: "Je ne peux pas me permettre de me reposer." },
    { type: "dictee", audio: "嫌いなわけではない。", traduction: "Ce n'est pas que je déteste.", reponses: ["嫌いなわけではない。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 嫌いなわけではない »", options: ["Ce n'est pas que je déteste.", "Je déteste vraiment.", "Je ne sais pas pourquoi."], reponse: "Ce n'est pas que je déteste." },
    { type: "ecoute", audio: "今休むわけにはいかない。", traduction: "Je ne peux pas me permettre de me reposer maintenant.", options: ["今休むわけにはいかない。", "もう着いているはずです。", "彼が嘘をつくはずがない。"], reponse: "今休むわけにはいかない。" },
    { type: "traduction", sens: "fr-en", question: "Il est impossible qu'il mente.", reponses: ["彼が嘘をつくはずがない。 / 彼が嘘をつくわけがない。"] },
    { type: "ordre", question: "Il faut tenir ses promesses.", mots: ["約束は", "守る", "べきだ。"], reponses: ["約束は 守る べきだ。"] },
    { type: "dictee", audio: "彼が嘘をつくはずがない。", traduction: "Il est impossible qu'il mente.", reponses: ["彼が嘘をつくはずがない。"] },
  ],
});
