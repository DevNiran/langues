Cours.lecon("neerlandais", {
  id: "b2-u02-l01",
  titre: "Les verbes en fin de phrase",
  objectifs: ["Ordonner plusieurs verbes en fin de phrase", "Employer le double infinitif", "Construire avec laten"],
  vocabulaire: [
    { id: "nl.heb-kunnen-doen", en: "heb kunnen doen", fr: "ai pu faire", exemple: { en: "Ik weet dat ik het heb kunnen doen.", fr: "Je sais que j'ai pu le faire." } },
    { id: "nl.had-moeten", en: "had moeten", fr: "aurais dû", exemple: { en: "Je had eerder moeten bellen.", fr: "Tu aurais dû appeler plus tôt." } },
    { id: "nl.laten-repareren", en: "laten repareren", fr: "faire réparer", exemple: { en: "Ik laat mijn fiets repareren.", fr: "Je fais réparer mon vélo." } },
    { id: "nl.horen-zingen", en: "horen zingen", fr: "entendre chanter", exemple: { en: "Ik heb haar horen zingen.", fr: "Je l'ai entendue chanter." } },
    { id: "nl.blijven-staan", en: "blijven staan", fr: "rester debout / s'arrêter", exemple: { en: "Hij bleef even staan.", fr: "Il s'arrêta un instant." } },
    { id: "nl.omdat-ik-moest-werken", en: "omdat ik moest werken", fr: "parce que je devais travailler", exemple: { en: "Ik kwam niet omdat ik moest werken.", fr: "Je ne suis pas venu parce que je devais travailler." } },
  ],
  grammaire: `## Le double infinitif
Au parfait, un modal suivi d'un infinitif reste… à l'**infinitif** :
- *Ik heb het **kunnen doen**.* (pas « gekund »)
- *Ik heb **moeten werken**.*

Pareil avec *laten, zien, horen, gaan, komen, blijven* : *Ik ben **gaan** slapen.*

## L'ordre dans la subordonnée
Auxiliaire, modal, verbe principal en **dernier** :

*…dat ik het **heb kunnen doen**.*

## Deux verbes : deux ordres
*…dat hij **gewerkt heeft*** = *…dat hij **heeft gewerkt***. Les deux sont corrects.

## Laten
- faire faire : *Ik **laat** mijn haar **knippen**.* — Je me fais couper les cheveux.
- laisser : *Laat me slapen!*`,
  exercices: [
    { type: "trous", question: "Ik heb het ___ doen. (pouvoir)", indice: "pu", reponses: ["kunnen"] },
    { type: "paires", paires: [["heb kunnen doen", "ai pu faire"], ["had moeten", "aurais dû"], ["laten repareren", "faire réparer"], ["horen zingen", "entendre chanter"], ["blijven staan", "rester debout / s'arrêter"]] },
    { type: "trous", question: "Ik laat mijn fiets ___.", indice: "réparer", reponses: ["repareren / maken"] },
    { type: "ordre", question: "Je sais que j'ai pu le faire.", mots: ["Ik", "weet", "dat", "ik", "het", "heb", "kunnen", "doen."], reponses: ["Ik weet dat ik het heb kunnen doen."] },
    { type: "traduction", sens: "fr-en", question: "J'ai dû travailler.", reponses: ["Ik heb moeten werken. / Ik moest werken."] },
    { type: "dictee", audio: "Je had eerder moeten bellen.", traduction: "Tu aurais dû appeler plus tôt.", reponses: ["Je had eerder moeten bellen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je sais qu'il a pu venir. »", options: ["Ik weet dat hij heeft kunnen komen.", "Ik weet dat hij heeft gekund komen.", "Ik weet dat hij komen gekund heeft."], reponse: "Ik weet dat hij heeft kunnen komen." },
    { type: "ecoute", audio: "Ik laat mijn fiets repareren.", traduction: "Je fais réparer mon vélo.", options: ["Ik laat mijn fiets repareren.", "Ik heb haar horen zingen.", "Hij bleef even staan."], reponse: "Ik laat mijn fiets repareren." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ik laat mijn haar knippen. »", options: ["Je me fais couper les cheveux.", "Je me coupe les cheveux moi-même.", "Je laisse pousser mes cheveux."], reponse: "Je me fais couper les cheveux." },
    { type: "ordre", question: "Je ne suis pas venu parce que je devais travailler.", mots: ["Ik", "kwam", "niet", "omdat", "ik", "moest", "werken."], reponses: ["Ik kwam niet omdat ik moest werken."] },
    { type: "dictee", audio: "Hij bleef even staan.", traduction: "Il s'arrêta un instant.", reponses: ["Hij bleef even staan."] },
  ],
});
