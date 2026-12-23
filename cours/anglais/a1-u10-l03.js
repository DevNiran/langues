Cours.lecon("anglais", {
  id: "a1-u10-l03",
  titre: "Les vêtements : I'm wearing…",
  objectifs: ["Nommer les vêtements", "Dire ce qu'on porte", "Décrire avec une couleur"],
  vocabulaire: [
    { id: "en.coat", en: "coat", fr: "manteau", exemple: { en: "You need a warm coat.", fr: "Tu as besoin d'un manteau chaud." } },
    { id: "en.shirt", en: "shirt", fr: "chemise", exemple: { en: "He's wearing a white shirt.", fr: "Il porte une chemise blanche." } },
    { id: "en.trousers", en: "trousers", fr: "pantalon", note: "Toujours pluriel. Aux États-Unis : pants.", exemple: { en: "These trousers are too long.", fr: "Ce pantalon est trop long." } },
    { id: "en.dress", en: "dress", fr: "robe", exemple: { en: "I like your new dress.", fr: "J'aime ta nouvelle robe." } },
    { id: "en.jumper", en: "jumper", fr: "pull", note: "Aux États-Unis : sweater.", exemple: { en: "My jumper is blue and green.", fr: "Mon pull est bleu et vert." } },
    { id: "en.hat", en: "hat", fr: "chapeau / bonnet", exemple: { en: "Put on your hat!", fr: "Mets ton bonnet !" } },
    { id: "en.put-on", en: "put on", fr: "mettre (un vêtement)", exemple: { en: "I put on my coat and go out.", fr: "Je mets mon manteau et je sors." } },
  ],
  grammaire: `## Porter : deux verbes
| Verbe | Sens | Exemple |
|---|---|---|
| *wear* | porter **sur soi** | *I'm wearing a coat.* |
| *carry* | porter **dans les mains** | *I'm carrying a bag.* |

Aujourd'hui → *I'm wearing* ; d'habitude → *I wear*.

## Mettre et enlever
- *put on* = mettre
- *take off* = enlever
- *get dressed* = s'habiller

## L'adjectif avant le nom
*a **white** shirt*, *a **long black** coat*. La couleur est juste avant le nom, et ne prend jamais de -s.

## Les couleurs
*red* (rouge), *blue* (bleu), *green* (vert), *yellow* (jaune), *black* (noir), *white* (blanc), *grey* (gris), *brown* (marron)

## Toujours au pluriel
*trousers, jeans, shorts, glasses* : *These jeans **are** new.* Pour compter : *a **pair of** jeans*.`,
  exercices: [
    { type: "trous", question: "He's ___ a white shirt.", indice: "porte", reponses: ["wearing"] },
    { type: "paires", paires: [["coat", "manteau"], ["shirt", "chemise"], ["trousers", "pantalon"], ["dress", "robe"], ["jumper", "pull"]] },
    { type: "traduction", sens: "fr-en", question: "J'aime ta robe.", reponses: ["I like your dress. / I love your dress."] },
    { type: "ordre", question: "Tu as besoin d'un manteau chaud.", mots: ["You", "need", "a", "warm", "coat."], reponses: ["You need a warm coat."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ce pantalon est noir. »", options: ["These trousers are black.", "This trousers is black.", "This trouser is blacks."], reponse: "These trousers are black." },
    { type: "dictee", audio: "He's wearing a white shirt.", traduction: "Il porte une chemise blanche.", reponses: ["He's wearing a white shirt. / He is wearing a white shirt."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je porte un sac. » (à la main)", options: ["I'm carrying a bag.", "I'm wearing a bag.", "I'm putting on a bag."], reponse: "I'm carrying a bag." },
    { type: "ecoute", audio: "These trousers are too long.", traduction: "Ce pantalon est trop long.", options: ["These trousers are too long.", "I like your new dress.", "My jumper is blue and green."], reponse: "These trousers are too long." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« un manteau rouge »", options: ["a red coat", "a coat red", "a red's coat"], reponse: "a red coat" },
    { type: "ordre", question: "Je mets mon manteau et je sors.", mots: ["I", "put", "on", "my", "coat", "and", "go", "out."], reponses: ["I put on my coat and go out."] },
    { type: "dictee", audio: "Put on your hat!", traduction: "Mets ton bonnet !", reponses: ["Put on your hat!"] },
  ],
});
