Cours.lecon("japonais", {
  id: "a2-u07-l01",
  titre: "La forme potentielle : pouvoir",
  objectifs: ["Dire ce qu'on peut faire", "Former le potentiel", "Employer ことが できる"],
  vocabulaire: [
    { id: "ja.dekiru", en: "できる", rom: "dekiru", fr: "pouvoir / savoir faire", exemple: { en: "りょうりが できますか。", rom: "ryōri ga dekimasu ka.", fr: "Savez-vous cuisiner ?" } },
    { id: "ja.yomeru", en: "よめる", rom: "yomeru", fr: "pouvoir lire", exemple: { en: "かんじが すこし よめます。", rom: "kanji ga sukoshi yomemasu.", fr: "Je sais lire un peu les kanji." } },
    { id: "ja.hanaseru", en: "はなせる", rom: "hanaseru", fr: "pouvoir parler", exemple: { en: "にほんごが はなせますか。", rom: "nihongo ga hanasemasu ka.", fr: "Parlez-vous japonais ?" } },
    { id: "ja.oyogeru", en: "およげる", rom: "oyogeru", fr: "savoir nager", exemple: { en: "おとうとは まだ およげない。", rom: "otōto wa mada oyogenai.", fr: "Mon petit frère ne sait pas encore nager." } },
    { id: "ja.yo-ni-naru", en: "ようになる", rom: "yō ni naru", fr: "finir par / en venir à", exemple: { en: "やっと はなせるように なった。", rom: "yatto hanaseru yō ni natta.", fr: "J'arrive enfin à parler." } },
    { id: "ja.mieru", en: "みえる", rom: "mieru", fr: "être visible", exemple: { en: "まどから うみが みえます。", rom: "mado kara umi ga miemasu.", fr: "De la fenêtre, on voit la mer." } },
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

## Un progrès : ように なる
*かんじが よめる**ように なりました**。* (kanji ga yomeru yō ni narimashita) — J'arrive maintenant à lire les kanji.

## Voir et entendre tout seuls
*みえる* (mieru) être visible, *きこえる* (kikoeru) être audible : la chose vient à moi, sans effort. À distinguer de *みられる* : j'ai la possibilité de regarder.`,
  romanisation: {"のめる":"nomeru","のまれる":"nomareru","のみる":"nomiru","できる":"dekiru","すれる":"sureru","される":"sareru","が":"ga","にほんごが はなせますか。":"nihongo ga hanasemasu ka.","にほんごを はなせますか。":"nihongo o hanasemasu ka."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "potentiel de « のむ »", options: ["のめる", "のまれる", "のみる"], reponse: "のめる" },
    { type: "paires", paires: [["できる", "pouvoir / savoir faire"], ["よめる", "pouvoir lire"], ["はなせる", "pouvoir parler"], ["およげる", "savoir nager"], ["ようになる", "finir par / en venir à"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "potentiel de « する »", options: ["できる", "すれる", "される"], reponse: "できる" },
    { type: "ordre", question: "Je sais lire un peu les kanji.", mots: ["かんじが", "すこし", "よめます。"], reponses: ["かんじが すこし よめます。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« およげない »", options: ["ne sait pas nager", "ne nage plus", "ne veut pas nager"], reponse: "ne sait pas nager" },
    { type: "dictee", audio: "おとうとは まだ およげない。", traduction: "Mon petit frère ne sait pas encore nager.", reponses: ["おとうとは まだ およげない。"] },
    { type: "trous", question: "かんじ___ よめます。", indice: "(particule)", reponses: ["が"] },
    { type: "ecoute", audio: "やっと はなせるように なった。", traduction: "J'arrive enfin à parler.", options: ["やっと はなせるように なった。", "まどから うみが みえます。", "りょうりが できますか。"], reponse: "やっと はなせるように なった。" },
    { type: "traduction", sens: "fr-en", question: "Parlez-vous japonais ?", reponses: ["にほんごが はなせますか。 / 日本語が話せますか / にほんごを はなせますか。 / 日本語を話せますか"] },
    { type: "ordre", question: "Savez-vous cuisiner ?", mots: ["りょうりが", "できますか。"], reponses: ["りょうりが できますか。"] },
    { type: "dictee", audio: "まどから うみが みえます。", traduction: "De la fenêtre, on voit la mer.", reponses: ["まどから うみが みえます。"] },
  ],
});
