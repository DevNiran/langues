Cours.lecon("neerlandais", {
  id: "a1-u01-l03",
  titre: "Les sons du néerlandais",
  objectifs: ["Prononcer g, ch et sch", "Dire ui, eu, ij / ei et oe", "Distinguer voyelles longues et courtes"],
  vocabulaire: [
    { id: "nl.groot", en: "groot", fr: "grand", note: "g raclé + oo long : « khrôt ».", exemple: { en: "Het huis is groot.", fr: "La maison est grande." } },
    { id: "nl.lachen", en: "lachen", fr: "rire", note: "ch = même son raclé que le g.", exemple: { en: "Wij lachen veel.", fr: "Nous rions beaucoup." } },
    { id: "nl.school", en: "de school", fr: "l'école", note: "sch = « s » + son raclé : « skhôl ». Jamais « chol ».", exemple: { en: "De school is groot.", fr: "L'école est grande." } },
    { id: "nl.huis", en: "het huis", fr: "la maison", note: "ui : commencez un « eu » de « peur », glissez vers « i » : environ « heuïs ».", exemple: { en: "Het huis is mooi.", fr: "La maison est belle." } },
    { id: "nl.deur", en: "de deur", fr: "la porte", note: "eu = « eu » de « deux » : facile pour un francophone.", exemple: { en: "De deur is open.", fr: "La porte est ouverte." } },
    { id: "nl.mijn", en: "mijn", fr: "mon / ma", note: "ij et ei se prononcent pareil, environ « èï ». Le n final est presque muet.", exemple: { en: "Mijn naam is Sanne.", fr: "Mon nom est Sanne." } },
    { id: "nl.trein", en: "de trein", fr: "le train", note: "ei = ij : « trèïn ».", exemple: { en: "De trein is te laat.", fr: "Le train est en retard." } },
    { id: "nl.boek", en: "het boek", fr: "le livre", note: "oe = « ou » : « bouk ».", exemple: { en: "Het boek is goed.", fr: "Le livre est bon." } },
    { id: "nl.man", en: "de man", fr: "l'homme", note: "a court (une seule lettre dans une syllabe fermée).", exemple: { en: "De man is lang.", fr: "L'homme est grand." } },
    { id: "nl.maan", en: "de maan", fr: "la lune", note: "aa = a long. « man » et « maan » sont deux mots différents.", exemple: { en: "De maan is mooi.", fr: "La lune est belle." } },
    { id: "nl.water", en: "het water", fr: "l'eau", note: "w = entre v et le w anglais, lèvres légèrement arrondies.", exemple: { en: "Een glas water, alsjeblieft.", fr: "Un verre d'eau, s'il te plaît." } },
    { id: "nl.fiets", en: "de fiets", fr: "le vélo", note: "ie = « i ». Le mot néerlandais par excellence !", exemple: { en: "Ik heb een fiets.", fr: "J'ai un vélo." } },
  ],
  grammaire: `## Le g et le ch : raclés
**g** et **ch** se prononcent pareil : un son frotté au fond de la gorge, comme la jota espagnole (*goed*, *lachen*). Dans le sud et en Flandre, ce son est plus doux.

**sch** = « s » + ce son : *school* = « skhôl ». En fin de mot (*-isch*), on dit simplement « is » : *logisch*.

## Les voyelles composées
| Écrit | Son | Exemple |
|---|---|---|
| oe | « ou » | *boek* |
| eu | « eu » de « deux » | *deur* |
| ui | « eu » glissant vers « i » | *huis* |
| ij / ei | environ « èï » | *mijn*, *trein* |
| ie | « i » | *fiets* |
| ou / au | « aou » | *oud*, *blauw* |

Le son **ui** est le plus difficile : écoutez-le souvent.

## Voyelles longues et courtes
Une voyelle **doublée** (aa, ee, oo, uu) est **longue** ; une voyelle seule devant une consonne finale est **courte** :
- *man* (homme) / *maan* (lune)
- *bom* (bombe) / *boom* (arbre)

## Les consonnes
- **w** : entre « v » et le w anglais. *water*.
- **v** : souvent proche d'un « f » doux : *vader* (père).
- **j** = « y » : *ja* = « ya ».
- **d** et **b** en fin de mot = **t** et **p** : *goed* = « khout ».
- Le **-en** final se réduit souvent à **e** : *lachen* = « lakhe ».`,
  exercices: [
    { type: "ecoute", audio: "de maan", traduction: "la lune", options: ["de maan", "de man"], reponse: "de maan", explication: "aa = a long." },
    { type: "ecoute", audio: "het huis", traduction: "la maison", options: ["het huis", "het hees"], reponse: "het huis" },
    { type: "qcm", consigne: "Comment se prononce le g de « goed » ?", question: "goed", audio: "goed", options: ["raclé au fond de la gorge", "comme le g de « gare »", "comme le j de « jour »"], reponse: "raclé au fond de la gorge" },
    { type: "qcm", consigne: "Comment se prononce « oe » dans « boek » ?", question: "het boek", audio: "het boek", options: ["« ou »", "« o-é »", "« eu »"], reponse: "« ou »" },
    { type: "paires", paires: [["het huis", "la maison"], ["de deur", "la porte"], ["de trein", "le train"], ["de fiets", "le vélo"]] },
    { type: "dictee", audio: "de school", traduction: "l'école", reponses: ["de school"], explication: "sch = s + son raclé." },
    { type: "traduction", sens: "fr-en", question: "J'ai un vélo.", reponses: ["Ik heb een fiets."] },
    { type: "ecoute", audio: "De trein is te laat.", traduction: "Le train est en retard.", options: ["De trein is te laat.", "De trein is daar.", "De tuin is te laat."], reponse: "De trein is te laat." },
    { type: "trous", question: "Mijn ___ is Sanne. (nom)", indice: "nom", reponses: ["naam"] },
    { type: "qcm", consigne: "« mijn » et « trein » ont le même son de voyelle. Lequel ?", question: "ij / ei", audio: "mijn", options: ["environ « èï »", "« i »", "« ij » comme en anglais"], reponse: "environ « èï »" },
    { type: "dictee", audio: "Het huis is mooi.", traduction: "La maison est belle.", reponses: ["Het huis is mooi."] },
    { type: "traduction", sens: "fr-en", question: "Un verre d'eau, s'il te plaît.", reponses: ["Een glas water, alsjeblieft."] },
    { type: "trous", question: "Het ___ is goed. (livre)", indice: "livre", reponses: ["boek"] },
    { type: "dictee", audio: "De deur is open.", traduction: "La porte est ouverte.", reponses: ["De deur is open."] },
    { type: "traduction", sens: "en-fr", question: "Wij lachen veel.", reponses: ["Nous rions beaucoup. / On rit beaucoup."] },
  ],
});
