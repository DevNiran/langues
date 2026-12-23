Cours.lecon("allemand", {
  id: "b1-u05-l02",
  titre: "Wenn ich reich wäre…",
  objectifs: ["Imaginer l'irréel", "Mettre le conditionnel des deux côtés", "Donner un conseil"],
  vocabulaire: [
    { id: "de.wenn-ich-ware", en: "wenn ich … wäre", fr: "si j'étais", exemple: { en: "Wenn ich reich wäre, würde ich reisen.", fr: "Si j'étais riche, je voyagerais." } },
    { id: "de.an-deiner-stelle", en: "an deiner Stelle", fr: "à ta place", exemple: { en: "An deiner Stelle würde ich warten.", fr: "À ta place, j'attendrais." } },
    { id: "de.du-solltest", en: "du solltest", fr: "tu devrais", exemple: { en: "Du solltest mehr schlafen.", fr: "Tu devrais dormir davantage." } },
    { id: "de.wenn-ich-konnte", en: "wenn ich könnte", fr: "si je pouvais", exemple: { en: "Wenn ich könnte, käme ich sofort.", fr: "Si je pouvais, je viendrais tout de suite." } },
    { id: "de.der-rat", en: "der Rat", fr: "le conseil", exemple: { en: "Ich brauche deinen Rat.", fr: "J'ai besoin de ton conseil." } },
    { id: "de.im-lotto-gewinnen", en: "im Lotto gewinnen", fr: "gagner au loto", exemple: { en: "Was würdest du tun, wenn du im Lotto gewinnen würdest?", fr: "Que ferais-tu si tu gagnais au loto ?" } },
  ],
  grammaire: `## Conditionnel des DEUX côtés
| Français | Allemand |
|---|---|
| Si j'**étais** riche, je **voyagerais** | *Wenn ich reich **wäre**, **würde** ich reisen.* |
| Si j'**avais** le temps, je **viendrais** | *Wenn ich Zeit **hätte**, **würde** ich kommen.* |

Le français met l'imparfait après « si », l'allemand **non**.

## Réel ou irréel ?
| Possible | Imaginé |
|---|---|
| *Wenn ich Zeit **habe**, **komme** ich.* | *Wenn ich Zeit **hätte**, **käme** ich.* |

## Sans wenn : le verbe en tête
***Hätte** ich Zeit, würde ich kommen.*

## Conseiller
*Du **solltest**… — **An deiner Stelle** würde ich… — **Ich würde** an deiner Stelle…*

## Si seulement !
*Wenn ich **nur** mehr Zeit hätte!* — Si seulement j'avais plus de temps !`,
  exercices: [
    { type: "trous", question: "Wenn ich reich ___, …", indice: "étais", reponses: ["wäre"] },
    { type: "paires", paires: [["wenn ich … wäre", "si j'étais"], ["an deiner Stelle", "à ta place"], ["du solltest", "tu devrais"], ["wenn ich könnte", "si je pouvais"], ["der Rat", "le conseil"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Si j'avais le temps »", options: ["Wenn ich Zeit hätte", "Wenn ich Zeit hatte", "Wenn ich habe Zeit"], reponse: "Wenn ich Zeit hätte" },
    { type: "ordre", question: "Si j'étais riche, je voyagerais.", mots: ["Wenn", "ich", "reich", "wäre,", "würde", "ich", "reisen."], reponses: ["Wenn ich reich wäre, würde ich reisen."] },
    { type: "traduction", sens: "fr-en", question: "À ta place, j'attendrais.", reponses: ["An deiner Stelle würde ich warten. / Ich würde an deiner Stelle warten."] },
    { type: "dictee", audio: "An deiner Stelle würde ich warten.", traduction: "À ta place, j'attendrais.", reponses: ["An deiner Stelle würde ich warten."] },
    { type: "traduction", sens: "fr-en", question: "Tu devrais dormir.", reponses: ["Du solltest schlafen."] },
    { type: "ecoute", audio: "Du solltest mehr schlafen.", traduction: "Tu devrais dormir davantage.", options: ["Du solltest mehr schlafen.", "Wenn ich könnte, käme ich sofort.", "Ich brauche deinen Rat."], reponse: "Du solltest mehr schlafen." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Hätte ich Zeit, … »", options: ["Si j'avais le temps…", "J'avais le temps…", "Ai-je le temps ?"], reponse: "Si j'avais le temps…" },
    { type: "ordre", question: "Que ferais-tu si tu gagnais au loto ?", mots: ["Was", "würdest", "du", "tun,", "wenn", "du", "im", "Lotto", "gewinnen", "würdest?"], reponses: ["Was würdest du tun, wenn du im Lotto gewinnen würdest?"] },
    { type: "dictee", audio: "Ich brauche deinen Rat.", traduction: "J'ai besoin de ton conseil.", reponses: ["Ich brauche deinen Rat."] },
  ],
});
