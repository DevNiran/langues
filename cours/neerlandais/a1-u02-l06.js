Cours.lecon("neerlandais", {
  id: "a1-u02-l06",
  titre: "Deze, dit, die, dat : montrer",
  objectifs: ["Montrer ce qui est près", "Montrer ce qui est loin", "Désigner sans nommer"],
  vocabulaire: [
    { id: "nl.deze", en: "deze", fr: "ce, cette, ces … -ci (de, pluriel)", exemple: { en: "Deze fiets is van mij.", fr: "Ce vélo-ci est à moi." } },
    { id: "nl.dit", en: "dit", fr: "ce, cette … -ci (het)", exemple: { en: "Dit huis is te koop.", fr: "Cette maison-ci est à vendre." } },
    { id: "nl.die-a1-u02-l06", en: "die", fr: "ce, cette, ces … -là (de, pluriel)", exemple: { en: "Die man is mijn buurman.", fr: "Cet homme-là est mon voisin." } },
    { id: "nl.dat-boek", en: "dat boek", fr: "ce livre-là", exemple: { en: "Dat boek is erg mooi.", fr: "Ce livre-là est très beau." } },
    { id: "nl.hier", en: "hier", fr: "ici", exemple: { en: "Kom eens hier!", fr: "Viens un peu ici !" } },
    { id: "nl.daar", en: "daar", fr: "là, là-bas", exemple: { en: "Daar staat mijn auto.", fr: "Ma voiture est là-bas." } },
  ],
  grammaire: `## Quatre mots
| | ici | là |
|---|---|---|
| nom en **de**, pluriel | ***deze*** | ***die*** |
| nom en **het** | ***dit*** | ***dat*** |

L'astuce : les deux mots en **-t** (*di**t**, da**t***) vont avec *he**t***.

## Pluriel : jamais dit ni dat
*dit boek → **deze** boeken* ; *dat boek → **die** boeken*

## Désigner sans nommer : dit, dat
***Dit** is mijn zus.* — Voici ma sœur. ***Dat** zijn mijn ouders.* — Ce sont mes parents. Toujours *dit* et *dat* ici, même au pluriel.

## Tout seul
*Welke wil je? — **Deze**.* — Lequel veux-tu ? — Celui-ci.`,
  exercices: [
    { type: "trous", question: "___ fiets is van mij. (de, ici)", indice: "ce", reponses: ["Deze"] },
    { type: "paires", paires: [["deze", "ce, cette, ces … -ci (de, pluriel)"], ["dit", "ce, cette … -ci (het)"], ["die", "ce, cette, ces … -là (de, pluriel)"], ["dat boek", "ce livre-là"], ["hier", "ici"]] },
    { type: "trous", question: "___ huis is te koop. (het, ici)", indice: "cette", reponses: ["Dit"] },
    { type: "ordre", question: "Ce vélo-ci est à moi.", mots: ["Deze", "fiets", "is", "van", "mij."], reponses: ["Deze fiets is van mij."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ces livres-là »", options: ["die boeken", "dat boeken", "dit boeken"], reponse: "die boeken" },
    { type: "dictee", audio: "Dit huis is te koop.", traduction: "Cette maison-ci est à vendre.", reponses: ["Dit huis is te koop."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ce sont mes parents. »", options: ["Dat zijn mijn ouders.", "Die is mijn ouders.", "Deze bent mijn ouders."], reponse: "Dat zijn mijn ouders." },
    { type: "ecoute", audio: "Die man is mijn buurman.", traduction: "Cet homme-là est mon voisin.", options: ["Die man is mijn buurman.", "Dat boek is erg mooi.", "Kom eens hier!"], reponse: "Die man is mijn buurman." },
    { type: "traduction", sens: "fr-en", question: "Cet homme-là est mon voisin.", reponses: ["Die man is mijn buurman."] },
    { type: "ordre", question: "Ma voiture est là-bas.", mots: ["Daar", "staat", "mijn", "auto."], reponses: ["Daar staat mijn auto."] },
    { type: "dictee", audio: "Kom eens hier!", traduction: "Viens un peu ici !", reponses: ["Kom eens hier!"] },
  ],
});
