// Langues proposées. Pour ajouter une langue : docs/priorites/MODELE.md.
// - dans : « Traduisez en … » ; voix : adjectif pour « voix … indisponible »
// - codeVoix : voix de Windows en secours ; ecriture : "latine" ou système propre (romanisation acceptée)
// - reponse : écritures acceptées, rappelées sous le champ de saisie
// - sansVoix : aucun appareil courant n'a de voix pour cette langue, seuls les enregistrements comptent
// - bientot : la langue apparaît dans le choix des langues mais n'est pas encore ouvrable
Cours.langues([
  { id: "anglais", nom: "Anglais", natif: "English", code: "EN", couleur: "violet", dans: "en anglais", voix: "anglaise", codeVoix: "en-US", ecriture: "latine" },
  { id: "espagnol", nom: "Espagnol", natif: "Español", code: "ES", couleur: "corail", dans: "en espagnol", voix: "espagnole", codeVoix: "es-ES", ecriture: "latine" },
  { id: "italien", nom: "Italien", natif: "Italiano", code: "IT", couleur: "vert", dans: "en italien", voix: "italienne", codeVoix: "it-IT", ecriture: "latine" },
  { id: "allemand", nom: "Allemand", natif: "Deutsch", code: "DE", couleur: "ambre", dans: "en allemand", voix: "allemande", codeVoix: "de-DE", ecriture: "latine" },
  { id: "neerlandais", nom: "Néerlandais", natif: "Nederlands", code: "NL", couleur: "bleu", dans: "en néerlandais", voix: "néerlandaise", codeVoix: "nl-NL", ecriture: "latine" },
  { id: "japonais", nom: "Japonais", natif: "日本語", code: "JA", couleur: "rose", dans: "en japonais", voix: "japonaise", codeVoix: "ja-JP", ecriture: "kana et kanji", reponse: "en japonais ou en rōmaji" },
  { id: "coreen", nom: "Coréen", natif: "한국어", code: "KO", couleur: "sarcelle", dans: "en coréen", voix: "coréenne", codeVoix: "ko-KR", ecriture: "hangul", reponse: "en hangul ou en romanisation" },
  { id: "mandarin", nom: "Chinois mandarin", natif: "中文", code: "ZH", couleur: "rouge", dans: "en chinois", voix: "chinoise", codeVoix: "zh-CN", ecriture: "caractères et pinyin", reponse: "en caractères chinois ou en pinyin (tons facultatifs)" },
  { id: "russe", nom: "Russe", natif: "Русский", code: "RU", couleur: "marine", dans: "en russe", voix: "russe", codeVoix: "ru-RU", ecriture: "cyrillique", translit: "cyrillique" },
  { id: "thai", nom: "Thaï", natif: "ภาษาไทย", code: "TH", couleur: "ciel", dans: "en thaï", voix: "thaïe", codeVoix: "th-TH", ecriture: "alphabet thaï", reponse: "en alphabet thaï ou en lettres latines (tons facultatifs)" },
  { id: "laotien", nom: "Laotien", natif: "ພາສາລາວ", code: "LO", couleur: "lotus", dans: "en laotien", voix: "laotienne", codeVoix: "lo-LA", sansVoix: true, ecriture: "alphabet laotien", reponse: "en alphabet laotien ou en lettres latines (tons facultatifs)" },
]);
