Cours.lecon("allemand", {
  id: "c1-u07-l01",
  titre: "Texte : parler deux langues",
  objectifs: ["Lire un texte de niveau journal", "Repérer le style nominal", "Défendre une idée"],
  vocabulaire: [
    { id: "de.die-zweisprachigkeit", en: "die Zweisprachigkeit", fr: "le bilinguisme", exemple: { en: "Zweisprachigkeit ist heute ganz normal.", fr: "Le bilinguisme est tout à fait normal aujourd'hui." } },
    { id: "de.behindern", en: "behindern", fr: "entraver", exemple: { en: "Der Lärm behindert die Arbeit.", fr: "Le bruit entrave le travail." } },
    { id: "de.die-aufmerksamkeit", en: "die Aufmerksamkeit", fr: "l'attention", exemple: { en: "Musik fördert die Aufmerksamkeit.", fr: "La musique favorise l'attention." } },
    { id: "de.ubertreiben", en: "übertreiben", fr: "exagérer", exemple: { en: "Man sollte nicht übertreiben.", fr: "Il ne faudrait pas exagérer." } },
    { id: "de.der-irrtum", en: "der Irrtum", fr: "l'erreur, l'idée fausse", exemple: { en: "Das ist ein weit verbreiteter Irrtum.", fr: "C'est une erreur très répandue." } },
    { id: "de.abhangen-von", en: "abhängen von", fr: "dépendre de", exemple: { en: "Alles hängt vom Wetter ab.", fr: "Tout dépend du temps." } },
  ],
  grammaire: `## Le texte
*Lange Zeit glaubte man, Zweisprachigkeit behindere die Entwicklung des Kindes.* *Heute behaupten Forscher eher das Gegenteil.*

*Wer zwei Sprachen spricht, muss ständig zwischen ihnen wählen, ohne es überhaupt zu merken.* *Ein solches Training soll die Aufmerksamkeit fördern.*

*Allerdings sollte man nicht übertreiben.* *Zweisprachigkeit macht niemanden klüger, sie öffnet lediglich eine weitere Tür.*

*Ein weit verbreiteter Irrtum besteht darin, dass man nur als Kind eine Sprache fließend lernen könne.* *In Wirklichkeit hängt alles davon ab, wie oft man die Sprache benutzt.*

*Eine andere Sprache zu sprechen bedeutet nicht nur, Wörter zu übersetzen, sondern die Welt mit anderen Augen zu sehen.*

## La traduction
Longtemps, on a cru que le bilinguisme entravait le développement de l'enfant. Aujourd'hui, les chercheurs affirment plutôt le contraire. Qui parle deux langues doit constamment choisir entre elles, sans même s'en apercevoir. Un tel entraînement favoriserait l'attention. Il ne faudrait toutefois pas exagérer : le bilinguisme ne rend personne plus intelligent, il ouvre simplement une porte de plus. Une erreur très répandue consiste à croire qu'on ne peut apprendre une langue couramment que dans l'enfance. En réalité, tout dépend de la fréquence à laquelle on l'emploie. Parler une autre langue, ce n'est pas seulement traduire des mots, c'est voir le monde avec d'autres yeux.

## À repérer
- *man glaubte, … **behindere*** ; *dass man … **könne*** : subjonctif I, l'auteur prend ses distances
- ***Wer** …, muss …* — celui qui…
- ***soll** … fördern* — favoriserait, dit-on
- *besteht **darin**, dass…* ; *hängt **davon** ab, wie…* : le mot en *da-* annonce la phrase
- *nicht nur…, **sondern** (auch)*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Was glaubte man früher?", options: ["dass Zweisprachigkeit schadet", "dass Zweisprachigkeit klüger macht", "dass Erwachsene besser lernen"], reponse: "dass Zweisprachigkeit schadet" },
    { type: "paires", paires: [["die Zweisprachigkeit", "le bilinguisme"], ["behindern", "entraver"], ["die Aufmerksamkeit", "l'attention"], ["übertreiben", "exagérer"], ["der Irrtum", "l'erreur, l'idée fausse"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Selon le texte, un adulte peut-il parler couramment ?", options: ["Oui, s'il emploie souvent la langue.", "Non, il faut commencer enfant.", "Oui, s'il est très intelligent."], reponse: "Oui, s'il emploie souvent la langue." },
    { type: "ordre", question: "Le bilinguisme est tout à fait normal aujourd'hui.", mots: ["Zweisprachigkeit", "ist", "heute", "ganz", "normal."], reponses: ["Zweisprachigkeit ist heute ganz normal."] },
    { type: "trous", question: "Alles hängt ___ ab, wie oft man übt.", indice: "de cela", reponses: ["davon"] },
    { type: "dictee", audio: "Der Lärm behindert die Arbeit.", traduction: "Le bruit entrave le travail.", reponses: ["Der Lärm behindert die Arbeit."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ein solches Training soll helfen »", options: ["un tel entraînement aiderait, dit-on", "un tel entraînement doit aider, c'est un ordre", "un tel entraînement a aidé"], reponse: "un tel entraînement aiderait, dit-on" },
    { type: "ecoute", audio: "Musik fördert die Aufmerksamkeit.", traduction: "La musique favorise l'attention.", options: ["Musik fördert die Aufmerksamkeit.", "Man sollte nicht übertreiben.", "Das ist ein weit verbreiteter Irrtum."], reponse: "Musik fördert die Aufmerksamkeit." },
    { type: "traduction", sens: "fr-en", question: "C'est une erreur très répandue.", reponses: ["Das ist ein weit verbreiteter Irrtum. / Das ist ein sehr verbreiteter Irrtum."] },
    { type: "ordre", question: "Tout dépend du temps.", mots: ["Alles", "hängt", "vom", "Wetter", "ab."], reponses: ["Alles hängt vom Wetter ab."] },
    { type: "dictee", audio: "Das ist ein weit verbreiteter Irrtum.", traduction: "C'est une erreur très répandue.", reponses: ["Das ist ein weit verbreiteter Irrtum."] },
  ],
});
