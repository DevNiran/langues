Cours.lecon("neerlandais", {
  id: "a2-u09-l01",
  titre: "Sinds, geleden, over : la durée",
  objectifs: ["Dire depuis quand", "Dire il y a", "Dire dans et pendant"],
  vocabulaire: [
    { id: "nl.sinds-a2-u09-l01", en: "sinds", fr: "depuis", exemple: { en: "Ik woon hier sinds 2020.", fr: "J'habite ici depuis 2020." } },
    { id: "nl.al-twee-jaar", en: "al twee jaar", fr: "depuis (déjà) deux ans", exemple: { en: "Ik woon hier al twee jaar.", fr: "J'habite ici depuis deux ans." } },
    { id: "nl.geleden", en: "geleden", fr: "il y a", note: "Se place après la durée.", exemple: { en: "Ik ben een uur geleden gekomen.", fr: "Je suis arrivé il y a une heure." } },
    { id: "nl.over-een-uur", en: "over een uur", fr: "dans une heure", exemple: { en: "De trein vertrekt over een uur.", fr: "Le train part dans une heure." } },
    { id: "nl.hoe-lang", en: "hoe lang", fr: "combien de temps", exemple: { en: "Hoe lang leer je al Nederlands?", fr: "Depuis combien de temps apprends-tu le néerlandais ?" } },
    { id: "nl.van-tot", en: "van … tot", fr: "de … à", exemple: { en: "Ik werk van negen tot vijf.", fr: "Je travaille de neuf à cinq." } },
    { id: "nl.een-uur-lang", en: "een uur lang", fr: "pendant une heure", exemple: { en: "We hebben een uur lang gewacht.", fr: "Nous avons attendu pendant une heure." } },
  ],
  grammaire: `## Le tableau
| Français | Néerlandais |
|---|---|
| depuis + durée | ***al** twee jaar* |
| depuis + date | ***sinds** 2020, **sinds** maandag* |
| il y a | *twee jaar **geleden*** |
| dans | ***over** twee jaar* |
| pendant | *twee jaar (**lang**)* |
| jusqu'à | ***tot** vijf uur* |

## Depuis : le verbe au présent
*Ik **woon** hier al twee jaar.* — J'habite ici depuis deux ans.

## Pas de pluriel après un nombre
| Avec un nombre | Sans nombre |
|---|---|
| *twee **jaar**, drie **uur*** | *vele **jaren*** |
| mais *twee **dagen**, drie **weken**, vier **maanden*** | |

*jaar, uur, kwartier* restent au singulier.

## Il y a : deux traductions
- ***Er is** een trein.* — Il y a un train.
- *een uur **geleden*** — il y a une heure`,
  exercices: [
    { type: "trous", question: "Ik ben een uur ___ gekomen.", indice: "il y a", reponses: ["geleden"] },
    { type: "paires", paires: [["sinds", "depuis"], ["al twee jaar", "depuis (déjà) deux ans"], ["geleden", "il y a"], ["over een uur", "dans une heure"], ["hoe lang", "combien de temps"]] },
    { type: "trous", question: "De trein vertrekt ___ een uur.", indice: "dans", reponses: ["over"] },
    { type: "ordre", question: "J'habite ici depuis 2020.", mots: ["Ik", "woon", "hier", "sinds", "2020."], reponses: ["Ik woon hier sinds 2020."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« depuis deux ans »", options: ["al twee jaar", "sinds twee jaren geleden", "over twee jaar"], reponse: "al twee jaar" },
    { type: "dictee", audio: "Ik woon hier al twee jaar.", traduction: "J'habite ici depuis deux ans.", reponses: ["Ik woon hier al twee jaar."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« trois heures » (durée)", options: ["drie uur", "drie uren lang geleden", "drie uurs"], reponse: "drie uur" },
    { type: "ecoute", audio: "Ik ben een uur geleden gekomen.", traduction: "Je suis arrivé il y a une heure.", options: ["Ik ben een uur geleden gekomen.", "De trein vertrekt over een uur.", "Hoe lang leer je al Nederlands?"], reponse: "Ik ben een uur geleden gekomen." },
    { type: "traduction", sens: "fr-en", question: "J'habite ici depuis 2020.", reponses: ["Ik woon hier sinds 2020. / Ik woon sinds 2020 hier."] },
    { type: "ordre", question: "Nous avons attendu pendant une heure.", mots: ["We", "hebben", "een", "uur", "lang", "gewacht."], reponses: ["We hebben een uur lang gewacht."] },
    { type: "dictee", audio: "Ik werk van negen tot vijf.", traduction: "Je travaille de neuf à cinq.", reponses: ["Ik werk van negen tot vijf."] },
  ],
});
