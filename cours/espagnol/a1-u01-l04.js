Cours.lecon("espagnol", {
  id: "a1-u01-l04",
  titre: "La politesse",
  objectifs: ["Demander poliment et remercier", "S'excuser et interpeller quelqu'un", "Choisir la bonne formule : perdón, lo siento, con permiso"],
  vocabulaire: [
    { id: "es.por-favor", en: "por favor", fr: "s'il te plaît / s'il vous plaît", exemple: { en: "Un agua, por favor.", fr: "Une eau, s'il vous plaît." } },
    { id: "es.muchas-gracias", en: "muchas gracias", fr: "merci beaucoup", note: "Mot à mot : « beaucoup de mercis ». Jamais « gracias mucho ».", exemple: { en: "¡Muchas gracias, señora!", fr: "Merci beaucoup, madame !" } },
    { id: "es.de-nada", en: "de nada", fr: "de rien", exemple: { en: "Gracias. De nada.", fr: "Merci. De rien." } },
    { id: "es.perdon", en: "perdón", fr: "pardon", note: "Pour une petite gêne (bousculer quelqu'un) ou pour interpeller.", exemple: { en: "¡Ay, perdón!", fr: "Oh, pardon !" } },
    { id: "es.perdone", en: "perdone", fr: "excusez-moi", note: "Avec « usted », pour attirer l'attention d'un inconnu. Avec « tú » : « perdona ».", exemple: { en: "Perdone, ¿dónde está el metro?", fr: "Excusez-moi, où est le métro ?" } },
    { id: "es.lo-siento", en: "lo siento", fr: "je suis désolé(e)", note: "Pour un vrai regret. Mot à mot : « je le ressens ».", exemple: { en: "Lo siento mucho.", fr: "Je suis vraiment désolé." } },
    { id: "es.con-permiso", en: "con permiso", fr: "pardon (pour passer)", note: "Pour passer devant quelqu'un ou quitter une pièce.", exemple: { en: "Con permiso, gracias.", fr: "Pardon, merci." } },
    { id: "es.si-no", en: "sí / no", fr: "oui / non", note: "« sí » (oui) a un accent ; « si » sans accent veut dire « si ».", exemple: { en: "Sí, gracias.", fr: "Oui, merci." } },
    { id: "es.quisiera", en: "quisiera", fr: "je voudrais", note: "La forme la plus polie pour demander. Plus courant au café : « ¿me pone…? ».", exemple: { en: "Quisiera un café.", fr: "Je voudrais un café." } },
    { id: "es.vale", en: "vale", fr: "d'accord", note: "Très utilisé en Espagne. En Amérique latine, on dit plutôt « está bien » ou « okey ».", exemple: { en: "Vale, gracias.", fr: "D'accord, merci." } },
    { id: "es.un-momento", en: "un momento", fr: "un instant", exemple: { en: "Un momento, por favor.", fr: "Un instant, s'il vous plaît." } },
    { id: "es.agua", en: "agua", fr: "eau", note: "Mot féminin, mais on dit « el agua » (pour éviter « la a-gua »). Une eau : « un agua ».", exemple: { en: "Un agua, por favor.", fr: "Une eau, s'il vous plaît." } },
  ],
  grammaire: `## Demander et remercier
- *por favor* — s'il te plaît / s'il vous plaît (une seule formule pour les deux)
- *gracias* / *muchas gracias* — merci / merci beaucoup
- *de nada* — de rien

## Trois façons de dire « pardon »
| Situation | Formule |
|---|---|
| Interpeller un inconnu, une petite gêne | *perdón* / *perdone* |
| Passer devant quelqu'un | *con permiso* |
| Exprimer un vrai regret | *lo siento* |

Le piège : « je suis désolé » ne se traduit pas mot à mot. On dit *lo siento*.

## Demander poliment
- *Quisiera un café.* — Je voudrais un café.
- Au café, en Espagne, on entend souvent *¿Me pone un café?* (« vous me mettez un café ? ») : ce n'est pas impoli.

Les Espagnols disent **moins souvent** *por favor* que les Français disent « s'il vous plaît » : le ton et le sourire comptent davantage.

## Sí et si
- **sí** (avec accent) = oui
- **si** (sans accent) = si (*si quieres*, si tu veux)`,
  exercices: [
    { type: "paires", paires: [["por favor", "s'il vous plaît"], ["de nada", "de rien"], ["lo siento", "je suis désolé"], ["vale", "d'accord"]] },
    { type: "qcm", consigne: "Vous marchez sur le pied de quelqu'un dans le métro. Que dites-vous ?", question: "S'excuser", options: ["¡Perdón!", "¡De nada!", "¡Vale!"], reponse: "¡Perdón!" },
    { type: "qcm", consigne: "Un ami vous annonce une mauvaise nouvelle. Que dites-vous ?", question: "Exprimer un regret", options: ["Lo siento mucho.", "Con permiso.", "De nada."], reponse: "Lo siento mucho.", explication: "« Lo siento » exprime un vrai regret ; « perdón » est pour une petite gêne." },
    { type: "traduction", sens: "fr-en", question: "Merci beaucoup, madame !", reponses: ["¡Muchas gracias, señora!"] },
    { type: "traduction", sens: "en-fr", question: "Un momento, por favor.", reponses: ["Un instant, s'il vous plaît. / Un moment, s'il vous plaît. / Un instant, s'il te plaît."] },
    { type: "ecoute", audio: "Quisiera un café.", traduction: "Je voudrais un café.", options: ["Quisiera un café.", "Quiero un café.", "Quisiera un agua."], reponse: "Quisiera un café." },
    { type: "trous", question: "Gracias. — De ___.", indice: "rien", reponses: ["nada"] },
    { type: "ordre", question: "Excusez-moi, où est le métro ?", mots: ["Perdone,", "¿dónde", "está", "el", "metro?"], reponses: ["Perdone, ¿dónde está el metro?"] },
    { type: "traduction", sens: "fr-en", question: "Une eau, s'il vous plaît.", reponses: ["Un agua, por favor."], explication: "« agua » est féminin, mais on dit « un agua » et « el agua »." },
    { type: "dictee", audio: "Vale, gracias.", traduction: "D'accord, merci.", reponses: ["Vale, gracias."] },
    { type: "qcm", consigne: "Vous devez passer devant quelqu'un dans un couloir étroit. Que dites-vous ?", question: "Passer", options: ["Con permiso.", "Lo siento.", "De nada."], reponse: "Con permiso." },
    { type: "trous", question: "___ un café, por favor. (je voudrais)", indice: "je voudrais", reponses: ["Quisiera"] },
    { type: "traduction", sens: "fr-en", question: "Oui, merci.", reponses: ["Sí, gracias."] },
    { type: "dictee", audio: "Lo siento mucho.", traduction: "Je suis vraiment désolé.", reponses: ["Lo siento mucho."] },
    { type: "traduction", sens: "en-fr", question: "Perdone, ¿dónde está el metro?", reponses: ["Excusez-moi, où est le métro ?"] },
  ],
});
