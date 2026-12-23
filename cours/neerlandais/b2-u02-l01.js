Cours.lecon("neerlandais", {
  id: "b2-u02-l01",
  titre: "Ik heb het kunnen doen : l'ordre des verbes",
  objectifs: ["Ordonner plusieurs verbes", "Employer le double infinitif", "Le faire dans une subordonnée"],
  vocabulaire: [
    { id: "nl.heb-kunnen-doen", en: "heb kunnen doen", fr: "ai pu faire", exemple: { en: "Ik weet dat ik het heb kunnen doen.", fr: "Je sais que j'ai pu le faire." } },
    { id: "nl.had-moeten", en: "had moeten", fr: "aurais dû", exemple: { en: "Je had eerder moeten bellen.", fr: "Tu aurais dû appeler plus tôt." } },
    { id: "nl.horen-zingen", en: "horen zingen", fr: "entendre chanter", exemple: { en: "Ik heb haar horen zingen.", fr: "Je l'ai entendue chanter." } },
    { id: "nl.blijven-staan", en: "blijven staan", fr: "rester debout / s'arrêter", exemple: { en: "Hij bleef even staan.", fr: "Il s'arrêta un instant." } },
    { id: "nl.omdat-ik-moest-werken", en: "omdat ik moest werken", fr: "parce que je devais travailler", exemple: { en: "Ik kwam niet omdat ik moest werken.", fr: "Je ne suis pas venu parce que je devais travailler." } },
    { id: "nl.heb-willen-zeggen", en: "heb willen zeggen", fr: "ai voulu dire", exemple: { en: "Dat heb ik niet willen zeggen.", fr: "Ce n'est pas ce que j'ai voulu dire." } },
  ],
  grammaire: `## Le double infinitif
Au parfait, un modal suivi d'un infinitif reste… à l'**infinitif** :
- *Ik heb het **kunnen doen**.* (pas « gekund »)
- *Ik heb **moeten werken**.*

Pareil avec *laten, zien, horen, gaan, komen, blijven* : *Ik ben **gaan** slapen.*

## Seul, il a son participe
*Ik heb het **gekund**. Ik heb het altijd **gewild**.*

## L'ordre dans la subordonnée
Auxiliaire, modal, verbe principal en **dernier** :
| … | auxiliaire | modal | verbe |
|---|---|---|---|
| *…dat ik het* | ***heb*** | ***kunnen*** | ***doen*** |

## Deux verbes : deux ordres
*…dat hij **gewerkt heeft*** = *…dat hij **heeft gewerkt***. Les deux sont corrects.`,
  exercices: [
    { type: "trous", question: "Ik heb het ___ doen. (pouvoir)", indice: "pu", reponses: ["kunnen"] },
    { type: "paires", paires: [["heb kunnen doen", "ai pu faire"], ["had moeten", "aurais dû"], ["horen zingen", "entendre chanter"], ["blijven staan", "rester debout / s'arrêter"], ["omdat ik moest werken", "parce que je devais travailler"]] },
    { type: "traduction", sens: "fr-en", question: "J'ai dû travailler.", reponses: ["Ik heb moeten werken. / Ik moest werken."] },
    { type: "ordre", question: "Je sais que j'ai pu le faire.", mots: ["Ik", "weet", "dat", "ik", "het", "heb", "kunnen", "doen."], reponses: ["Ik weet dat ik het heb kunnen doen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je sais qu'il a pu venir. »", options: ["Ik weet dat hij heeft kunnen komen.", "Ik weet dat hij heeft gekund komen.", "Ik weet dat hij komen gekund heeft."], reponse: "Ik weet dat hij heeft kunnen komen." },
    { type: "dictee", audio: "Je had eerder moeten bellen.", traduction: "Tu aurais dû appeler plus tôt.", reponses: ["Je had eerder moeten bellen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je l'ai entendue chanter. »", options: ["Ik heb haar horen zingen.", "Ik heb haar gehoord zingen.", "Ik heb haar horen gezongen."], reponse: "Ik heb haar horen zingen." },
    { type: "ecoute", audio: "Ik heb haar horen zingen.", traduction: "Je l'ai entendue chanter.", options: ["Ik heb haar horen zingen.", "Hij bleef even staan.", "Ik kwam niet omdat ik moest werken."], reponse: "Ik heb haar horen zingen." },
    { type: "trous", question: "Je had eerder ___ bellen.", indice: "dû", reponses: ["moeten"] },
    { type: "ordre", question: "Ce n'est pas ce que j'ai voulu dire.", mots: ["Dat", "heb", "ik", "niet", "willen", "zeggen."], reponses: ["Dat heb ik niet willen zeggen."] },
    { type: "dictee", audio: "Ik kwam niet omdat ik moest werken.", traduction: "Je ne suis pas venu parce que je devais travailler.", reponses: ["Ik kwam niet omdat ik moest werken."] },
  ],
});
