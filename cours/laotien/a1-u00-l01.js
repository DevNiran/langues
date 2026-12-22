Cours.lecon("laotien", {
  id: "a1-u00-l01",
  titre: "L'alphabet laotien complet",
  ficheDabord: true,
  trace: [{"nom": "Moyennes", "lettres": [["ກ", "k · poulet", "ໄກ່"], ["ຈ", "j · verre", "ຈອກ"], ["ດ", "d · enfant", "ເດັກ"], ["ຕ", "t · œil", "ຕາ"], ["ບ", "b · chèvre", "ແບ້"], ["ປ", "p · poisson", "ປາ"], ["ຢ", "y · médicament", "ຢາ"], ["ອ", "muet · bol", "ໂອ"]]}, {"nom": "Hautes", "lettres": [["ຂ", "kh · œuf", "ໄຂ່"], ["ສ", "s · tigre", "ເສືອ"], ["ຖ", "th · sac", "ຖົງ"], ["ຜ", "ph · abeille", "ເຜິ້ງ"], ["ຝ", "f · pluie", "ຝົນ"], ["ຫ", "h · oie", "ຫ່ານ"]]}, {"nom": "Basses", "lettres": [["ຄ", "kh · buffle", "ຄວາຍ"], ["ຊ", "s · éléphant", "ຊ້າງ"], ["ທ", "th · drapeau", "ທຸງ"], ["ພ", "ph · montagne", "ພູ"], ["ຟ", "f · feu", "ໄຟ"], ["ຮ", "h · maison", "ເຮືອນ"], ["ງ", "ng · bœuf", "ງົວ"], ["ຍ", "ny · moustique", "ຍຸງ"], ["ນ", "n · oiseau", "ນົກ"], ["ມ", "m · chat", "ແມວ"], ["ລ", "l · singe", "ລີງ"], ["ວ", "v · éventail", "ວີ"], ["ຣ", "r · rampe", "ຣາວ"]]}, {"nom": "Avec ຫ", "lettres": [["ໜ", "n · rat", "ໜູ"], ["ໝ", "m · chien", "ໝາ"], ["ຫຼ", "l · toit", "ຫຼັງຄາ"], ["ຫງ", "ng · solitaire", "ເຫງົາ"], ["ຫຍ", "ny · herbe", "ຫຍ້າ"], ["ຫວ", "v · peigne", "ຫວີ"]]}, {"nom": "Voyelles", "lettres": [["ກາ", "kaa"], ["ກະ", "ka"], ["ກີ", "kii"], ["ກິ", "ki"], ["ກື", "kuue"], ["ກຶ", "kue"], ["ກູ", "kuu"], ["ກຸ", "ku"], ["ເກ", "kee"], ["ເກະ", "ke"], ["ແກ", "kaae"], ["ແກະ", "kae"], ["ໂກ", "koo"], ["ໂກະ", "ko"], ["ກໍ", "kaaw"], ["ເກາະ", "kaw"], ["ເກີ", "kooe"], ["ເກິ", "koe"], ["ເກຍ", "kia"], ["ເກັຍ", "kia"], ["ເກືອ", "kuea"], ["ເກຶອ", "kuea"], ["ກົວ", "kua"], ["ກົວະ", "kua"], ["ໄກ", "kai"], ["ໃກ", "kai"], ["ເກົາ", "kao"], ["ກຳ", "kam"]]}],
  objectifs: ["Comprendre comment se construit une syllabe", "Découvrir les 27 consonnes par petites familles, puis les voyelles", "Lire ses premiers mots"],
  vocabulaire: [
    { id: "lo.taa", en: "ຕາ", rom: "tàa", fr: "œil", note: "ຕ + າ : la voyelle est à droite." },
    { id: "lo.dii", en: "ດີ", rom: "dìi", fr: "bon / bien", note: "ດ + ◌ີ : la voyelle est au-dessus." },
    { id: "lo.nguu", en: "ງູ", rom: "ngúu", fr: "serpent", note: "ງ + ◌ູ : la voyelle est en dessous." },
    { id: "lo.maae", en: "ແມ່", rom: "maae", fr: "mère / maman", note: "ແ s'écrit avant ມ, mais se lit après." },
    { id: "lo.kai", en: "ໄກ່", rom: "kai", fr: "poulet", note: "ໄ s'écrit avant ກ. Le petit trait ◌່ donne le ton." },
    { id: "lo.maaeo", en: "ແມວ", rom: "máaeo", fr: "chat", note: "ວ final se lit comme un « o » bref." },
    { id: "lo.baan", en: "ບ້ານ", rom: "bâan", fr: "village ; chez soi", note: "Consonne, voyelle, consonne finale ນ." },
    { id: "lo.nok", en: "ນົກ", rom: "nok", fr: "oiseau", note: "◌ົ est un « o » bref, entre deux consonnes." },
  ],
  romanisation: {"ຕາ": "tàa", "ດີ": "dìi", "ງູ": "ngúu", "ແມ່": "maae", "ໄກ່": "kai", "ແມວ": "máaeo", "ບ້ານ": "bâan", "ນົກ": "nok"},
  grammaire: `## 1. Comment marche une syllabe
Le laotien s'écrit de **gauche à droite**, sans majuscules et **sans espaces entre les mots**. Bonne nouvelle : il s'écrit **comme il se prononce**.

Tout part de la **consonne**. La voyelle se pose autour d'elle : à droite, au-dessus, en dessous ou à gauche. **On lit toujours la consonne d'abord.**

:: ມາ | m + aa | ມາ | voyelle à droite
:: ດີ | d + ii | ດີ | voyelle au-dessus
:: ງູ | ng + uu | ງູ | voyelle en dessous
:: ແມ່ | m + aae | ແມ່ | voyelle à gauche

**Touchez une carte** pour l'entendre.

### Le programme
Il y a **27 consonnes** et **28 voyelles**. Les consonnes se rangent en **trois familles**, appelées classes : **moyenne**, **haute** et **basse**. La classe servira ensuite à trouver le ton.

Chaque lettre a un **mot-repère**, comme « A comme arbre » : ກ, c'est *ໄກ່* (kai), le poulet.
---
## 2. Les 8 consonnes moyennes
**Commencez par celles-ci.** Elles se disent **sans souffle**.

:: ກ | k | ໄກ່ | kai, poulet
:: ຈ | j | ຈອກ | jȁawk, verre
:: ດ | d | ເດັກ | dék, enfant
:: ຕ | t | ຕາ | tàa, œil
:: ບ | b | ແບ້ | bâae, chèvre
:: ປ | p | ປາ | pàa, poisson
:: ຢ | y | ຢາ | yàa, médicament
:: ອ | muet | ໂອ | òo, bol

**ອ** est muet : il porte la voyelle quand la syllabe commence par une voyelle. **ຢ** se dit comme le y de « yaourt ».
---
## 3. Les 6 consonnes hautes
**kh** = k + souffle, **th** = t + souffle, **ph** = p + souffle (jamais « f »).

:: ຂ | kh | ໄຂ່ | khai, œuf
:: ສ | s | ເສືອ | sǔea, tigre
:: ຖ | th | ຖົງ | thǒng, sac
:: ຜ | ph | ເຜິ້ງ | phȍeng, abeille
:: ຝ | f | ຝົນ | fǒn, pluie
:: ຫ | h | ຫ່ານ | haan, oie
---
## 4. Les consonnes basses : 6 jumelles
Elles ont le **même son** qu'une consonne haute, seul le ton change. Rien de nouveau à prononcer !

| Son | Haute | Basse |
|---|---|---|
| **kh** | ຂ | ຄ |
| **s** | ສ | ຊ |
| **th** | ຖ | ທ |
| **ph** | ຜ | ພ |
| **f** | ຝ | ຟ |
| **h** | ຫ | ຮ |

:: ຄ | kh | ຄວາຍ | khwáai, buffle
:: ຊ | s | ຊ້າງ | sâang, éléphant
:: ທ | th | ທຸງ | thúng, drapeau
:: ພ | ph | ພູ | phúu, montagne
:: ຟ | f | ໄຟ | fái, feu
:: ຮ | h | ເຮືອນ | húean, maison
---
## 5. Les consonnes basses : 7 lettres à part
Leur son **n'existe dans aucune autre famille**.

:: ງ | ng | ງົວ | ngúa, bœuf
:: ຍ | ny | ຍຸງ | nyúng, moustique
:: ນ | n | ນົກ | nok, oiseau
:: ມ | m | ແມວ | máaeo, chat
:: ລ | l | ລີງ | líing, singe
:: ວ | v | ວີ | víi, éventail
:: ຣ | r | ຣາວ | ráao, rampe | rare

**ny** se dit comme « gn » dans « montagne ». **ng** est le son final de « parking », mais au début du mot. **ຣ** ne sert presque que pour les mots étrangers : beaucoup de gens le prononcent **l**.

C'est fini : vous avez vu les **27 consonnes**.
---
## 6. Le ຫ muet
Placé devant certaines consonnes basses, **ຫ** ne se prononce pas : il les fait seulement passer dans la famille **haute**. Deux paires se sont soudées en une seule lettre, ໜ et ໝ.

:: ໜ | n | ໜູ | nǔu, rat
:: ໝ | m | ໝາ | mǎa, chien
:: ຫຼ | l | ຫຼັງຄາ | lǎng-kháa, toit
:: ຫງ | ng | ເຫງົາ | ngǎo, solitaire
:: ຫຍ | ny | ຫຍ້າ | nyȁa, herbe
:: ຫວ | v | ຫວີ | vǐi, peigne
---
## 7. Les lettres qui se ressemblent
Souvent, un seul détail change.

| À comparer | La différence |
|---|---|
| **ບ b / ປ p** | le trait droit de ປ monte plus haut |
| **ຜ ph / ຝ f** | le trait droit de ຝ monte plus haut |
| **ພ ph / ຟ f** | le trait droit de ຟ monte plus haut |
| **ຍ ny / ຢ y** | le trait droit de ຢ monte plus haut |
| **ຂ kh / ຊ s** | la fin de ຊ descend sous la ligne |
| **ກ k / ຖ th** | le trait droit de ຖ descend sous la ligne |
| **ລ l / ສ s** | ສ a une petite queue en haut à droite |
| **ຣ r / ຮ h** | ຮ a une petite queue en haut à droite |
| **ດ d / ຄ kh / ຕ t** | ດ est lisse ; ຄ a un creux à gauche, ຕ une encoche en haut |
| **ນ n / ມ m** | la boucle est en haut pour ນ, en bas pour ມ |
---
## 8. Les voyelles
Elles sont montrées ici avec **ກ** (k). Chacune existe en **longue** et en **courte**, et la durée change le sens. La carte donne la longue ; la courte est dessous.

### À droite, au-dessus, en dessous
:: ກາ | a | ກາ | kaa · courte : *ກະ* ka
:: ກໍ | o ouvert (bol) | ກໍ | kaaw · courte : *ເກາະ* kaw
:: ກີ | i | ກີ | kii · courte : *ກິ* ki
:: ກື | eu, lèvres étirées | ກື | kuue · courte : *ກຶ* kue
:: ກູ | ou | ກູ | kuu · courte : *ກຸ* ku

### À gauche de la consonne
Écrites avant, **lues après**.

:: ເກ | é | ເກ | kee · courte : *ເກະ* ke
:: ແກ | è très ouvert | ແກ | kaae · courte : *ແກະ* kae
:: ໂກ | o fermé (beau) | ໂກ | koo · courte : *ໂກະ* ko

### En plusieurs morceaux
Elles **entourent** la consonne.

:: ເກີ | e de « le » | ເກີ | kooe · courte : *ເກິ* koe
:: ເກຍ | i-a | ເກຍ | kia · courte : *ເກັຍ* kia
:: ເກືອ | eu-a | ເກືອ | kuea · courte : *ເກຶອ* kuea
:: ກົວ | ou-a | ກົວ | kua · courte : *ກົວະ* kua

### Quatre signes à part
:: ໄກ | ai | ໄກ | kai
:: ໃກ | ai | ໃກ | kai, même son
:: ເກົາ | ao | ເກົາ | kao
:: ກຳ | am | ກຳ | kam

### Elles changent devant une consonne finale
| Seule | Avec n | On lit |
|---|---|---|
| ກະ | **ກັນ** | kan |
| ໂກະ | **ກົນ** | kon |
| ເກະ | **ເກັນ** | ken |
| ກໍ | **ກອນ** | kaawn |
| ເກຍ | **ກຽນ** | kian |
| ກົວ | **ກວນ** | kuan |
---
## 9. Les tons
Le laotien de Vientiane a **6 tons**. Dans la lecture en lettres latines, l'accent vous les montre :

| Accent | Ton | Exemple |
|---|---|---|
| a | moyen, plat | *ປ່າ* paa, forêt |
| à | bas | *ປາ* pàa, poisson |
| á | haut | *ມາ* máa, venir |
| ǎ | montant | *ໝາ* mǎa, chien |
| â | descendant | *ມ້າ* mâa, cheval |
| ȁ | bas descendant | *ເຂົ້າ* khȁo, riz |

Dans l'écriture, deux signes sont courants au-dessus de la consonne :

:: ກ່ | mái èk | ໄກ່ | kai, poulet
:: ກ້ | mái thóo | ບ້ານ | bâan, village

Deux autres, **ກ໊** et **ກ໋**, sont très rares. **N'apprenez pas les règles aujourd'hui** : la leçon « Lire les tons » les explique.
---
## 10. Lire et écrire
### Lire un mot entier
- Repérez la **consonne** de départ.
- Cherchez la **voyelle** autour, y compris **à gauche**.
- Ajoutez la **consonne finale**, s'il y en a une.

| Mot | On décompose | On lit |
|---|---|---|
| *ຕາ* | ຕ t + າ aa | tàa, œil |
| *ບ້ານ* | ບ b + າ aa + ນ n | bâan, village |
| *ແມວ* | ມ m + ແ aae + ວ o | máaeo, chat |
| *ນົກ* | ນ n + ◌ົ o + ກ k | nok, oiseau |

Seules **8 consonnes** peuvent finir une syllabe : ກ k, ດ t, ບ p, ງ ng, ນ n, ມ m, ຍ i, ວ o.

### À la main
Quand la lettre a une **petite boucle**, commencez par elle, puis tracez le reste **sans lever le stylo**. Sur certains panneaux modernes, les boucles disparaissent.

### Écrire sur iPhone
- Ouvrez Réglages → Général → Clavier → Claviers → Ajouter un clavier, puis cherchez **Lao**.
- S'il n'est pas proposé sur votre iPhone, répondez en **lettres latines** : elles sont acceptées partout.

### Les chiffres
| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| ໐ | ໑ | ໒ | ໓ | ໔ | ໕ | ໖ | ໗ | ໘ | ໙ |

### L'alphabet dans l'ordre du dictionnaire
ກ ຂ ຄ ງ ຈ ສ ຊ ຍ ດ ຕ ຖ ທ ນ ບ ປ ຜ ຝ ພ ຟ ມ ຢ ຣ ລ ວ ຫ ອ ຮ

### Comment l'apprendre
**Une famille par jour** suffit. Entraînez-vous à tracer les lettres, puis passez aux leçons suivantes : elles reprennent tout petit à petit.`,
  exercices: [
    { type: "qcm", sansRom: true, consigne: "Que lit-on en premier dans une syllabe ?", question: "ແມ່", options: ["la consonne", "la voyelle", "le signe de ton"], reponse: "la consonne", explication: "La voyelle ແ est écrite à gauche, mais se lit après ມ." },
    { type: "paires", sansRom: true, consigne: "Associez chaque lettre à son son et à son mot-repère", paires: [["ກ", "k · poulet"], ["ດ", "d · enfant"], ["ບ", "b · chèvre"], ["ຢ", "y · médicament"]] },
    { type: "paires", sansRom: true, consigne: "Associez chaque lettre à son son et à son mot-repère", paires: [["ຈ", "j · verre"], ["ຕ", "t · œil"], ["ປ", "p · poisson"], ["ອ", "muet · bol"]] },
    { type: "qcm", sansRom: true, consigne: "Quelle consonne est muette ?", question: "Porter une voyelle seule", options: ["ອ", "ຫ", "ຮ"], reponse: "ອ" },
    { type: "paires", sansRom: true, consigne: "Associez chaque lettre à son son et à son mot-repère", paires: [["ຂ", "kh · œuf"], ["ຖ", "th · sac"], ["ຝ", "f · pluie"]] },
    { type: "paires", sansRom: true, consigne: "Associez chaque lettre à son son et à son mot-repère", paires: [["ສ", "s · tigre"], ["ຜ", "ph · abeille"], ["ຫ", "h · oie"]] },
    { type: "qcm", sansRom: true, consigne: "Quel son fait cette lettre ?", question: "ສ", options: ["s", "kh", "h"], reponse: "s" },
    { type: "paires", sansRom: true, consigne: "Associez chaque lettre à son son et à son mot-repère", paires: [["ຄ", "kh · buffle"], ["ທ", "th · drapeau"], ["ຟ", "f · feu"]] },
    { type: "paires", sansRom: true, consigne: "Associez chaque lettre à son son et à son mot-repère", paires: [["ຊ", "s · éléphant"], ["ພ", "ph · montagne"], ["ຮ", "h · maison"]] },
    { type: "qcm", sansRom: true, consigne: "Quelle lettre a le même son que ຂ (kh) ?", question: "ຂ", options: ["ຄ", "ທ", "ຊ"], reponse: "ຄ" },
    { type: "paires", sansRom: true, consigne: "Associez chaque lettre à son son et à son mot-repère", paires: [["ງ", "ng · bœuf"], ["ນ", "n · oiseau"], ["ລ", "l · singe"], ["ຣ", "r · rampe"]] },
    { type: "paires", sansRom: true, consigne: "Associez chaque lettre à son son et à son mot-repère", paires: [["ຍ", "ny · moustique"], ["ມ", "m · chat"], ["ວ", "v · éventail"]] },
    { type: "paires", sansRom: true, consigne: "Associez chaque lettre à son son et à son mot-repère", paires: [["ໜ", "n · rat"], ["ຫຼ", "l · toit"], ["ຫຍ", "ny · herbe"]] },
    { type: "paires", sansRom: true, consigne: "Associez chaque lettre à son son et à son mot-repère", paires: [["ໝ", "m · chien"], ["ຫງ", "ng · solitaire"], ["ຫວ", "v · peigne"]] },
    { type: "qcm", sansRom: true, consigne: "Laquelle se lit « p » ?", question: "p", options: ["ປ", "ບ", "ຜ"], reponse: "ປ", explication: "Le trait droit de ປ monte plus haut que celui de ບ." },
    { type: "qcm", sansRom: true, consigne: "Laquelle se lit « y » ?", question: "y", options: ["ຢ", "ຍ", "ງ"], reponse: "ຢ", explication: "ຢ, au trait plus haut, se lit y ; ຍ se lit ny." },
    { type: "qcm", sansRom: true, consigne: "Laquelle se lit « h » ?", question: "h", options: ["ຮ", "ຣ", "ລ"], reponse: "ຮ", explication: "ຮ a une petite queue en haut à droite." },
    { type: "paires", sansRom: true, consigne: "Voyelles longues : associez chaque syllabe à sa lecture", paires: [["ກາ", "kaa"], ["ກື", "kuue"], ["ເກ", "kee"], ["ໂກ", "koo"], ["ເກີ", "kooe"], ["ເກືອ", "kuea"]] },
    { type: "paires", sansRom: true, consigne: "Voyelles longues : associez chaque syllabe à sa lecture", paires: [["ກີ", "kii"], ["ກູ", "kuu"], ["ແກ", "kaae"], ["ກໍ", "kaaw"], ["ເກຍ", "kia"], ["ກົວ", "kua"]] },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce mot ?", question: "ງູ", options: ["nguu", "naa", "kuu"], reponse: "nguu", explication: "ງ = ng, ◌ູ = uu, placé en dessous." },
    { type: "traduction", sens: "en-fr", sansRom: true, consigne: "Lisez ce mot et écrivez-le en lettres latines", question: "ມາ", reponses: ["maa / ma"] },
    { type: "ecoute", sansRom: true, consigne: "Écoutez, puis touchez ce que vous avez entendu", audio: "ປາ", traduction: "poisson", options: ["ປາ", "ງູ", "ຕາ"], reponse: "ປາ" },
    { type: "traduction", sens: "en-fr", sansRom: true, consigne: "Lisez ce mot et écrivez-le en lettres latines", question: "ດີ", reponses: ["dii / di"] },
    { type: "ecoute", sansRom: true, consigne: "Écoutez, puis touchez ce que vous avez entendu", audio: "ແມວ", traduction: "chat", options: ["ແມວ", "ບ້ານ", "ໄກ່"], reponse: "ແມວ" },
    { type: "traduction", sens: "en-fr", sansRom: true, consigne: "Lisez ce mot et écrivez-le en lettres latines", question: "ຕາ", reponses: ["taa / ta"] },
    { type: "traduction", sens: "en-fr", sansRom: true, consigne: "Lisez ce mot et écrivez-le en lettres latines", question: "ນົກ", reponses: ["nok / nog"] },
  ],
});
