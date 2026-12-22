Cours.lecon("italien", {
  id: "c1-u01-l01",
  titre: "Les italiens régionaux",
  objectifs: ["Situer les variantes régionales", "Reconnaître quelques mots", "S'adapter à l'accent"],
  vocabulaire: [
    { id: "it.mo", en: "mo", fr: "maintenant (centre, sud)", exemple: { en: "Mo vengo, aspetta.", fr: "J'arrive maintenant, attends." } },
    { id: "it.il-babbo", en: "il babbo", fr: "le papa (Toscane)", exemple: { en: "Il mio babbo è di Siena.", fr: "Mon papa est de Sienne." } },
    { id: "it.l-anguria", en: "l'anguria", fr: "la pastèque (nord)", note: "Rome : cocomero.", exemple: { en: "Compriamo un'anguria fresca.", fr: "Achetons une pastèque fraîche." } },
    { id: "it.la-gruccia", en: "la gruccia", fr: "le cintre (Toscane, Rome)", note: "Nord : ometto, stampella ailleurs.", exemple: { en: "Metti la giacca sulla gruccia.", fr: "Mets la veste sur le cintre." } },
    { id: "it.il-guaglione", en: "il guaglione", fr: "le gars (Naples)", exemple: { en: "È un bravo guaglione.", fr: "C'est un bon gars." } },
    { id: "it.bello-mio", en: "bello mio", fr: "mon cher / mon pote", exemple: { en: "Bello mio, hai ragione tu.", fr: "Mon cher, c'est toi qui as raison." } },
  ],
  grammaire: `## Une langue, plusieurs couleurs
| Zone | Trait | Exemple |
|---|---|---|
| Nord | doubles affaiblies, passé composé partout | *ho visto* |
| Toscane | « c » soufflé | *la casa* → « la hasa » |
| Rome | mots coupés | *andiamo* → « annamo » |
| Naples | voyelles finales éteintes | *tutto* → « tutt' » |
| Sud | passato remoto, *voi* de politesse | *Ieri andai…* |

## Un objet, plusieurs noms
| Français | Nord | Centre | Sud |
|---|---|---|---|
| pastèque | *anguria* | *cocomero* | *mellone* (Naples) |
| gamin | *bocia, fioeu* | *regazzino* | *guaglione, picciotto* |

## Accent ou dialecte ?
L'accent colore l'italien ; le **dialecte** est souvent une langue à part (voir C2).`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« la hasa » s'entend", options: ["en Toscane", "à Turin", "à Naples"], reponse: "en Toscane" },
    { type: "paires", paires: [["mo", "maintenant (centre, sud)"], ["il babbo", "le papa (Toscane)"], ["l'anguria", "la pastèque (nord)"], ["la gruccia", "le cintre (Toscane, Rome)"], ["il guaglione", "le gars (Naples)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« annamo » (Rome) =", options: ["andiamo", "annoiamo", "amiamo"], reponse: "andiamo" },
    { type: "ordre", question: "J'arrive maintenant, attends.", mots: ["Mo", "vengo,", "aspetta."], reponses: ["Mo vengo, aspetta."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« il babbo »", options: ["le papa", "le bébé", "le grand-père"], reponse: "le papa" },
    { type: "dictee", audio: "Il mio babbo è di Siena.", traduction: "Mon papa est de Sienne.", reponses: ["Il mio babbo è di Siena."] },
    { type: "trous", question: "« cocomero » à Milan se dit ___", indice: "pastèque", reponses: ["anguria"] },
    { type: "ecoute", audio: "Compriamo un'anguria fresca.", traduction: "Achetons une pastèque fraîche.", options: ["Compriamo un'anguria fresca.", "Metti la giacca sulla gruccia.", "È un bravo guaglione."], reponse: "Compriamo un'anguria fresca." },
    { type: "traduction", sens: "fr-en", question: "J'arrive, attends !", reponses: ["Arrivo, aspetta! / Vengo, aspetta!"] },
    { type: "ordre", question: "Mon cher, c'est toi qui as raison.", mots: ["Bello", "mio,", "hai", "ragione", "tu."], reponses: ["Bello mio, hai ragione tu."] },
    { type: "dictee", audio: "È un bravo guaglione.", traduction: "C'est un bon gars.", reponses: ["È un bravo guaglione."] },
  ],
});
