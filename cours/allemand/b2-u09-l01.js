Cours.lecon("allemand", {
  id: "b2-u09-l01",
  titre: "Texte : quitter Berlin",
  objectifs: ["Suivre une argumentation", "Repérer les connecteurs", "Résumer un point de vue"],
  vocabulaire: [
    { id: "de.kundigen", en: "kündigen", fr: "démissionner, résilier", exemple: { en: "Sie hat gestern gekündigt.", fr: "Elle a démissionné hier." } },
    { id: "de.aufs-land-ziehen", en: "aufs Land ziehen", fr: "s'installer à la campagne", exemple: { en: "Wir sind aufs Land gezogen.", fr: "Nous nous sommes installés à la campagne." } },
    { id: "de.die-miete", en: "die Miete", fr: "le loyer", exemple: { en: "Die Mieten sind zu hoch.", fr: "Les loyers sont trop élevés." } },
    { id: "de.verzichten-auf", en: "verzichten auf", fr: "renoncer à", exemple: { en: "Ich kann auf Luxus verzichten.", fr: "Je peux renoncer au luxe." } },
    { id: "de.der-nachteil", en: "der Nachteil", fr: "l'inconvénient", exemple: { en: "Alles hat Vor- und Nachteile.", fr: "Tout a des avantages et des inconvénients." } },
    { id: "de.bereuen", en: "bereuen", fr: "regretter", exemple: { en: "Ich habe es nie bereut.", fr: "Je ne l'ai jamais regretté." } },
  ],
  grammaire: `## Le texte
*Vor zwei Jahren haben mein Mann und ich gekündigt und sind von Berlin aufs Land gezogen.* *Unsere Freunde hielten uns für verrückt.*

*Ehrlich gesagt hatte ich anfangs auch Zweifel.* *Einerseits gibt es in der Großstadt alles, andererseits sind die Mieten viel zu hoch.* *Außerdem sahen wir uns wegen der vielen Überstunden kaum noch.*

*Inzwischen arbeitet mein Mann von zu Hause aus, während ich eine kleine Bäckerei eröffnet habe.* *Wir verdienen zwar weniger, aber wir geben auch weniger aus.*

*Natürlich gibt es auch Nachteile.* *Das nächste Krankenhaus ist weit weg, und im Winter ist die Straße manchmal gesperrt.*

*Trotzdem haben wir es nie bereut.* *Die Kinder spielen draußen, und abends essen wir alle zusammen.* *Für mich ist genau das Glück.*

## La traduction
Il y a deux ans, mon mari et moi avons démissionné et quitté Berlin pour la campagne. Nos amis nous prenaient pour des fous. Pour être honnête, au début, j'avais aussi des doutes. D'un côté, dans une grande ville, il y a tout ; de l'autre, les loyers sont bien trop élevés. De plus, à cause des nombreuses heures supplémentaires, nous nous voyions à peine. Entre-temps, mon mari s'est mis à travailler de la maison, tandis que j'ai ouvert une petite boulangerie. Nous gagnons certes moins, mais nous dépensons moins aussi. Bien sûr, il y a des inconvénients : l'hôpital le plus proche est loin et, en hiver, la route est parfois fermée. Malgré tout, nous ne l'avons jamais regretté. Les enfants jouent dehors et le soir nous mangeons tous ensemble. Pour moi, c'est exactement cela, le bonheur.

## À réutiliser
- *ehrlich gesagt* — pour être honnête
- *jemanden **für** verrückt **halten*** — prendre quelqu'un pour un fou
- *einerseits…, andererseits…* — d'un côté…, de l'autre
- *kaum noch* — presque plus
- *zwar…, aber…* — certes…, mais`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Warum sahen sie sich kaum noch?", options: ["wegen der Überstunden", "wegen der Kinder", "wegen des Winters"], reponse: "wegen der Überstunden" },
    { type: "paires", paires: [["kündigen", "démissionner, résilier"], ["aufs Land ziehen", "s'installer à la campagne"], ["die Miete", "le loyer"], ["verzichten auf", "renoncer à"], ["der Nachteil", "l'inconvénient"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Was macht die Frau jetzt?", options: ["Sie hat eine Bäckerei.", "Sie arbeitet im Krankenhaus.", "Sie arbeitet von zu Hause aus."], reponse: "Sie hat eine Bäckerei." },
    { type: "ordre", question: "Elle a démissionné hier.", mots: ["Sie", "hat", "gestern", "gekündigt."], reponses: ["Sie hat gestern gekündigt."] },
    { type: "trous", question: "Wir verdienen ___ weniger, aber wir sind glücklich.", indice: "certes", reponses: ["zwar"] },
    { type: "dictee", audio: "Wir sind aufs Land gezogen.", traduction: "Nous nous sommes installés à la campagne.", reponses: ["Wir sind aufs Land gezogen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Sie hielten uns für verrückt. »", options: ["Ils nous prenaient pour des fous.", "Ils nous ont arrêtés.", "Ils nous rendaient fous."], reponse: "Ils nous prenaient pour des fous." },
    { type: "ecoute", audio: "Die Mieten sind zu hoch.", traduction: "Les loyers sont trop élevés.", options: ["Die Mieten sind zu hoch.", "Ich kann auf Luxus verzichten.", "Alles hat Vor- und Nachteile."], reponse: "Die Mieten sind zu hoch." },
    { type: "traduction", sens: "fr-en", question: "Je ne l'ai jamais regretté.", reponses: ["Ich habe es nie bereut. / Das habe ich nie bereut. / Ich habe es niemals bereut."] },
    { type: "ordre", question: "Je ne l'ai jamais regretté.", mots: ["Ich", "habe", "es", "nie", "bereut."], reponses: ["Ich habe es nie bereut."] },
    { type: "dictee", audio: "Alles hat Vor- und Nachteile.", traduction: "Tout a des avantages et des inconvénients.", reponses: ["Alles hat Vor- und Nachteile."] },
  ],
});
