Cours.lecon("neerlandais", {
  id: "c1-u05-l01",
  titre: "Ver-, be-, ont-, her-",
  objectifs: ["Deviner un verbe par son préfixe", "Distinguer préfixe soudé et séparé", "Enrichir son vocabulaire"],
  vocabulaire: [
    { id: "nl.zich-vergissen", en: "zich vergissen", fr: "se tromper", exemple: { en: "Sorry, ik heb me vergist.", fr: "Désolé, je me suis trompé." } },
    { id: "nl.bespreken", en: "bespreken", fr: "discuter de, réserver", exemple: { en: "We moeten dit morgen bespreken.", fr: "Nous devons en discuter demain." } },
    { id: "nl.ontdekken", en: "ontdekken", fr: "découvrir", exemple: { en: "Ik heb een leuk café ontdekt.", fr: "J'ai découvert un café sympa." } },
    { id: "nl.herhalen", en: "herhalen", fr: "répéter", exemple: { en: "Kunt u dat even herhalen?", fr: "Pouvez-vous répéter cela ?" } },
    { id: "nl.verbeteren", en: "verbeteren", fr: "améliorer, corriger", exemple: { en: "Je Nederlands is erg verbeterd.", fr: "Ton néerlandais s'est bien amélioré." } },
    { id: "nl.ontslaan", en: "ontslaan", fr: "licencier", exemple: { en: "Hij is vorige maand ontslagen.", fr: "Il a été licencié le mois dernier." } },
  ],
  grammaire: `## L'idée derrière chaque préfixe
| Préfixe | Idée | Exemples |
|---|---|---|
| *ver-* | changement, erreur, éloignement | ***ver**anderen, zich **ver**slapen, **ver**trekken* |
| *be-* | rend transitif | *antwoorden **op** → **be**antwoorden* |
| *ont-* | retrait, début | ***ont**kennen, **ont**staan* |
| *her-* | à nouveau | ***her**kennen, **her**openen* |
| *ge-* | (figé) | ***ge**beuren, **ge**loven* |
| *er-* | (figé) | ***er**kennen, **er**varen* |

Non accentués, jamais séparés, sans *ge-* au participe : *vertaald, ontdekt, besproken*.

## Une racine, plusieurs verbes : staan
| Verbe | Sens |
|---|---|
| *verstaan* | comprendre (entendre) |
| *bestaan* | exister |
| *ontstaan* | naître, se former |
| *opstaan* | se lever |
| *toestaan* | autoriser |
| *bijstaan* | assister |

## Verstaan ou begrijpen ?
- *Ik **versta** je niet, het is te lawaaiig.* — Je ne t'entends pas bien.
- *Ik **begrijp** je niet.* — Je ne saisis pas ce que tu veux dire.

## L'accent change tout
- ***vóór**komen* (séparable) : se produire ; *voor**kó**men* (soudé) : éviter, prévenir
- ***dóór**lopen* : continuer à marcher ; *door**ló**pen* : parcourir`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "La ligne est mauvaise, vous dites :", options: ["Ik versta je niet.", "Ik begrijp je niet.", "Ik besta niet."], reponse: "Ik versta je niet." },
    { type: "paires", paires: [["zich vergissen", "se tromper"], ["bespreken", "discuter de, réserver"], ["ontdekken", "découvrir"], ["herhalen", "répéter"], ["verbeteren", "améliorer, corriger"]] },
    { type: "trous", question: "Kunt u dat even ___halen?", indice: "répéter", reponses: ["her"] },
    { type: "ordre", question: "Désolé, je me suis trompé.", mots: ["Sorry,", "ik", "heb", "me", "vergist."], reponses: ["Sorry, ik heb me vergist."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ontstaan »", options: ["naître, se former", "se lever", "autoriser"], reponse: "naître, se former" },
    { type: "dictee", audio: "We moeten dit morgen bespreken.", traduction: "Nous devons en discuter demain.", reponses: ["We moeten dit morgen bespreken."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« voorkómen »", options: ["prévenir, éviter", "se produire souvent", "venir devant"], reponse: "prévenir, éviter" },
    { type: "ecoute", audio: "Ik heb een leuk café ontdekt.", traduction: "J'ai découvert un café sympa.", options: ["Ik heb een leuk café ontdekt.", "Kunt u dat even herhalen?", "Je Nederlands is erg verbeterd."], reponse: "Ik heb een leuk café ontdekt." },
    { type: "traduction", sens: "fr-en", question: "Désolé, je me suis trompé.", reponses: ["Sorry, ik heb me vergist."] },
    { type: "ordre", question: "Il a été licencié le mois dernier.", mots: ["Hij", "is", "vorige", "maand", "ontslagen."], reponses: ["Hij is vorige maand ontslagen."] },
    { type: "dictee", audio: "Je Nederlands is erg verbeterd.", traduction: "Ton néerlandais s'est bien amélioré.", reponses: ["Je Nederlands is erg verbeterd."] },
  ],
});
