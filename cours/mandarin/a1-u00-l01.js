Cours.lecon("mandarin", {
  id: "a1-u00-l01",
  titre: "Comment s'écrit le chinois : les caractères",
  ficheDabord: true, // l'explication avant les mots
  objectifs: ["Comprendre pourquoi le chinois n'a pas d'alphabet","Connaître les traits et leur ordre","Reconnaître 12 premiers caractères"],
  vocabulaire: [
    { id: "zh.yi", en: "一", rom: "yī", fr: "un", note: "Un seul trait horizontal." },
    { id: "zh.shi-a1-u04-l01", en: "十", rom: "shí", fr: "dix", note: "Le trait horizontal, puis le vertical." },
    { id: "zh.ren", en: "人", rom: "rén", fr: "personne", note: "Deux jambes qui marchent." },
    { id: "zh.kou", en: "口", rom: "kǒu", fr: "bouche", note: "Une bouche ouverte, en 3 traits." },
    { id: "zh.d.shan", en: "山", rom: "shān", fr: "montagne", note: "Trois sommets." },
    { id: "zh.shui", en: "水", rom: "shuǐ", fr: "eau", note: "Un courant et ses remous." },
    { id: "zh.da", en: "大", rom: "dà", fr: "grand", note: "Une personne qui écarte les bras." },
    { id: "zh.xiao", en: "小", rom: "xiǎo", fr: "petit", note: "On trace d'abord le trait du milieu." },
  ],
  grammaire: `## Le chinois n'a pas d'alphabet
C'est la première chose à savoir : il n'y a **pas de liste de lettres** à apprendre. Chaque **caractère** note à la fois **une syllabe** et **un sens** : *山* se lit « shān » et veut dire « montagne ».

Pour débuter, vous avez besoin de deux choses :

| Outil | À quoi il sert |
|---|---|
| **Le pinyin** | écrire la **prononciation** en lettres latines : c'est l'équivalent de l'alphabet |
| **Les caractères** 汉字 | la **vraie écriture**, celle des livres et des panneaux |

**Touchez un caractère en couleur** pour l'entendre.

### Le pinyin en deux mots
Une syllabe = un **début** + une **suite** + un **ton**. *妈* = m + a + ton haut → « mā ». L'accent montre la mélodie : **ā** haute, **á** monte, **ǎ** basse, **à** tombe.

La **leçon suivante** présente tout le pinyin. Ici, on s'occupe des caractères.
---
## Les 8 traits de base
Tous les caractères, même les plus compliqués, sont faits des mêmes **traits**.

| Trait | Nom | Où le voir |
|---|---|---|
| horizontal | 横 héng | *一* |
| vertical | 竖 shù | le milieu de *十* |
| descend vers la gauche | 撇 piě | à gauche de *人* |
| descend vers la droite | 捺 nà | à droite de *人* |
| point | 点 diǎn | en haut de *六* |
| remonte vers la droite | 提 tí | en bas à gauche de *打* |
| crochet | 钩 gōu | au pied de *小* |
| angle | 折 zhé | le coin de *口* |
---
## L'ordre des traits
| Règle | Exemple |
|---|---|
| de haut en bas | *三* |
| de gauche à droite | *川* |
| l'horizontal avant le vertical | *十* |
| la jambe gauche avant la droite | *人* |
| le cadre avant l'intérieur | *月* |
| on ferme le cadre en dernier | *日* |
| le milieu avant les côtés | *小* |

Respecter l'ordre aide à **mémoriser**, et à être compris par le clavier manuscrit de l'iPhone.
---
## D'où viennent les caractères ?
- Des **dessins** : *日* soleil, *月* lune, *山* montagne, *木* arbre, *火* feu.
- Des **assemblages** : 日 + 月 = *明* (míng), lumineux ; 木 + 木 = *林* (lín), bois ; 人 + 木 = *休* (xiū), se reposer contre un arbre.
- Une partie pour le **sens**, une partie pour le **son** : c'est le cas le plus fréquent. *妈* (mā), maman = 女 (femme) + 马 (mǎ, pour le son).

Le morceau qui donne le sens s'appelle la **clé**. Il y en a environ 200.
---
## Combien faut-il en apprendre ?
Avec **environ 1 000** caractères, on suit déjà une grande partie d'un texte courant ; avec **2 500 à 3 000**, on lit un journal. On écrit **sans espaces**, de gauche à droite, chaque caractère dans un **carré** de même taille.

Ce cours utilise surtout les caractères **simplifiés** (Chine, Singapour). Taïwan et Hong Kong emploient les **traditionnels** : 马 s'y écrit 馬.
---
## Écrire sur iPhone
- Ouvrez Réglages → Général → Clavier → Claviers → Ajouter un clavier, puis choisissez **Chinois (simplifié), Pinyin**.
- Dans l'appli, touchez le **globe** du clavier pour changer d'écriture.

Tapez « nihao » **sans les tons** : l'iPhone propose 你好, touchez-le. Il existe aussi un clavier **Écriture manuscrite** pour tracer le caractère au doigt.

## Comment l'apprendre
Lisez d'abord avec le **pinyin**, il est affiché sous chaque mot. Apprenez les caractères **un par un**, avec les mots des leçons, en les traçant quelques fois. Et ne sautez pas la leçon sur les tons.`,
  trace: [{"nom":"Premiers traits","lettres":[["一","yī · un"],["二","èr · deux"],["三","sān · trois"],["十","shí · dix"],["人","rén · personne"],["大","dà · grand"],["小","xiǎo · petit"],["口","kǒu · bouche"]]},{"nom":"Dessins","lettres":[["日","rì · soleil, jour"],["月","yuè · lune, mois"],["山","shān · montagne"],["川","chuān · rivière"],["水","shuǐ · eau"],["火","huǒ · feu"],["木","mù · arbre, bois"],["女","nǚ · femme"],["马","mǎ · cheval"]]},{"nom":"Assemblages","lettres":[["中","zhōng · milieu"],["明","míng · lumineux"],["林","lín · bois"],["休","xiū · se reposer"],["好","hǎo · bien"],["妈","mā · maman"],["你","nǐ · tu"],["我","wǒ · je"]]}],
  exercices: [
    { type: "qcm", sansRom: true, consigne: "Le chinois a-t-il un alphabet ?", question: "汉字", options: ["non : un caractère = une syllabe + un sens","oui, de 26 lettres","oui, de 214 lettres"], reponse: "non : un caractère = une syllabe + un sens" },
    { type: "paires", sansRom: true, consigne: "Associez chaque caractère à son sens", paires: [["一","un"],["二","deux"],["三","trois"],["十","dix"],["人","personne"],["口","bouche"]] },
    { type: "qcm", sansRom: true, consigne: "À quoi sert le pinyin ?", question: "nǐ hǎo", options: ["à écrire la prononciation","à écrire les livres","à écrire les mots étrangers"], reponse: "à écrire la prononciation" },
    { type: "qcm", sansRom: true, consigne: "Que veut dire ce caractère : 木 + 木 ?", question: "林", options: ["bois","feu","rivière"], reponse: "bois" },
    { type: "paires", sansRom: true, consigne: "Associez chaque caractère à son sens", paires: [["日","soleil, jour"],["月","lune, mois"],["山","montagne"],["水","eau"],["火","feu"],["木","arbre, bois"]] },
    { type: "ecoute", sansRom: true, consigne: "Écoutez, puis touchez ce que vous avez entendu", audio: "山", traduction: "montagne", options: ["山","水","火"], reponse: "山" },
    { type: "qcm", sansRom: true, consigne: "Que veut dire l'accent de « ǎ » ?", question: "mǎ", options: ["un ton bas","un son plus long","un « é »"], reponse: "un ton bas" },
    { type: "qcm", sansRom: true, consigne: "Quel trait trace-t-on en premier ?", question: "十", options: ["l'horizontal","le vertical","peu importe"], reponse: "l'horizontal" },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce caractère ?", question: "三", options: ["sān","shān","èr"], reponse: "sān" },
    { type: "ecoute", sansRom: true, consigne: "Écoutez, puis touchez ce que vous avez entendu", audio: "人", traduction: "personne", options: ["人","口","大"], reponse: "人" },
    { type: "qcm", sansRom: true, consigne: "Que tape-t-on au clavier pour écrire ceci ?", question: "你好", options: ["nihao","les traits un par un","bonjour"], reponse: "nihao" },
    { type: "qcm", sansRom: true, consigne: "Quel trait trace-t-on en premier ?", question: "小", options: ["celui du milieu","celui de gauche","celui de droite"], reponse: "celui du milieu" },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce caractère ?", question: "口", options: ["kǒu","rén","rì"], reponse: "kǒu" },
    { type: "qcm", sansRom: true, consigne: "日 (soleil) + 月 (lune) = …", question: "明", options: ["lumineux","forêt","montagne"], reponse: "lumineux" },
    { type: "qcm", sansRom: true, consigne: "Que note la partie 女 (femme) dans ce caractère ?", question: "妈", options: ["le sens","le ton","le son"], reponse: "le sens" },
  ],
});
