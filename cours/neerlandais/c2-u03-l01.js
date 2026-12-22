Cours.lecon("neerlandais", {
  id: "c2-u03-l01",
  titre: "Dialectes et accents",
  objectifs: ["Situer dialectes et langues régionales", "Reconnaître quelques accents", "Comprendre des formules"],
  vocabulaire: [
    { id: "nl.de-zachte-g", en: "de zachte g", fr: "le g doux", exemple: { en: "Zij praat met een zachte g.", fr: "Elle parle avec un g doux." } },
    { id: "nl.houdoe", en: "houdoe", fr: "au revoir (Brabant)", exemple: { en: "Houdoe en bedankt!", fr: "Au revoir et merci !" } },
    { id: "nl.het-fries", en: "het Fries", fr: "le frison", exemple: { en: "Het Fries is een echte taal.", fr: "Le frison est une vraie langue." } },
    { id: "nl.het-accent", en: "het accent", fr: "l'accent", exemple: { en: "Hij heeft een Limburgs accent.", fr: "Il a l'accent limbourgeois." } },
    { id: "nl.amai", en: "amai", fr: "oh là là (Flandre)", exemple: { en: "Amai, dat is veel!", fr: "Oh là là, ça fait beaucoup !" } },
    { id: "nl.verstaan", en: "verstaan", fr: "comprendre (entendre)", exemple: { en: "Ik versta hem niet goed.", fr: "Je ne comprends pas bien ce qu'il dit." } },
  ],
  grammaire: `## Une langue à part : le frison
Deuxième langue officielle, proche de l'anglais : *Bûter, brea en griene tsiis* (du beurre, du pain et du fromage vert). *Goeie!* — Salut !

## Quatre portraits
| Région | Trait | Exemple |
|---|---|---|
| **Limbourg** | intonation chantante, *ich* | *Ich bin* |
| **Brabant** | g doux, *houdoe* | *een bietje* (un peu) |
| **Anvers** | ij → « âi », *amai* | *'t Stad* : « la » ville ! |
| **Flandre occ.** | g → h | *goed* → « hoed » |
| **Groningue, Drenthe** | voyelles avalées, *moi* | *lopen* → « loop'm » |

## Verstaan ou begrijpen ?
- *verstaan* : bien **entendre** les mots
- *begrijpen* : saisir le **sens**

Utile : *Ik **versta** u niet, kunt u iets langzamer praten?*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le frison est", options: ["une langue à part entière", "un accent d'Anvers", "un argot"], reponse: "une langue à part entière" },
    { type: "paires", paires: [["de zachte g", "le g doux"], ["houdoe", "au revoir (Brabant)"], ["het Fries", "le frison"], ["het accent", "l'accent"], ["amai", "oh là là (Flandre)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Houdoe! » s'entend", options: ["dans le Brabant", "à Groningue", "en Frise"], reponse: "dans le Brabant" },
    { type: "ordre", question: "Elle parle avec un g doux.", mots: ["Zij", "praat", "met", "een", "zachte", "g."], reponses: ["Zij praat met een zachte g."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Amai! » vient de", options: ["Flandre", "Hollande du Nord", "Frise"], reponse: "Flandre" },
    { type: "dictee", audio: "Houdoe en bedankt!", traduction: "Au revoir et merci !", reponses: ["Houdoe en bedankt!"] },
    { type: "trous", question: "Ik ___ u niet, het is te luid. (entendre)", indice: "comprends", reponses: ["versta"] },
    { type: "ecoute", audio: "Het Fries is een echte taal.", traduction: "Le frison est une vraie langue.", options: ["Het Fries is een echte taal.", "Hij heeft een Limburgs accent.", "Amai, dat is veel!"], reponse: "Het Fries is een echte taal." },
    { type: "traduction", sens: "fr-en", question: "Il a l'accent limbourgeois.", reponses: ["Hij heeft een Limburgs accent."] },
    { type: "ordre", question: "Je ne comprends pas bien ce qu'il dit.", mots: ["Ik", "versta", "hem", "niet", "goed."], reponses: ["Ik versta hem niet goed."] },
    { type: "dictee", audio: "Amai, dat is veel!", traduction: "Oh là là, ça fait beaucoup !", reponses: ["Amai, dat is veel!"] },
  ],
});
