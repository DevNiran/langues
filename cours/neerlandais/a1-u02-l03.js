Cours.lecon("neerlandais", {
  id: "a1-u02-l03",
  titre: "De ou het ?",
  objectifs: ["Distinguer de et het", "Repérer des indices", "Employer een"],
  vocabulaire: [
    { id: "nl.de-man", en: "de man", fr: "l'homme / le mari", exemple: { en: "De man leest een boek.", fr: "L'homme lit un livre." } },
    { id: "nl.de-vrouw", en: "de vrouw", fr: "la femme", exemple: { en: "De vrouw drinkt koffie.", fr: "La femme boit du café." } },
    { id: "nl.het-kind", en: "het kind", fr: "l'enfant", exemple: { en: "Het kind speelt buiten.", fr: "L'enfant joue dehors." } },
    { id: "nl.het-huis", en: "het huis", fr: "la maison", exemple: { en: "Het huis is erg oud.", fr: "La maison est très vieille." } },
    { id: "nl.een-boek", en: "een boek", fr: "un livre", note: "een se dit « eun ».", exemple: { en: "Dat is een goed boek.", fr: "C'est un bon livre." } },
    { id: "nl.het-meisje", en: "het meisje", fr: "la fille", exemple: { en: "Het meisje heeft rood haar.", fr: "La fille a les cheveux roux." } },
  ],
  grammaire: `## Deux articles définis
- **de** : environ deux noms sur trois (masculins et féminins)
- **het** : les neutres (souvent prononcé « 't »)
- pluriel : **toujours de** — *het boek → **de** boeken*
- « un, une » : **een** pour tous ; au pluriel, rien : *Ik lees boeken.*

## Des indices pour het
| Indice | Exemple |
|---|---|
| diminutif en **-je** | *het meisje, het kopje* |
| infinitif devenu nom | *het eten* |
| langues | *het Nederlands* |
| ge-, be-, ver- courts | *het gebouw* (bâtiment) |

## Des indices pour de
| Indice | Exemple |
|---|---|
| personnes, métiers | *de bakker* |
| **-ing, -heid, -tie** | *de rekening, de vrijheid, de vakantie* |
| fruits, arbres | *de appel, de boom* |

## Le conseil
Apprenez **toujours** le nom avec son article : *het huis*, pas « huis ».`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "la fille (meisje)", options: ["het meisje", "de meisje", "die meisje"], reponse: "het meisje" },
    { type: "paires", paires: [["de man", "l'homme / le mari"], ["de vrouw", "la femme"], ["het kind", "l'enfant"], ["het huis", "la maison"], ["een boek", "un livre"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "pluriel de « het boek »", options: ["de boeken", "het boeken", "de boekes"], reponse: "de boeken" },
    { type: "ordre", question: "L'homme lit un livre.", mots: ["De", "man", "leest", "een", "boek."], reponses: ["De man leest een boek."] },
    { type: "trous", question: "___ huis is oud.", indice: "la", reponses: ["Het"] },
    { type: "dictee", audio: "De vrouw drinkt koffie.", traduction: "La femme boit du café.", reponses: ["De vrouw drinkt koffie."] },
    { type: "trous", question: "___ man leest.", indice: "l'", reponses: ["De"] },
    { type: "ecoute", audio: "Het kind speelt buiten.", traduction: "L'enfant joue dehors.", options: ["Het kind speelt buiten.", "Het huis is erg oud.", "Dat is een goed boek."], reponse: "Het kind speelt buiten." },
    { type: "traduction", sens: "fr-en", question: "C'est un bon livre.", reponses: ["Dat is een goed boek. / Het is een goed boek."] },
    { type: "ordre", question: "La fille a les cheveux roux.", mots: ["Het", "meisje", "heeft", "rood", "haar."], reponses: ["Het meisje heeft rood haar."] },
    { type: "dictee", audio: "Dat is een goed boek.", traduction: "C'est un bon livre.", reponses: ["Dat is een goed boek."] },
  ],
});
