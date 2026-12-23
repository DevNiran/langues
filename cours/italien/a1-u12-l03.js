Cours.lecon("italien", {
  id: "a1-u12-l03",
  titre: "Ne : en",
  objectifs: ["Remplacer une quantité", "Dire « en parler »", "Placer ne dans la phrase"],
  vocabulaire: [
    { id: "it.ne", en: "ne", fr: "en", exemple: { en: "Ne vuoi un po'?", fr: "Tu en veux un peu ?" } },
    { id: "it.quanti", en: "quanti", fr: "combien de", exemple: { en: "Quanti ne vuoi?", fr: "Combien en veux-tu ?" } },
    { id: "it.nessuno", en: "nessuno", fr: "aucun / personne", exemple: { en: "Non ne ho nessuno.", fr: "Je n'en ai aucun." } },
    { id: "it.parlarne", en: "parlarne", fr: "en parler", exemple: { en: "Voglio parlarne con te.", fr: "Je veux en parler avec toi." } },
    { id: "it.abbastanza", en: "abbastanza", fr: "assez", exemple: { en: "Grazie, ne ho abbastanza.", fr: "Merci, j'en ai assez." } },
    { id: "it.averne-voglia", en: "averne voglia", fr: "en avoir envie", exemple: { en: "Un gelato? Ne ho voglia!", fr: "Une glace ? J'en ai envie !" } },
  ],
  grammaire: `## Ne = en
| Emploi | Exemple |
|---|---|
| une quantité | *Quante mele vuoi? — **Ne** voglio tre.* |
| « de cela » | *Non **ne** parlo mai.* |
| avec *avere bisogno, voglia, paura* | ***Ne** ho bisogno.* |

## Dès qu'il y a un nombre
*Hai fratelli? — Sì, **ne** ho due.* Sans nombre ni quantité, on dit *li, le* : *Le mele? **Le** compro.*

## La place
- avant le verbe : ***Ne** prendo uno.*
- collé à l'infinitif : *Vorrei compra**rne** due.*`,
  exercices: [
    { type: "trous", question: "Quanti libri hai? ___ ho dieci.", indice: "en", reponses: ["Ne"] },
    { type: "paires", paires: [["ne", "en"], ["quanti", "combien de"], ["nessuno", "aucun / personne"], ["parlarne", "en parler"], ["abbastanza", "assez"]] },
    { type: "trous", question: "Voglio parlar___ con te.", indice: "en (collé)", reponses: ["ne"] },
    { type: "ordre", question: "Tu en veux un peu ?", mots: ["Ne", "vuoi", "un", "po'?"], reponses: ["Ne vuoi un po'?"] },
    { type: "traduction", sens: "fr-en", question: "J'en veux deux.", reponses: ["Ne voglio due. / Ne voglio due!"] },
    { type: "dictee", audio: "Quanti ne vuoi?", traduction: "Combien en veux-tu ?", reponses: ["Quanti ne vuoi?"] },
    { type: "traduction", sens: "fr-en", question: "Je n'en parle jamais.", reponses: ["Non ne parlo mai."] },
    { type: "ecoute", audio: "Non ne ho nessuno.", traduction: "Je n'en ai aucun.", options: ["Non ne ho nessuno.", "Voglio parlarne con te.", "Grazie, ne ho abbastanza."], reponse: "Non ne ho nessuno." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Tu as des sœurs ? — J'en ai une. »", options: ["Ne ho una.", "La ho una.", "Ho ne una."], reponse: "Ne ho una." },
    { type: "ordre", question: "Une glace ? J'en ai envie !", mots: ["Un", "gelato?", "Ne", "ho", "voglia!"], reponses: ["Un gelato? Ne ho voglia!"] },
    { type: "dictee", audio: "Grazie, ne ho abbastanza.", traduction: "Merci, j'en ai assez.", reponses: ["Grazie, ne ho abbastanza."] },
  ],
});
