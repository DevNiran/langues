Cours.lecon("neerlandais", {
  id: "b2-u08-l01",
  titre: "Texte : quitter Amsterdam",
  objectifs: ["Suivre une argumentation", "Repérer les connecteurs", "Résumer un point de vue"],
  vocabulaire: [
    { id: "nl.ontslag-nemen", en: "ontslag nemen", fr: "démissionner", exemple: { en: "Ze heeft vorige week ontslag genomen.", fr: "Elle a démissionné la semaine dernière." } },
    { id: "nl.het-platteland", en: "het platteland", fr: "la campagne", exemple: { en: "Wij wonen nu op het platteland.", fr: "Nous habitons maintenant à la campagne." } },
    { id: "nl.de-huur", en: "de huur", fr: "le loyer", exemple: { en: "De huur is veel te hoog.", fr: "Le loyer est beaucoup trop élevé." } },
    { id: "nl.het-nadeel", en: "het nadeel", fr: "l'inconvénient", note: "Mot célèbre de Johan Cruijff : « Elk nadeel heb z'n voordeel ».", exemple: { en: "Alles heeft voor- en nadelen.", fr: "Tout a des avantages et des inconvénients." } },
    { id: "nl.spijt-hebben-van", en: "spijt hebben van", fr: "regretter", exemple: { en: "Ik heb er nooit spijt van gehad.", fr: "Je ne l'ai jamais regretté." } },
    { id: "nl.missen", en: "missen", fr: "manquer à (sujet inversé)", exemple: { en: "Soms mis ik mijn vrienden.", fr: "Parfois, mes amis me manquent." } },
  ],
  grammaire: `## Le texte
*Twee jaar geleden hebben mijn man en ik ontslag genomen en zijn we van Amsterdam naar het platteland verhuisd.* *Onze vrienden vonden ons gek.*

*Eerlijk gezegd twijfelde ik in het begin ook.* *Aan de ene kant is er in de stad van alles te doen, aan de andere kant is de huur er veel te hoog.* *Bovendien zagen we elkaar nauwelijks nog door al het overwerk.*

*Inmiddels werkt mijn man vanuit huis, terwijl ik een kleine bakkerij ben begonnen.* *We verdienen weliswaar minder, maar we geven ook minder uit.*

*Natuurlijk zijn er ook nadelen.* *Het ziekenhuis is ver weg en soms mis ik mijn vrienden.*

*Toch hebben we er nooit spijt van gehad.* *De kinderen spelen buiten en 's avonds eten we met z'n allen aan tafel.* *Voor mij is dat nou geluk.*

## La traduction
Il y a deux ans, mon mari et moi avons démissionné et quitté Amsterdam pour la campagne. Nos amis nous trouvaient fous. Pour être honnête, au début, je doutais aussi. D'un côté, en ville, il y a toutes sortes de choses à faire ; de l'autre, le loyer y est beaucoup trop élevé. De plus, nous nous voyions à peine à cause de toutes les heures supplémentaires. Entre-temps, mon mari s'est mis à travailler de la maison, tandis que j'ai lancé une petite boulangerie. Nous gagnons certes moins, mais nous dépensons moins aussi. Bien sûr, il y a des inconvénients : l'hôpital est loin et parfois mes amis me manquent. Pourtant, nous ne l'avons jamais regretté. Les enfants jouent dehors et, le soir, nous mangeons tous ensemble à table. Pour moi, c'est cela, le bonheur.

## À réutiliser
- *eerlijk gezegd* — pour être honnête
- *aan de ene kant…, aan de andere kant…* — d'un côté…, de l'autre
- *nauwelijks nog* — presque plus
- *weliswaar…, maar…* — certes…, mais
- *met z'n allen* — tous ensemble`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Waarom zagen ze elkaar nauwelijks?", options: ["door het overwerk", "door de kinderen", "door het weer"], reponse: "door het overwerk" },
    { type: "paires", paires: [["ontslag nemen", "démissionner"], ["het platteland", "la campagne"], ["de huur", "le loyer"], ["het nadeel", "l'inconvénient"], ["spijt hebben van", "regretter"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Wat doet de vrouw nu?", options: ["Ze heeft een bakkerij.", "Ze werkt in het ziekenhuis.", "Ze werkt vanuit huis."], reponse: "Ze heeft een bakkerij." },
    { type: "ordre", question: "Elle a démissionné la semaine dernière.", mots: ["Ze", "heeft", "vorige", "week", "ontslag", "genomen."], reponses: ["Ze heeft vorige week ontslag genomen."] },
    { type: "trous", question: "We verdienen ___ minder, maar we zijn gelukkig.", indice: "certes", reponses: ["weliswaar"] },
    { type: "dictee", audio: "Wij wonen nu op het platteland.", traduction: "Nous habitons maintenant à la campagne.", reponses: ["Wij wonen nu op het platteland."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Soms mis ik mijn vrienden. »", options: ["Parfois, mes amis me manquent.", "Parfois, je manque à mes amis.", "Parfois, je rate mes amis."], reponse: "Parfois, mes amis me manquent." },
    { type: "ecoute", audio: "De huur is veel te hoog.", traduction: "Le loyer est beaucoup trop élevé.", options: ["De huur is veel te hoog.", "Alles heeft voor- en nadelen.", "Ik heb er nooit spijt van gehad."], reponse: "De huur is veel te hoog." },
    { type: "traduction", sens: "fr-en", question: "Je ne l'ai jamais regretté.", reponses: ["Ik heb er nooit spijt van gehad. / Daar heb ik nooit spijt van gehad."] },
    { type: "ordre", question: "Parfois, mes amis me manquent.", mots: ["Soms", "mis", "ik", "mijn", "vrienden."], reponses: ["Soms mis ik mijn vrienden."] },
    { type: "dictee", audio: "Ik heb er nooit spijt van gehad.", traduction: "Je ne l'ai jamais regretté.", reponses: ["Ik heb er nooit spijt van gehad."] },
  ],
});
