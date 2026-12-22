Cours.lecon("japonais", {
  id: "a2-u07-l01",
  titre: "La forme potentielle",
  objectifs: ["Dire ce qu'on peut faire", "Former le potentiel", "Exprimer une intention"],
  vocabulaire: [
    { id: "ja.dekiru", en: "できる", rom: "dekiru", fr: "pouvoir / savoir faire", exemple: { en: "りょうりが できますか。", rom: "ryōri ga dekimasu ka.", fr: "Savez-vous cuisiner ?" } },
    { id: "ja.yomeru", en: "よめる", rom: "yomeru", fr: "pouvoir lire", exemple: { en: "かんじが すこし よめます。", rom: "kanji ga sukoshi yomemasu.", fr: "Je sais lire un peu les kanji." } },
    { id: "ja.hanaseru", en: "はなせる", rom: "hanaseru", fr: "pouvoir parler", exemple: { en: "にほんごが はなせますか。", rom: "nihongo ga hanasemasu ka.", fr: "Parlez-vous japonais ?" } },
    { id: "ja.tsumori", en: "つもり", rom: "tsumori", fr: "intention", exemple: { en: "らいねん りゅうがくする つもりです。", rom: "rainen ryūgaku suru tsumori desu.", fr: "J'ai l'intention d'étudier à l'étranger l'an prochain." } },
    { id: "ja.oyogeru", en: "およげる", rom: "oyogeru", fr: "savoir nager", exemple: { en: "おとうとは まだ およげない。", rom: "otōto wa mada oyogenai.", fr: "Mon petit frère ne sait pas encore nager." } },
    { id: "ja.yo-ni-naru", en: "ようになる", rom: "yō ni naru", fr: "finir par / en venir à", exemple: { en: "やっと はなせるように なった。", rom: "yatto hanaseru yō ni natta.", fr: "J'arrive enfin à parler." } },
  ],
  grammaire: `## La forme potentielle
| Groupe | Règle | Exemple |
|---|---|---|
| 1 | son **u → e + る** | *の**む** → の**める***, *い**く** → い**ける*** |
| 2 | *る → **られる*** | *たべ**られる*** (souvent *たべ**れる*** à l'oral) |
| 3 | | *する → **できる***, *くる → **こられる*** |

L'objet prend plutôt *が* : *かんじ**が** よめる*.

## Autre façon, facile
verbe neutre + *ことが できる* : *およぐ **ことが できます**。* (oyogu koto ga dekimasu)

## Projets
| | |
|---|---|
| *〜つもりです* | j'ai l'intention de |
| *〜よていです* (yotei) | c'est prévu |
| *〜(よ)うと おもう* | je pense faire : *い**こうと おもう*** |

## Voir et entendre tout seuls
*みえる* (mieru) être visible, *きこえる* (kikoeru) être audible.`,
  romanisation: {"のめる":"nomeru","のまれる":"nomareru","のみる":"nomiru","できる":"dekiru","すれる":"sureru","される":"sareru","つもり":"tsumori","にほんごが はなせますか。":"nihongo ga hanasemasu ka","にほんごを はなせますか。":"nihongo o hanasemasu ka"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "potentiel de « のむ »", options: ["のめる", "のまれる", "のみる"], reponse: "のめる" },
    { type: "paires", paires: [["できる", "pouvoir / savoir faire"], ["よめる", "pouvoir lire"], ["はなせる", "pouvoir parler"], ["つもり", "intention"], ["およげる", "savoir nager"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "potentiel de « する »", options: ["できる", "すれる", "される"], reponse: "できる" },
    { type: "ordre", question: "Je sais lire un peu les kanji.", mots: ["かんじが", "すこし", "よめます。"], reponses: ["かんじが すこし よめます。"] },
    { type: "trous", question: "らいねん いく ___です。", indice: "intention", reponses: ["つもり"] },
    { type: "dictee", audio: "らいねん りゅうがくする つもりです。", traduction: "J'ai l'intention d'étudier à l'étranger l'an prochain.", reponses: ["らいねん りゅうがくする つもりです。"] },
    { type: "traduction", sens: "fr-en", question: "Parlez-vous japonais ?", reponses: ["にほんごが はなせますか。 / 日本語が話せますか / にほんごを はなせますか。 / 日本語を話せますか"] },
    { type: "ecoute", audio: "おとうとは まだ およげない。", traduction: "Mon petit frère ne sait pas encore nager.", options: ["おとうとは まだ およげない。", "やっと はなせるように なった。", "りょうりが できますか。"], reponse: "おとうとは まだ およげない。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« およげない »", options: ["ne sait pas nager", "ne nage plus", "ne veut pas nager"], reponse: "ne sait pas nager" },
    { type: "ordre", question: "Savez-vous cuisiner ?", mots: ["りょうりが", "できますか。"], reponses: ["りょうりが できますか。"] },
    { type: "dictee", audio: "やっと はなせるように なった。", traduction: "J'arrive enfin à parler.", reponses: ["やっと はなせるように なった。"] },
  ],
});
