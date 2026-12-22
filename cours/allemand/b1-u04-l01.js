Cours.lecon("allemand", {
  id: "b1-u04-l01",
  titre: "Les relatives",
  objectifs: ["Construire une relative", "Choisir le cas du pronom", "Placer les virgules"],
  vocabulaire: [
    { id: "de.der", en: "der", fr: "qui (masculin)", exemple: { en: "Der Mann, der dort steht, ist mein Lehrer.", fr: "L'homme qui est là-bas est mon professeur." } },
    { id: "de.den", en: "den", fr: "que (masculin, accusatif)", exemple: { en: "Der Film, den ich sehe, ist gut.", fr: "Le film que je regarde est bon." } },
    { id: "de.dem", en: "dem", fr: "à qui (masculin, datif)", exemple: { en: "Der Freund, dem ich helfe, ist krank.", fr: "L'ami que j'aide est malade." } },
    { id: "de.mit-der", en: "mit der", fr: "avec laquelle", exemple: { en: "Die Frau, mit der ich spreche, ist Ärztin.", fr: "La femme avec qui je parle est médecin." } },
    { id: "de.dessen", en: "dessen", fr: "dont (masculin, neutre)", exemple: { en: "Ein Autor, dessen Bücher ich liebe.", fr: "Un auteur dont j'aime les livres." } },
    { id: "de.alles-was", en: "alles, was", fr: "tout ce que", exemple: { en: "Das ist alles, was ich weiß.", fr: "C'est tout ce que je sais." } },
  ],
  grammaire: `## Deux questions à se poser
1. **Genre et nombre** : ceux du nom repris
2. **Cas** : son rôle **dans la relative**

| | m. | f. | n. | pl. |
|---|---|---|---|---|
| nom. | *der* | *die* | *das* | *die* |
| acc. | *den* | *die* | *das* | *die* |
| dat. | *dem* | *der* | *dem* | ***denen*** |
| gén. | ***dessen*** | ***deren*** | ***dessen*** | ***deren*** |

## Verbe à la fin, entre virgules
*Der Mann**,** **der** dort **steht,** ist mein Lehrer.*

## Avec une préposition
Elle vient devant : *die Stadt, **in der** ich wohne* (ou *wo ich wohne*)

## Was
Après *alles, nichts, etwas, das* : ***was***.`,
  exercices: [
    { type: "trous", question: "Der Mann, ___ dort steht", indice: "qui", reponses: ["der"] },
    { type: "paires", paires: [["der", "qui (masculin)"], ["den", "que (masculin, accusatif)"], ["dem", "à qui (masculin, datif)"], ["mit der", "avec laquelle"], ["dessen", "dont (masculin, neutre)"]] },
    { type: "trous", question: "Der Mann, ___ ich sehe", indice: "que", reponses: ["den"] },
    { type: "ordre", question: "L'homme qui est là-bas est mon professeur.", mots: ["Der", "Mann,", "der", "dort", "steht,", "ist", "mein", "Lehrer."], reponses: ["Der Mann, der dort steht, ist mein Lehrer."] },
    { type: "trous", question: "Die Leute, mit ___ ich arbeite", indice: "qui (pluriel, datif)", reponses: ["denen"] },
    { type: "dictee", audio: "Der Film, den ich sehe, ist gut.", traduction: "Le film que je regarde est bon.", reponses: ["Der Film, den ich sehe, ist gut."] },
    { type: "trous", question: "Alles, ___ ich weiß", indice: "que", reponses: ["was"] },
    { type: "ecoute", audio: "Der Freund, dem ich helfe, ist krank.", traduction: "L'ami que j'aide est malade.", options: ["Der Freund, dem ich helfe, ist krank.", "Die Frau, mit der ich spreche, ist Ärztin.", "Ein Autor, dessen Bücher ich liebe."], reponse: "Der Freund, dem ich helfe, ist krank." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« la femme qui parle »", options: ["die Frau, die spricht", "die Frau, wer spricht", "die Frau, das spricht"], reponse: "die Frau, die spricht" },
    { type: "ordre", question: "C'est tout ce que je sais.", mots: ["Das", "ist", "alles,", "was", "ich", "weiß."], reponses: ["Das ist alles, was ich weiß."] },
    { type: "traduction", sens: "fr-en", question: "Le film que je regarde est bon.", reponses: ["Der Film, den ich sehe, ist gut. / Der Film, den ich schaue, ist gut. / Der Film, den ich gucke, ist gut."] },
    { type: "dictee", audio: "Ein Autor, dessen Bücher ich liebe.", traduction: "Un auteur dont j'aime les livres.", reponses: ["Ein Autor, dessen Bücher ich liebe."] },
  ],
});
