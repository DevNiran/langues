Cours.lecon("espagnol", {
  id: "a1-u05-l02",
  titre: "Mi, tu, su, nuestro",
  objectifs: ["Dire à qui c'est", "Accorder le possessif", "Lever l'ambiguïté de su"],
  vocabulaire: [
    { id: "es.mi", en: "mi", fr: "mon / ma", exemple: { en: "Mi casa es pequeña.", fr: "Ma maison est petite." } },
    { id: "es.tu", en: "tu", fr: "ton / ta", exemple: { en: "¿Dónde está tu coche?", fr: "Où est ta voiture ?" } },
    { id: "es.su", en: "su", fr: "son / sa / leur / votre", exemple: { en: "Su perro es negro.", fr: "Son chien est noir." } },
    { id: "es.nuestro", en: "nuestro", fr: "notre", exemple: { en: "Nuestra hija estudia aquí.", fr: "Notre fille étudie ici." } },
    { id: "es.mis", en: "mis", fr: "mes", exemple: { en: "Estos son mis hijos.", fr: "Voici mes enfants." } },
    { id: "es.de-quien", en: "de quién", fr: "à qui", exemple: { en: "¿De quién es este libro?", fr: "À qui est ce livre ?" } },
  ],
  grammaire: `## Les possessifs
| | Singulier | Pluriel |
|---|---|---|
| mon, ma / mes | *mi* | *mis* |
| ton, ta / tes | *tu* | *tus* |
| son, sa / ses | *su* | *sus* |
| notre / nos | *nuestro, -a* | *nuestros, -as* |
| votre / vos | *vuestro, -a* | *vuestros, -as* |
| leur / leurs | *su* | *sus* |

*mi, tu, su* n'ont pas de féminin.

## Su : à lui, à elle, à eux, à vous ?
On précise au besoin : *el coche **de Ana***, *la casa **de ellos***.

## C'est à moi
*Es **mío**.* — *¿Es **tuyo**?*`,
  exercices: [
    { type: "trous", question: "___ padres son simpáticos.", indice: "mes", reponses: ["Mis"] },
    { type: "paires", paires: [["mi", "mon / ma"], ["tu", "ton / ta"], ["su", "son / sa / leur / votre"], ["nuestro", "notre"], ["mis", "mes"]] },
    { type: "trous", question: "___ casa es grande. (nosotros)", indice: "notre", reponses: ["Nuestra"] },
    { type: "ordre", question: "Ma maison est petite.", mots: ["Mi", "casa", "es", "pequeña."], reponses: ["Mi casa es pequeña."] },
    { type: "traduction", sens: "fr-en", question: "Où est ta voiture ?", reponses: ["¿Dónde está tu coche? / ¿Dónde está tu carro?"] },
    { type: "dictee", audio: "¿Dónde está tu coche?", traduction: "Où est ta voiture ?", reponses: ["¿Dónde está tu coche?"] },
    { type: "traduction", sens: "fr-en", question: "C'est mon livre.", reponses: ["Es mi libro. / Este es mi libro."] },
    { type: "ecoute", audio: "Su perro es negro.", traduction: "Son chien est noir.", options: ["Su perro es negro.", "Nuestra hija estudia aquí.", "Estos son mis hijos."], reponse: "Su perro es negro." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« leurs enfants »", options: ["sus hijos", "su hijos", "nuestros hijos"], reponse: "sus hijos" },
    { type: "ordre", question: "À qui est ce livre ?", mots: ["¿De", "quién", "es", "este", "libro?"], reponses: ["¿De quién es este libro?"] },
    { type: "dictee", audio: "Estos son mis hijos.", traduction: "Voici mes enfants.", reponses: ["Estos son mis hijos."] },
  ],
});
