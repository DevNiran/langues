Cours.lecon("neerlandais", {
  id: "c2-u02-l01",
  titre: "La littérature et les formes anciennes",
  objectifs: ["Lire un texte littéraire", "Repérer les cas figés", "Situer les grands auteurs"],
  vocabulaire: [
    { id: "nl.de-roman", en: "de roman", fr: "le roman", exemple: { en: "De roman speelt in Amsterdam.", fr: "Le roman se passe à Amsterdam." } },
    { id: "nl.de-schrijver", en: "de schrijver", fr: "l'écrivain", exemple: { en: "De schrijver won een prijs.", fr: "L'écrivain a remporté un prix." } },
    { id: "nl.des", en: "des", fr: "du (ancien génitif)", exemple: { en: "Hij is de man des huizes.", fr: "C'est le maître de maison." } },
    { id: "nl.het-dagboek", en: "het dagboek", fr: "le journal intime", exemple: { en: "Het dagboek van Anne Frank is wereldberoemd.", fr: "Le journal d'Anne Frank est mondialement connu." } },
    { id: "nl.ten-slotte", en: "ten slotte", fr: "enfin, pour finir", exemple: { en: "Ten slotte sprak de koning.", fr: "Enfin, le roi prit la parole." } },
    { id: "nl.het-verhaal", en: "het verhaal", fr: "l'histoire, le récit", exemple: { en: "Het verhaal begint in een café.", fr: "L'histoire commence dans un café." } },
  ],
  grammaire: `## Un début célèbre
*Ik ben makelaar in koffie, en woon op de Lauriergracht, No 37.* (Multatuli, *Max Havelaar*, 1860)

« Je suis courtier en café, et j'habite au 37, Lauriergracht. » Le ton du commerçant satisfait annonce déjà la satire du système colonial.

## Vieux cas figés
| Forme | Sens |
|---|---|
| *de heer **des** huizes* | le maître de maison |
| *'**s** morgens* (= *des morgens*) | le matin |
| ***ter** plaatse* | sur place |
| ***ten** slotte* | enfin |
| *in **der** minne* | à l'amiable |
| *Den Haag, 's-Gravenhage* | « le bois du comte » |

## Repères
| Auteur | Œuvre |
|---|---|
| Multatuli | *Max Havelaar* |
| Anne Frank | *Het Achterhuis* |
| Harry Mulisch | *De Aanslag* |
| Hella Haasse | *Oeroeg* |
| Hugo Claus (Flandre) | *Het verdriet van België* |`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 's morgens » vient de", options: ["des morgens", "is morgens", "als morgens"], reponse: "des morgens" },
    { type: "paires", paires: [["de roman", "le roman"], ["de schrijver", "l'écrivain"], ["des", "du (ancien génitif)"], ["het dagboek", "le journal intime"], ["ten slotte", "enfin, pour finir"]] },
    { type: "trous", question: "de heer ___ huizes", indice: "de la (ancien)", reponses: ["des"] },
    { type: "ordre", question: "Le roman se passe à Amsterdam.", mots: ["De", "roman", "speelt", "in", "Amsterdam."], reponses: ["De roman speelt in Amsterdam."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Multatuli est l'auteur de", options: ["Max Havelaar", "Het Achterhuis", "De Aanslag"], reponse: "Max Havelaar" },
    { type: "dictee", audio: "De schrijver won een prijs.", traduction: "L'écrivain a remporté un prix.", reponses: ["De schrijver won een prijs."] },
    { type: "traduction", sens: "fr-en", question: "Le roman se passe à Amsterdam.", reponses: ["De roman speelt in Amsterdam. / De roman speelt zich af in Amsterdam."] },
    { type: "ecoute", audio: "Hij is de man des huizes.", traduction: "C'est le maître de maison.", options: ["Hij is de man des huizes.", "Het dagboek van Anne Frank is wereldberoemd.", "Ten slotte sprak de koning."], reponse: "Hij is de man des huizes." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ter plaatse »", options: ["sur place", "à la place de", "déplacé"], reponse: "sur place" },
    { type: "ordre", question: "L'histoire commence dans un café.", mots: ["Het", "verhaal", "begint", "in", "een", "café."], reponses: ["Het verhaal begint in een café."] },
    { type: "dictee", audio: "Ten slotte sprak de koning.", traduction: "Enfin, le roi prit la parole.", reponses: ["Ten slotte sprak de koning."] },
  ],
});
