Cours.lecon("espagnol", {
  id: "b1-u11-l01",
  titre: "Se lo digo, dámelo",
  objectifs: ["Combiner deux pronoms", "Remplacer le par se", "Placer les pronoms"],
  vocabulaire: [
    { id: "es.te-lo-digo", en: "te lo digo", fr: "je te le dis", exemple: { en: "Te lo digo en serio.", fr: "Je te le dis sérieusement." } },
    { id: "es.se-lo-doy", en: "se lo doy", fr: "je le lui donne", exemple: { en: "Mañana se lo doy a Marta.", fr: "Demain, je le donne à Marta." } },
    { id: "es.damelo", en: "dámelo", fr: "donne-le-moi", exemple: { en: "Si no lo quieres, dámelo.", fr: "Si tu ne le veux pas, donne-le-moi." } },
    { id: "es.se-me-olvido-b1-u11-l01", en: "se me olvidó", fr: "j'ai oublié (ça m'est sorti de la tête)", exemple: { en: "Se me olvidó la cartera.", fr: "J'ai oublié mon portefeuille." } },
    { id: "es.se-me-cayo", en: "se me cayó", fr: "je l'ai fait tomber (sans le vouloir)", exemple: { en: "Se me cayó el móvil.", fr: "J'ai fait tomber mon portable." } },
    { id: "es.no-se-lo-digas", en: "no se lo digas", fr: "ne le lui dis pas", exemple: { en: "No se lo digas a nadie.", fr: "Ne le dis à personne." } },
    { id: "es.decirselo", en: "decírselo", fr: "le lui dire", exemple: { en: "Quiero decírselo yo.", fr: "Je veux le lui dire moi-même." } },
  ],
  grammaire: `## L'ordre : à qui, puis quoi
| À qui | Quoi | |
|---|---|---|
| *me* | *lo* | ***Me lo** das.* Tu me le donnes. |
| *te* | *la* | ***Te la** envío.* |
| *nos* | *los* | ***Nos los** traen.* |

## Le + lo est interdit : se lo
« le lo doy » n'existe pas : on dit ***se lo** doy*, quelle que soit la personne : à lui, à elle, à vous, à eux. On précise si besoin : *Se lo doy **a ella**.*

## Où les mettre ?
| Verbe | Place |
|---|---|
| conjugué | avant : *Te lo digo.* |
| impératif | collés : *Dí**melo**.* |
| impératif négatif | avant : *No me lo digas.* |
| infinitif, gérondif | collés, ou avant le premier verbe : *Quiero decír**telo** = **Te lo** quiero decir.* |

L'accent écrit garde le son à sa place : *da → dámelo*, *diciendo → diciéndotelo*.

## Ce n'est pas ma faute : se me…
L'objet devient le sujet, la personne subit : *Se **me** cayó el vaso. Se **nos** acabó el pan.* — Nous n'avons plus de pain. *Se **le** rompió el coche.*`,
  exercices: [
    { type: "trous", question: "Mañana ___ lo doy a Marta.", indice: "lui", reponses: ["se"] },
    { type: "paires", paires: [["te lo digo", "je te le dis"], ["se lo doy", "je le lui donne"], ["dámelo", "donne-le-moi"], ["se me olvidó", "j'ai oublié (ça m'est sorti de la tête)"], ["se me cayó", "je l'ai fait tomber (sans le vouloir)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Donne-le-moi ! »", options: ["¡Dámelo!", "¡Me lo da!", "¡Dálome!"], reponse: "¡Dámelo!" },
    { type: "ordre", question: "Je te le dis sérieusement.", mots: ["Te", "lo", "digo", "en", "serio."], reponses: ["Te lo digo en serio."] },
    { type: "trous", question: "Se me ___ el móvil.", indice: "tomber, passé", reponses: ["cayó"] },
    { type: "dictee", audio: "Mañana se lo doy a Marta.", traduction: "Demain, je le donne à Marta.", reponses: ["Mañana se lo doy a Marta."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ne le lui dis pas. »", options: ["No se lo digas.", "No le lo digas.", "No dígaselo."], reponse: "No se lo digas." },
    { type: "ecoute", audio: "Si no lo quieres, dámelo.", traduction: "Si tu ne le veux pas, donne-le-moi.", options: ["Si no lo quieres, dámelo.", "Se me olvidó la cartera.", "Se me cayó el móvil."], reponse: "Si no lo quieres, dámelo." },
    { type: "traduction", sens: "fr-en", question: "Je te le dis sérieusement.", reponses: ["Te lo digo en serio."] },
    { type: "ordre", question: "Je veux le lui dire moi-même.", mots: ["Quiero", "decírselo", "yo."], reponses: ["Quiero decírselo yo."] },
    { type: "dictee", audio: "No se lo digas a nadie.", traduction: "Ne le dis à personne.", reponses: ["No se lo digas a nadie."] },
  ],
});
