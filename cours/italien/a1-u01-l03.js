Cours.lecon("italien", {
  id: "a1-u01-l03",
  titre: "Les sons de l'italien",
  objectifs: ["Lire c, ch, g, gh, gli, gn, sc", "Faire entendre les doubles consonnes", "Placer l'accent tonique"],
  vocabulaire: [
    { id: "it.cena", en: "cena", fr: "dîner", note: "c + e ou i = « tch » : « tchéna ».", exemple: { en: "La cena è pronta.", fr: "Le dîner est prêt." } },
    { id: "it.chi", en: "chi", fr: "qui", note: "ch + e ou i = « k » : « ki ».", exemple: { en: "Chi è?", fr: "Qui est-ce ?" } },
    { id: "it.gelato", en: "gelato", fr: "glace", note: "g + e ou i = « dj » : « djélato ».", exemple: { en: "Un gelato, per favore.", fr: "Une glace, s'il vous plaît." } },
    { id: "it.spaghetti", en: "spaghetti", fr: "spaghettis", note: "gh + e ou i = « g » dur. Et « tt » : double consonne, on la tient plus longtemps.", exemple: { en: "Mi piacciono gli spaghetti.", fr: "J'aime les spaghettis." } },
    { id: "it.figlio", en: "figlio", fr: "fils", note: "gli = un « l » mouillé, proche de « li » dans « lion » prononcé vite : « fillio ».", exemple: { en: "Mio figlio si chiama Marco.", fr: "Mon fils s'appelle Marco." } },
    { id: "it.bagno", en: "bagno", fr: "salle de bain / toilettes", note: "gn = « gn » comme en français.", exemple: { en: "Dov'è il bagno?", fr: "Où sont les toilettes ?" } },
    { id: "it.pesce", en: "pesce", fr: "poisson", note: "sc + e ou i = « ch » : « péché ». Et sch = « sk ».", exemple: { en: "Mangio il pesce.", fr: "Je mange du poisson." } },
    { id: "it.nonno", en: "nonno", fr: "grand-père", note: "nn double : on appuie sur le n. « nono » avec un seul n veut dire « neuvième » !", exemple: { en: "Mio nonno è italiano.", fr: "Mon grand-père est italien." } },
    { id: "it.anno", en: "anno", fr: "année", note: "Double n indispensable : sans lui, le mot devient très gênant.", exemple: { en: "Buon anno!", fr: "Bonne année !" } },
    { id: "it.casa", en: "casa", fr: "maison", note: "Un seul s entre voyelles : souvent « z » au nord, « s » au sud. Les deux sont corrects.", exemple: { en: "La mia casa è grande.", fr: "Ma maison est grande." } },
    { id: "it.telefono", en: "telefono", fr: "téléphone", note: "Accent sur l'antépénultième : te-LÉ-fo-no, sans accent écrit.", exemple: { en: "Il mio telefono è nuovo.", fr: "Mon téléphone est neuf." } },
    { id: "it.citta", en: "città", fr: "ville", note: "L'accent écrit indique une syllabe finale forte : cit-TÀ.", exemple: { en: "Roma è una bella città.", fr: "Rome est une belle ville." } },
  ],
  grammaire: `## C et G : dur ou doux ?
Tout dépend de la voyelle qui suit :

| Écrit | Son | Exemple |
|---|---|---|
| ca, co, cu, **che, chi** | « k » | *casa*, *chi* |
| **ce, ci** | « tch » | *cena*, *ciao* |
| ga, go, gu, **ghe, ghi** | « g » | *spaghetti* |
| **ge, gi** | « dj » | *gelato* |
| **sce, sci** | « ch » | *pesce* |
| sche, schi | « sk » | *scherzo* |

Retenez : en italien, le **h** rend le son **dur** (le contraire du français « ch »).

## Gli et gn
- **gli** : un « l » mouillé, *figlio*, *famiglia*.
- **gn** : comme en français, *bagno*, *lasagne*.

## Les doubles consonnes : elles changent le sens
Une consonne double se **tient plus longtemps**, avec une petite pause avant :
- *nono* (neuvième) / *nonno* (grand-père)
- *pala* (pelle) / *palla* (balle)
- *caro* (cher) / *carro* (char)

## Voyelles et accent tonique
- Toutes les voyelles se prononcent, **le e final aussi** ; **u** = « ou ».
- L'accent tombe le plus souvent sur l'**avant-dernière** syllabe : *a-MI-co*, *ra-GAZ-zo*.
- Parfois plus tôt, sans signe : *te-LE-fo-no*, *MAC-chi-na*. On les apprend avec le mot.
- Un accent écrit marque une **finale** forte : *cit-TÀ*, *caf-FÈ*, *per-CHÉ*.

Le **r** est roulé, comme en espagnol.`,
  exercices: [
    { type: "ecoute", audio: "nonno", traduction: "grand-père", options: ["nonno", "nono"], reponse: "nonno", explication: "Le double n se tient plus longtemps." },
    { type: "ecoute", audio: "palla", traduction: "balle", options: ["palla", "pala"], reponse: "palla" },
    { type: "qcm", consigne: "Comment se prononce « chi » ?", question: "chi", audio: "chi", options: ["« ki »", "« chi » comme en français", "« tchi »"], reponse: "« ki »" },
    { type: "qcm", consigne: "Comment se prononce « cena » ?", question: "cena", audio: "cena", options: ["« tchéna »", "« sséna »", "« kéna »"], reponse: "« tchéna »" },
    { type: "paires", paires: [["gelato", "glace"], ["pesce", "poisson"], ["figlio", "fils"], ["città", "ville"]] },
    { type: "dictee", audio: "spaghetti", traduction: "spaghettis", reponses: ["spaghetti"], explication: "« gh » pour le g dur, et un double t." },
    { type: "traduction", sens: "fr-en", question: "Une glace, s'il vous plaît.", reponses: ["Un gelato, per favore."] },
    { type: "ecoute", audio: "Dov'è il bagno?", traduction: "Où sont les toilettes ?", options: ["Dov'è il bagno?", "Dov'è il nonno?", "Dov'è la casa?"], reponse: "Dov'è il bagno?" },
    { type: "trous", question: "Mio ___ è italiano. (grand-père)", indice: "grand-père", reponses: ["nonno"] },
    { type: "qcm", consigne: "Où est la syllabe forte de « telefono » ?", question: "telefono", audio: "telefono", options: ["te-LE-fo-no", "te-le-FO-no", "te-le-fo-NO"], reponse: "te-LE-fo-no" },
    { type: "dictee", audio: "Chi è?", traduction: "Qui est-ce ?", reponses: ["Chi è?"] },
    { type: "traduction", sens: "fr-en", question: "Bonne année !", reponses: ["Buon anno!"], explication: "Attention au double n de « anno »." },
    { type: "trous", question: "Roma è una bella ___. (ville)", indice: "ville", reponses: ["città"] },
    { type: "dictee", audio: "Mangio il pesce.", traduction: "Je mange du poisson.", reponses: ["Mangio il pesce."] },
    { type: "traduction", sens: "en-fr", question: "La cena è pronta.", reponses: ["Le dîner est prêt."] },
  ],
});
