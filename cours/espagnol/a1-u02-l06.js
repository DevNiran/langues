Cours.lecon("espagnol", {
  id: "a1-u02-l06",
  titre: "Les adjectifs : rojo, grande, azul",
  objectifs: ["Accorder l'adjectif", "Le placer après le nom", "Dire les couleurs"],
  vocabulaire: [
    { id: "es.rojo", en: "rojo", fr: "rouge", exemple: { en: "Tengo una bicicleta roja.", fr: "J'ai un vélo rouge." } },
    { id: "es.azul", en: "azul", fr: "bleu", exemple: { en: "Tus ojos son azules.", fr: "Tes yeux sont bleus." } },
    { id: "es.pequeno", en: "pequeño", fr: "petit", exemple: { en: "Vivimos en un pueblo pequeño.", fr: "Nous habitons un petit village." } },
    { id: "es.nuevo", en: "nuevo", fr: "nouveau / neuf", exemple: { en: "Mis zapatos son nuevos.", fr: "Mes chaussures sont neuves." } },
    { id: "es.dificil", en: "difícil", fr: "difficile", exemple: { en: "Las preguntas son difíciles.", fr: "Les questions sont difficiles." } },
    { id: "es.buen", en: "buen", fr: "bon (devant un nom masculin)", note: "Bueno perd son -o devant un nom masculin.", exemple: { en: "Es un buen restaurante.", fr: "C'est un bon restaurant." } },
  ],
  grammaire: `## L'accord
| | m. sing. | f. sing. | m. plur. | f. plur. |
|---|---|---|---|---|
| en **-o** | *rojo* | *roja* | *rojos* | *rojas* |
| en **-e** | *grande* | *grande* | *grandes* | *grandes* |
| consonne | *azul* | *azul* | *azules* | *azules* |

Mais les nationalités et *-dor* prennent un **-a** : *español → español**a***, *trabajador → trabajador**a***.

## La place
Normalement **après** le nom : *una casa **blanca***.

## Trois adjectifs raccourcis
| Forme | Devant | Exemple |
|---|---|---|
| *bueno → **buen*** | nom masculin | *un buen día* |
| *malo → **mal*** | nom masculin | *un mal día* |
| *grande → **gran*** | tout nom singulier | *una gran ciudad* (une grande ville) |

## Les couleurs
*blanco, negro, rojo, amarillo* (jaune), *verde, azul, gris, marrón* (marron), *rosa, naranja*`,
  exercices: [
    { type: "trous", question: "Las casas son blanc___.", indice: "terminaison", reponses: ["as"] },
    { type: "paires", paires: [["rojo", "rouge"], ["azul", "bleu"], ["pequeño", "petit"], ["nuevo", "nouveau / neuf"], ["difícil", "difficile"]] },
    { type: "trous", question: "Tus ojos son azul___.", indice: "terminaison", reponses: ["es"] },
    { type: "ordre", question: "J'ai un vélo rouge.", mots: ["Tengo", "una", "bicicleta", "roja."], reponses: ["Tengo una bicicleta roja."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« un bon restaurant »", options: ["un buen restaurante", "un bueno restaurante", "un bien restaurante"], reponse: "un buen restaurante" },
    { type: "dictee", audio: "Tus ojos son azules.", traduction: "Tes yeux sont bleus.", reponses: ["Tus ojos son azules."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« une grande ville »", options: ["una gran ciudad", "una granda ciudad", "un grande ciudad"], reponse: "una gran ciudad" },
    { type: "ecoute", audio: "Vivimos en un pueblo pequeño.", traduction: "Nous habitons un petit village.", options: ["Vivimos en un pueblo pequeño.", "Mis zapatos son nuevos.", "Las preguntas son difíciles."], reponse: "Vivimos en un pueblo pequeño." },
    { type: "traduction", sens: "fr-en", question: "Mes chaussures sont neuves.", reponses: ["Mis zapatos son nuevos."] },
    { type: "ordre", question: "C'est un bon restaurant.", mots: ["Es", "un", "buen", "restaurante."], reponses: ["Es un buen restaurante."] },
    { type: "traduction", sens: "fr-en", question: "J'ai un vélo rouge.", reponses: ["Tengo una bicicleta roja. / Tengo una bici roja."] },
    { type: "dictee", audio: "Las preguntas son difíciles.", traduction: "Les questions sont difficiles.", reponses: ["Las preguntas son difíciles."] },
  ],
});
