Cours.lecon("italien", {
  id: "b2-u09-l01",
  titre: "Texte : quitter Milan",
  objectifs: ["Suivre une argumentation", "Repérer les connecteurs", "Résumer un point de vue"],
  vocabulaire: [
    { id: "it.licenziarsi", en: "licenziarsi", fr: "démissionner", exemple: { en: "Mi sono licenziata un anno fa.", fr: "J'ai démissionné il y a un an." } },
    { id: "it.trasferirsi", en: "trasferirsi", fr: "déménager, s'installer", exemple: { en: "Ci siamo trasferiti in campagna.", fr: "Nous nous sommes installés à la campagne." } },
    { id: "it.l-affitto", en: "l'affitto", fr: "le loyer", exemple: { en: "L'affitto è troppo caro.", fr: "Le loyer est trop cher." } },
    { id: "it.gli-straordinari", en: "gli straordinari", fr: "les heures supplémentaires", exemple: { en: "Faccio sempre gli straordinari.", fr: "Je fais toujours des heures supplémentaires." } },
    { id: "it.guadagnare", en: "guadagnare", fr: "gagner (de l'argent)", exemple: { en: "Adesso guadagniamo di meno.", fr: "Maintenant, nous gagnons moins." } },
    { id: "it.pentirsi-di", en: "pentirsi di", fr: "regretter, se repentir de", exemple: { en: "Non ci siamo mai pentiti.", fr: "Nous n'avons jamais regretté." } },
  ],
  grammaire: `## Le texte
*Due anni fa io e mio marito ci siamo licenziati e ci siamo trasferiti da Milano in campagna.* *I nostri amici ci hanno presi per matti.*

*A dire il vero, all'inizio avevo dei dubbi anch'io.* *Da una parte, in città c'è di tutto; dall'altra, gli affitti sono troppo cari.* *Inoltre, a causa degli straordinari, ci vedevamo a malapena.*

*Adesso mio marito lavora da casa, mentre io ho aperto un piccolo forno.* *È vero che guadagniamo di meno, però spendiamo anche di meno.*

*Certo, non mancano gli svantaggi.* *L'ospedale è lontano e d'inverno la strada a volte è chiusa per neve.*

*Eppure non ce ne siamo mai pentiti.* *I bambini giocano all'aperto e la sera ceniamo tutti insieme.* *Per me la felicità è proprio questa.*

## La traduction
Il y a deux ans, mon mari et moi avons démissionné et quitté Milan pour la campagne. Nos amis nous ont pris pour des fous. À vrai dire, au début, j'avais moi aussi des doutes. D'un côté, en ville, il y a de tout ; de l'autre, les loyers sont trop chers. De plus, à cause des heures supplémentaires, nous nous voyions à peine. Maintenant, mon mari travaille de la maison, tandis que j'ai ouvert une petite boulangerie. C'est vrai que nous gagnons moins, mais nous dépensons moins aussi. Certes, les inconvénients ne manquent pas : l'hôpital est loin et l'hiver, la route est parfois fermée à cause de la neige. Et pourtant, nous ne l'avons jamais regretté. Les enfants jouent en plein air et le soir nous dînons tous ensemble. Pour moi, le bonheur, c'est exactement cela.

## À réutiliser
- *a dire il vero* — à vrai dire
- *da una parte…, dall'altra…* — d'un côté…, de l'autre
- *a malapena* — à peine
- *eppure* — et pourtant
- *proprio* — justement, vraiment`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Perché si vedevano a malapena?", options: ["per gli straordinari", "per la neve", "per i bambini"], reponse: "per gli straordinari" },
    { type: "paires", paires: [["licenziarsi", "démissionner"], ["trasferirsi", "déménager, s'installer"], ["l'affitto", "le loyer"], ["gli straordinari", "les heures supplémentaires"], ["guadagnare", "gagner (de l'argent)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Che cosa fa adesso la donna?", options: ["Ha aperto un forno.", "Lavora in ospedale.", "Lavora da casa."], reponse: "Ha aperto un forno." },
    { type: "ordre", question: "J'ai démissionné il y a un an.", mots: ["Mi", "sono", "licenziata", "un", "anno", "fa."], reponses: ["Mi sono licenziata un anno fa."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I nostri amici ci hanno presi per matti. »", options: ["Nos amis nous ont pris pour des fous.", "Nos amis sont devenus fous.", "Nos amis nous ont rendus fous."], reponse: "Nos amis nous ont pris pour des fous." },
    { type: "dictee", audio: "Ci siamo trasferiti in campagna.", traduction: "Nous nous sommes installés à la campagne.", reponses: ["Ci siamo trasferiti in campagna."] },
    { type: "trous", question: "Guadagniamo di meno, ___ spendiamo anche di meno.", indice: "mais", reponses: ["però / ma"] },
    { type: "ecoute", audio: "L'affitto è troppo caro.", traduction: "Le loyer est trop cher.", options: ["L'affitto è troppo caro.", "Faccio sempre gli straordinari.", "Adesso guadagniamo di meno."], reponse: "L'affitto è troppo caro." },
    { type: "traduction", sens: "fr-en", question: "Nous n'avons jamais regretté.", reponses: ["Non ci siamo mai pentiti. / Non ce ne siamo mai pentiti."] },
    { type: "ordre", question: "Nous n'avons jamais regretté.", mots: ["Non", "ci", "siamo", "mai", "pentiti."], reponses: ["Non ci siamo mai pentiti."] },
    { type: "dictee", audio: "Adesso guadagniamo di meno.", traduction: "Maintenant, nous gagnons moins.", reponses: ["Adesso guadagniamo di meno."] },
  ],
});
