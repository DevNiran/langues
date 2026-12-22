Cours.lecon("italien", {
  id: "a1-u06-l01",
  titre: "Di, a, da, in, su + article",
  objectifs: ["Souder préposition et article", "Choisir la bonne préposition", "Dire chez quelqu'un"],
  vocabulaire: [
    { id: "it.del", en: "del", fr: "du / de le", exemple: { en: "Il gatto del vicino è nero.", fr: "Le chat du voisin est noir." } },
    { id: "it.al", en: "al", fr: "au / à le", exemple: { en: "Andiamo al cinema.", fr: "Nous allons au cinéma." } },
    { id: "it.dal", en: "dal", fr: "du / chez le", exemple: { en: "Domani vado dal dentista.", fr: "Demain, je vais chez le dentiste." } },
    { id: "it.nel", en: "nel", fr: "dans le", exemple: { en: "Il latte è nel frigo.", fr: "Le lait est dans le frigo." } },
    { id: "it.sul", en: "sul", fr: "sur le", exemple: { en: "Il telefono è sul letto.", fr: "Le téléphone est sur le lit." } },
    { id: "it.con", en: "con", fr: "avec", exemple: { en: "Esco con gli amici.", fr: "Je sors avec des amis." } },
  ],
  grammaire: `## Le tableau à connaître
| | il | lo | la | l' | i | gli | le |
|---|---|---|---|---|---|---|---|
| di | *del* | *dello* | *della* | *dell'* | *dei* | *degli* | *delle* |
| a | *al* | *allo* | *alla* | *all'* | *ai* | *agli* | *alle* |
| da | *dal* | *dallo* | *dalla* | *dall'* | *dai* | *dagli* | *dalle* |
| in | *nel* | *nello* | *nella* | *nell'* | *nei* | *negli* | *nelle* |
| su | *sul* | *sullo* | *sulla* | *sull'* | *sui* | *sugli* | *sulle* |

*con* et *per* restent séparés : *con il, per la*.

## Da, le couteau suisse
- provenance : *Vengo **da** Milano.*
- chez : *Vado **da** Marco.*
- depuis : *Abito qui **da** tre anni.*

## Sans article
*a casa, a scuola, in centro, in ufficio, in banca*`,
  exercices: [
    { type: "trous", question: "Il latte è ___ frigo.", indice: "dans le", reponses: ["nel"] },
    { type: "paires", paires: [["del", "du / de le"], ["al", "au / à le"], ["dal", "du / chez le"], ["nel", "dans le"], ["sul", "sur le"]] },
    { type: "trous", question: "Vado ___ dentista.", indice: "chez le", reponses: ["dal"] },
    { type: "ordre", question: "Le chat du voisin est noir.", mots: ["Il", "gatto", "del", "vicino", "è", "nero."], reponses: ["Il gatto del vicino è nero."] },
    { type: "trous", question: "La casa ___ zio (di + lo)", indice: "de l' (oncle)", reponses: ["dello"] },
    { type: "dictee", audio: "Andiamo al cinema.", traduction: "Nous allons au cinéma.", reponses: ["Andiamo al cinema."] },
    { type: "traduction", sens: "fr-en", question: "Nous allons au cinéma.", reponses: ["Andiamo al cinema."] },
    { type: "ecoute", audio: "Domani vado dal dentista.", traduction: "Demain, je vais chez le dentiste.", options: ["Domani vado dal dentista.", "Il latte è nel frigo.", "Il telefono è sul letto."], reponse: "Domani vado dal dentista." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« sur la table (il tavolo) »", options: ["sul tavolo", "sulla tavolo", "su tavolo il"], reponse: "sul tavolo" },
    { type: "ordre", question: "Je sors avec des amis.", mots: ["Esco", "con", "gli", "amici."], reponses: ["Esco con gli amici."] },
    { type: "dictee", audio: "Il telefono è sul letto.", traduction: "Le téléphone est sur le lit.", reponses: ["Il telefono è sul letto."] },
  ],
});
