Cours.lecon("espagnol", {
  id: "b2-u10-l01",
  titre: "Texte : quitter Madrid",
  objectifs: ["Suivre une argumentation", "Repérer les connecteurs", "Résumer un point de vue"],
  vocabulaire: [
    { id: "es.dejar-el-trabajo", en: "dejar el trabajo", fr: "quitter son travail", exemple: { en: "Dejé el trabajo hace un año.", fr: "J'ai quitté mon travail il y a un an." } },
    { id: "es.mudarse", en: "mudarse", fr: "déménager", exemple: { en: "Nos mudamos a un pueblo.", fr: "Nous avons déménagé dans un village." } },
    { id: "es.el-alquiler", en: "el alquiler", fr: "le loyer", exemple: { en: "El alquiler está por las nubes.", fr: "Le loyer est hors de prix." } },
    { id: "es.las-horas-extra", en: "las horas extra", fr: "les heures supplémentaires", exemple: { en: "Hago demasiadas horas extra.", fr: "Je fais trop d'heures supplémentaires." } },
    { id: "es.echar-de-menos", en: "echar de menos", fr: "manquer à (sujet inversé)", exemple: { en: "A veces echo de menos el cine.", fr: "Parfois, le cinéma me manque." } },
    { id: "es.arrepentirse-de", en: "arrepentirse de", fr: "regretter", exemple: { en: "Nunca nos hemos arrepentido.", fr: "Nous n'avons jamais regretté." } },
  ],
  grammaire: `## Le texte
*Hace dos años, mi marido y yo dejamos el trabajo y nos mudamos de Madrid a un pueblo.* *Nuestros amigos nos tomaron por locos.*

*La verdad es que al principio yo también tenía dudas.* *Por un lado, en la ciudad hay de todo; por otro, los alquileres están por las nubes.* *Además, con tantas horas extra, apenas nos veíamos.*

*Ahora mi marido trabaja desde casa, mientras que yo he abierto una pequeña panadería.* *Es cierto que ganamos menos, pero también gastamos menos.*

*Por supuesto, hay inconvenientes.* *El hospital queda lejos y a veces echo de menos a mis amigas.*

*Sin embargo, nunca nos hemos arrepentido.* *Los niños juegan al aire libre y por la noche cenamos todos juntos.* *Para mí, eso es precisamente la felicidad.*

## La traduction
Il y a deux ans, mon mari et moi avons quitté notre travail et déménagé de Madrid dans un village. Nos amis nous ont pris pour des fous. La vérité, c'est qu'au début j'avais moi aussi des doutes. D'un côté, en ville, il y a de tout ; de l'autre, les loyers sont hors de prix. De plus, avec tant d'heures supplémentaires, nous nous voyions à peine. Maintenant, mon mari travaille de la maison, tandis que j'ai ouvert une petite boulangerie. Il est vrai que nous gagnons moins, mais nous dépensons moins aussi. Bien sûr, il y a des inconvénients : l'hôpital est loin et parfois mes amies me manquent. Cependant, nous n'avons jamais regretté. Les enfants jouent au grand air et le soir nous dînons tous ensemble. Pour moi, c'est précisément cela, le bonheur.

## À réutiliser
- *la verdad es que…* — à vrai dire
- *por un lado…, por otro…* — d'un côté…, de l'autre
- *apenas* — à peine ; *estar por las nubes* — être hors de prix
- *mientras que* — tandis que
- *sin embargo* — cependant`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "¿Por qué apenas se veían?", options: ["por las horas extra", "por los niños", "por el hospital"], reponse: "por las horas extra" },
    { type: "paires", paires: [["dejar el trabajo", "quitter son travail"], ["mudarse", "déménager"], ["el alquiler", "le loyer"], ["las horas extra", "les heures supplémentaires"], ["echar de menos", "manquer à (sujet inversé)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "¿Qué hace ella ahora?", options: ["Tiene una panadería.", "Trabaja desde casa.", "Trabaja en un hospital."], reponse: "Tiene una panadería." },
    { type: "ordre", question: "J'ai quitté mon travail il y a un an.", mots: ["Dejé", "el", "trabajo", "hace", "un", "año."], reponses: ["Dejé el trabajo hace un año."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Echo de menos a mis amigas. »", options: ["Mes amies me manquent.", "Je manque à mes amies.", "Je jette moins mes amies."], reponse: "Mes amies me manquent." },
    { type: "dictee", audio: "Nos mudamos a un pueblo.", traduction: "Nous avons déménagé dans un village.", reponses: ["Nos mudamos a un pueblo."] },
    { type: "trous", question: "Nunca nos hemos arrepentido ___ eso.", indice: "de", reponses: ["de"] },
    { type: "ecoute", audio: "El alquiler está por las nubes.", traduction: "Le loyer est hors de prix.", options: ["El alquiler está por las nubes.", "Hago demasiadas horas extra.", "A veces echo de menos el cine."], reponse: "El alquiler está por las nubes." },
    { type: "traduction", sens: "fr-en", question: "Le loyer est hors de prix.", reponses: ["El alquiler está por las nubes."] },
    { type: "ordre", question: "Nous n'avons jamais regretté.", mots: ["Nunca", "nos", "hemos", "arrepentido."], reponses: ["Nunca nos hemos arrepentido."] },
    { type: "dictee", audio: "A veces echo de menos el cine.", traduction: "Parfois, le cinéma me manque.", reponses: ["A veces echo de menos el cine."] },
  ],
});
