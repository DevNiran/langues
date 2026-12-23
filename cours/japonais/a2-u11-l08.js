Cours.lecon("japonais", {
  id: "a2-u11-l08",
  titre: "あく, あける : tout seul ou par quelqu'un",
  objectifs: ["Distinguer les deux verbes d'une paire", "Choisir が ou を", "Retenir les paires courantes"],
  vocabulaire: [
    { id: "ja.aku", en: "あく", rom: "aku", fr: "s'ouvrir", exemple: { en: "ドアが あきます。", rom: "doa ga akimasu.", fr: "La porte s'ouvre." } },
    { id: "ja.akeru", en: "あける", rom: "akeru", fr: "ouvrir", exemple: { en: "まどを あけて ください。", rom: "mado o akete kudasai.", fr: "Ouvrez la fenêtre, s'il vous plaît." } },
    { id: "ja.shimaru", en: "しまる", rom: "shimaru", fr: "se fermer", exemple: { en: "みせは くじに しまります。", rom: "mise wa kuji ni shimarimasu.", fr: "Le magasin ferme à neuf heures." } },
    { id: "ja.shimeru", en: "しめる", rom: "shimeru", fr: "fermer", exemple: { en: "ドアを しめましたか。", rom: "doa o shimemashita ka.", fr: "Avez-vous fermé la porte ?" } },
    { id: "ja.tsuku", en: "つく", rom: "tsuku", fr: "s'allumer", exemple: { en: "でんきが つきません。", rom: "denki ga tsukimasen.", fr: "La lumière ne s'allume pas." } },
    { id: "ja.tsukeru", en: "つける", rom: "tsukeru", fr: "allumer", exemple: { en: "テレビを つけても いいですか。", rom: "terebi o tsukete mo ii desu ka.", fr: "Je peux allumer la télé ?" } },
    { id: "ja.kowareru-a2-u11-l08", en: "こわれる", rom: "kowareru", fr: "se casser", exemple: { en: "パソコンが こわれました。", rom: "pasokon ga kowaremashita.", fr: "L'ordinateur est tombé en panne." } },
  ],
  grammaire: `## Deux verbes, deux particules
| | Particule | Exemple |
|---|---|---|
| ça se fait | ***が*** | *ドア**が** あく* |
| quelqu'un le fait | ***を*** | *ドア**を** あける* |

## Les paires à connaître
| Tout seul (*が*) | Par quelqu'un (*を*) | Sens |
|---|---|---|
| *あく* | *あける* | ouvrir |
| *しまる* | *しめる* | fermer |
| *つく* | *つける* | allumer |
| *きえる* | *けす* | éteindre |
| *はじまる* | *はじめる* | commencer |
| *こわれる* | *こわす* | casser |
| *おちる* | *おとす* | tomber |

## Avec ている : l'état
*まどが あいて **います**。* (mado ga aite imasu) — La fenêtre **est** ouverte. On prend le verbe « tout seul ».

## Une excuse à la japonaise
*コップが **われました**。* (koppu ga waremashita) — Le verre s'est cassé. *コップを **わりました**。* (koppu o warimashita) — **J'ai** cassé le verre : c'est ma faute.`,
  romanisation: {"が":"ga","を":"o","でんきが つきません。":"denki ga tsukimasen.","でんきを つけません。":"denki o tsukemasen.","でんきを つきません。":"denki o tsukimasen.","コップを わりました。":"koppu o warimashita.","コップが われました。":"koppu ga waremashita.","コップが あります。":"koppu ga arimasu.","ドアを しめましたか。":"doa o shimemashita ka."},
  exercices: [
    { type: "trous", question: "ドア___ あきます。", indice: "(particule)", reponses: ["が"] },
    { type: "paires", paires: [["あく", "s'ouvrir"], ["あける", "ouvrir"], ["しまる", "se fermer"], ["しめる", "fermer"], ["つく", "s'allumer"]] },
    { type: "trous", question: "まど___ あけて ください。", indice: "(particule)", reponses: ["を"] },
    { type: "ordre", question: "Ouvrez la fenêtre, s'il vous plaît.", mots: ["まどを", "あけて", "ください。"], reponses: ["まどを あけて ください。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« La lumière ne s'allume pas. »", options: ["でんきが つきません。", "でんきを つけません。", "でんきを つきません。"], reponse: "でんきが つきません。" },
    { type: "dictee", audio: "みせは くじに しまります。", traduction: "Le magasin ferme à neuf heures.", reponses: ["みせは くじに しまります。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour reconnaître sa faute :", options: ["コップを わりました。", "コップが われました。", "コップが あります。"], reponse: "コップを わりました。" },
    { type: "ecoute", audio: "テレビを つけても いいですか。", traduction: "Je peux allumer la télé ?", options: ["テレビを つけても いいですか。", "ドアが あきます。", "ドアを しめましたか。"], reponse: "テレビを つけても いいですか。" },
    { type: "traduction", sens: "fr-en", question: "Avez-vous fermé la porte ?", reponses: ["ドアを しめましたか。 / ドアを閉めましたか。"] },
    { type: "ordre", question: "Avez-vous fermé la porte ?", mots: ["ドアを", "しめましたか。"], reponses: ["ドアを しめましたか。"] },
    { type: "dictee", audio: "ドアが あきます。", traduction: "La porte s'ouvre.", reponses: ["ドアが あきます。"] },
  ],
});
