Cours.lecon("neerlandais", {
  id: "a2-u01-l01",
  titre: "Ik heb gewerkt",
  objectifs: ["Raconter au passé", "Former le participe régulier", "Choisir -t ou -d"],
  vocabulaire: [
    { id: "nl.ik-heb-gewerkt", en: "ik heb gewerkt", fr: "j'ai travaillé", exemple: { en: "Ik heb gisteren gewerkt.", fr: "J'ai travaillé hier." } },
    { id: "nl.gemaakt", en: "gemaakt", fr: "fait", exemple: { en: "Wie heeft dit gemaakt?", fr: "Qui a fait ça ?" } },
    { id: "nl.geleerd", en: "geleerd", fr: "appris", exemple: { en: "Ik heb veel geleerd.", fr: "J'ai beaucoup appris." } },
    { id: "nl.betaald", en: "betaald", fr: "payé", exemple: { en: "Heb je al betaald?", fr: "Tu as déjà payé ?" } },
    { id: "nl.al", en: "al", fr: "déjà", exemple: { en: "We hebben al gegeten.", fr: "Nous avons déjà mangé." } },
    { id: "nl.gewoond", en: "gewoond", fr: "habité", exemple: { en: "Zij heeft in Parijs gewoond.", fr: "Elle a habité à Paris." } },
  ],
  grammaire: `## Hebben … participe à la fin
*Ik **heb** gisteren met Tim **gespeeld**.*

## ge- + radical + -t ou -d
On met **-t** si le radical (infinitif sans *-en*) finit par une consonne de **'t kofschip** (t, k, f, s, ch, p), sinon **-d**.
| Infinitif | Dernière lettre | Participe |
|---|---|---|
| *werken* | k | *gewerk**t*** |
| *fietsen* | s | *gefiets**t*** |
| *leren* | r | *geleer**d*** |
| *wonen* | n | *gewoon**d*** |

On regarde l'**infinitif** : *reizen* (z) → *gereis**d***.

## Sans ge-
*be-, ver-, ont-, her-, er-* : *betalen → betaald, vertellen → verteld*

## Séparables
*opbellen → op**ge**beld*`,
  exercices: [
    { type: "trous", question: "Ik heb hard ___ (werken).", indice: "travaillé", reponses: ["gewerkt"] },
    { type: "paires", paires: [["ik heb gewerkt", "j'ai travaillé"], ["gemaakt", "fait"], ["geleerd", "appris"], ["betaald", "payé"], ["al", "déjà"]] },
    { type: "trous", question: "Zij heeft hier ___ (wonen).", indice: "habité", reponses: ["gewoond"] },
    { type: "ordre", question: "J'ai travaillé hier.", mots: ["Ik", "heb", "gisteren", "gewerkt."], reponses: ["Ik heb gisteren gewerkt."] },
    { type: "trous", question: "Heb je al ___ (betalen)?", indice: "payé", reponses: ["betaald"] },
    { type: "dictee", audio: "Wie heeft dit gemaakt?", traduction: "Qui a fait ça ?", reponses: ["Wie heeft dit gemaakt?"] },
    { type: "traduction", sens: "fr-en", question: "Qui a fait ça ?", reponses: ["Wie heeft dit gemaakt? / Wie heeft dat gemaakt?"] },
    { type: "ecoute", audio: "Ik heb veel geleerd.", traduction: "J'ai beaucoup appris.", options: ["Ik heb veel geleerd.", "Heb je al betaald?", "We hebben al gegeten."], reponse: "Ik heb veel geleerd." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "participe de « reizen »", options: ["gereisd", "gereist", "gereizd"], reponse: "gereisd" },
    { type: "ordre", question: "Elle a habité à Paris.", mots: ["Zij", "heeft", "in", "Parijs", "gewoond."], reponses: ["Zij heeft in Parijs gewoond."] },
    { type: "dictee", audio: "We hebben al gegeten.", traduction: "Nous avons déjà mangé.", reponses: ["We hebben al gegeten."] },
  ],
});
