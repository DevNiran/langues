Cours.lecon("allemand", {
  id: "a1-u07-l03",
  titre: "Ich stehe auf : les verbes séparables",
  objectifs: ["Reconnaître un verbe séparable", "Placer la particule", "Raconter sa journée"],
  vocabulaire: [
    { id: "de.aufstehen", en: "aufstehen", fr: "se lever", exemple: { en: "Ich stehe um sieben auf.", fr: "Je me lève à sept heures." } },
    { id: "de.anrufen", en: "anrufen", fr: "appeler (téléphone)", exemple: { en: "Ich rufe dich morgen an.", fr: "Je t'appelle demain." } },
    { id: "de.einkaufen", en: "einkaufen", fr: "faire les courses", exemple: { en: "Samstags kaufen wir ein.", fr: "Le samedi, nous faisons les courses." } },
    { id: "de.fernsehen", en: "fernsehen", fr: "regarder la télé", exemple: { en: "Abends sieht er fern.", fr: "Le soir, il regarde la télé." } },
    { id: "de.mitkommen", en: "mitkommen", fr: "venir avec", exemple: { en: "Kommst du mit?", fr: "Tu viens avec (nous) ?" } },
    { id: "de.anfangen", en: "anfangen", fr: "commencer", exemple: { en: "Der Unterricht fängt um acht an.", fr: "Le cours commence à huit heures." } },
  ],
  grammaire: `## La particule part à la fin
| Infinitif | Phrase |
|---|---|
| ***auf**stehen* | *Ich stehe um sieben **auf**.* |
| ***an**rufen* | *Er ruft seine Mutter **an**.* |
| ***ein**kaufen* | *Wir kaufen heute **ein**.* |

## Quelles particules ?
*ab-, an-, auf-, aus-, ein-, mit-, nach-, vor-, zu-, zurück-, weg-, fern-* : **accentuées**, donc séparables.

## Celles qui restent
*be-, ver-, er-, ent-, ge-, zer-* ne se séparent **jamais** : *Ich **ver**stehe dich.*

## Avec un modal
Le verbe reste entier à la fin : *Ich muss früh **aufstehen**.*`,
  exercices: [
    { type: "trous", question: "Ich stehe um sieben ___.", indice: "particule de aufstehen", reponses: ["auf"] },
    { type: "paires", paires: [["aufstehen", "se lever"], ["anrufen", "appeler (téléphone)"], ["einkaufen", "faire les courses"], ["fernsehen", "regarder la télé"], ["mitkommen", "venir avec"]] },
    { type: "trous", question: "Ich rufe dich morgen ___.", indice: "particule de anrufen", reponses: ["an"] },
    { type: "ordre", question: "Je me lève à sept heures.", mots: ["Ich", "stehe", "um", "sieben", "auf."], reponses: ["Ich stehe um sieben auf."] },
    { type: "traduction", sens: "fr-en", question: "Je me lève à huit heures.", reponses: ["Ich stehe um acht auf. / Ich stehe um acht Uhr auf."] },
    { type: "dictee", audio: "Ich rufe dich morgen an.", traduction: "Je t'appelle demain.", reponses: ["Ich rufe dich morgen an."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Lequel est séparable ?", options: ["anrufen", "verstehen", "bezahlen"], reponse: "anrufen" },
    { type: "ecoute", audio: "Samstags kaufen wir ein.", traduction: "Le samedi, nous faisons les courses.", options: ["Samstags kaufen wir ein.", "Abends sieht er fern.", "Kommst du mit?"], reponse: "Samstags kaufen wir ein." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle phrase est correcte ?", options: ["Er sieht abends fern.", "Er fernsieht abends.", "Er sieht abends an."], reponse: "Er sieht abends fern." },
    { type: "ordre", question: "Le cours commence à huit heures.", mots: ["Der", "Unterricht", "fängt", "um", "acht", "an."], reponses: ["Der Unterricht fängt um acht an."] },
    { type: "dictee", audio: "Kommst du mit?", traduction: "Tu viens avec (nous) ?", reponses: ["Kommst du mit?"] },
  ],
});
