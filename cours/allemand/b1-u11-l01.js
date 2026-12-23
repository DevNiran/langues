Cours.lecon("allemand", {
  id: "b1-u11-l01",
  titre: "Texte : perdu à Hambourg",
  objectifs: ["Suivre un récit complet", "Repérer prétérit et parfait", "Raconter à son tour"],
  vocabulaire: [
    { id: "de.sich-verlaufen", en: "sich verlaufen", fr: "se perdre (à pied)", exemple: { en: "Ich habe mich verlaufen.", fr: "Je me suis perdu." } },
    { id: "de.der-akku", en: "der Akku", fr: "la batterie", exemple: { en: "Mein Akku war leer.", fr: "Je n'avais plus de batterie." } },
    { id: "de.zufallig", en: "zufällig", fr: "par hasard", exemple: { en: "Ich habe sie zufällig getroffen.", fr: "Je l'ai rencontrée par hasard." } },
    { id: "de.einsteigen", en: "einsteigen", fr: "monter (dans un train)", exemple: { en: "Du musst hier einsteigen.", fr: "Tu dois monter ici." } },
    { id: "de.begleiten", en: "begleiten", fr: "accompagner", exemple: { en: "Sie begleitete mich zum Bahnhof.", fr: "Elle m'a accompagné à la gare." } },
    { id: "de.sich-setzen", en: "sich setzen", fr: "s'asseoir", exemple: { en: "Setzen Sie sich doch!", fr: "Asseyez-vous donc !" } },
  ],
  grammaire: `## Le texte
Touchez chaque phrase pour l'écouter. Essayez de comprendre avant de lire la traduction.

*An meinem ersten Tag in Hamburg habe ich mich verlaufen.* *Es war kalt, es regnete, und mein Akku war leer.*

*Fast zwei Stunden lang lief ich durch die Straßen, aber ich fand das Hotel nicht.* *Ich war so müde, dass ich nicht mehr weitergehen konnte.*

*Da sah ich eine alte Frau, die vor einer kleinen Bäckerei saß.* *Ich fragte sie, wo der nächste Bahnhof sei.*

*Sie lächelte und sagte: „Setzen Sie sich erst einmal!“* *Dann brachte sie mir einen heißen Tee und ein Stück Kuchen.*

*Als ich bezahlen wollte, schüttelte sie nur den Kopf.* *Danach begleitete sie mich bis zum Bahnhof.*

*Das ist jetzt viele Jahre her, aber diesen Tag werde ich nie vergessen.*

## La traduction
Le premier jour à Hambourg, je me suis perdu. Il faisait froid, il pleuvait et je n'avais plus de batterie. Pendant près de deux heures, j'ai marché dans les rues sans trouver l'hôtel. J'étais si fatigué que je ne pouvais plus avancer. Alors j'ai vu une vieille dame assise devant une petite boulangerie. Je lui ai demandé où était la gare la plus proche. Elle a souri et m'a dit : « Asseyez-vous d'abord ! » Puis elle m'a apporté un thé chaud et une part de gâteau. Quand j'ai voulu payer, elle a seulement secoué la tête. Ensuite, elle m'a accompagné jusqu'à la gare. Cela fait bien des années, mais je n'oublierai jamais ce jour-là.

## À remarquer
- ***so** müde, **dass**…* — si fatigué que
- ***Als** ich bezahlen wollte* — *als* : une seule fois dans le passé ; *wenn* : chaque fois
- *Das ist viele Jahre **her**.* — Il y a des années de cela.
- *…, wo der Bahnhof **sei*** — question rapportée, forme soignée`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Warum konnte er nicht mehr weitergehen?", options: ["Er war zu müde.", "Es gab keinen Weg mehr.", "Er hatte Hunger."], reponse: "Er war zu müde." },
    { type: "paires", paires: [["sich verlaufen", "se perdre (à pied)"], ["der Akku", "la batterie"], ["zufällig", "par hasard"], ["einsteigen", "monter (dans un train)"], ["begleiten", "accompagner"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Was brachte ihm die Frau?", options: ["Tee und Kuchen", "einen Stadtplan", "einen Regenschirm"], reponse: "Tee und Kuchen" },
    { type: "ordre", question: "Je me suis perdu.", mots: ["Ich", "habe", "mich", "verlaufen."], reponses: ["Ich habe mich verlaufen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Wer hat bezahlt?", options: ["Niemand, sie wollte kein Geld.", "Der Mann hat bezahlt.", "Ein anderer Gast."], reponse: "Niemand, sie wollte kein Geld." },
    { type: "dictee", audio: "Mein Akku war leer.", traduction: "Je n'avais plus de batterie.", reponses: ["Mein Akku war leer."] },
    { type: "trous", question: "___ ich bezahlen wollte, schüttelte sie den Kopf.", indice: "quand (une fois)", reponses: ["Als"] },
    { type: "ecoute", audio: "Ich habe sie zufällig getroffen.", traduction: "Je l'ai rencontrée par hasard.", options: ["Ich habe sie zufällig getroffen.", "Du musst hier einsteigen.", "Sie begleitete mich zum Bahnhof."], reponse: "Ich habe sie zufällig getroffen." },
    { type: "traduction", sens: "fr-en", question: "Je me suis perdu.", reponses: ["Ich habe mich verlaufen."] },
    { type: "ordre", question: "Asseyez-vous donc !", mots: ["Setzen", "Sie", "sich", "doch!"], reponses: ["Setzen Sie sich doch!"] },
    { type: "dictee", audio: "Sie begleitete mich zum Bahnhof.", traduction: "Elle m'a accompagné à la gare.", reponses: ["Sie begleitete mich zum Bahnhof."] },
  ],
});
