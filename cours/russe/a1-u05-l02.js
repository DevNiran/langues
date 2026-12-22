Cours.lecon("russe", {
  id: "a1-u05-l02",
  titre: "De 20 à 100, l'âge et les prix",
  objectifs: ["Compter jusqu'à 100", "Dire son âge", "Choisir год, года, лет"],
  vocabulaire: [
    { id: "ru.mne-let", en: "мне … лет", fr: "j'ai … ans", exemple: { en: "Мне тридцать лет.", fr: "J'ai trente ans." } },
    { id: "ru.skolko-vam-let", en: "сколько вам лет?", fr: "quel âge avez-vous ?", exemple: { en: "Извините, сколько вам лет?", fr: "Excusez-moi, quel âge avez-vous ?" } },
    { id: "ru.sorok", en: "сорок", fr: "quarante", exemple: { en: "Моей маме сорок лет.", fr: "Ma mère a quarante ans." } },
    { id: "ru.sto", en: "сто", fr: "cent", exemple: { en: "Это стоит сто рублей.", fr: "Ça coûte cent roubles." } },
    { id: "ru.skolko-stoit", en: "сколько стоит?", fr: "combien coûte", exemple: { en: "Сколько стоит этот хлеб?", fr: "Combien coûte ce pain ?" } },
    { id: "ru.rubl", en: "рубль", fr: "rouble", exemple: { en: "Билет стоит один рубль.", fr: "Le billet coûte un rouble." } },
  ],
  grammaire: `## Les dizaines
| | | |
|---|---|---|
| 20 *двадцать* | 30 *тридцать* | 40 *сорок* |
| 50 *пятьдесят* | 60 *шестьдесят* | 70 *семьдесят* |
| 80 *восемьдесят* | 90 *девяносто* | 100 *сто* |

On met à la suite : 25 = *двадцать пять*.

## La règle 1 – 2 – 5
Le nom dépend du **dernier** chiffre :
| Fin | An | Rouble |
|---|---|---|
| **1** | *год* | *рубль* |
| **2, 3, 4** | *года* | *рубля* |
| **5 à 20, 0** | *лет* | *рублей* |

*21 **год**, 22 **года**, 25 **лет*** — mais 11 à 14 : *лет*.

## L'âge : « à moi trente ans »
*мне, тебе, ему, ей, нам, вам, им* (datif) : *Ей двадцать лет.*`,
  exercices: [
    { type: "trous", question: "Мне двадцать один ___.", indice: "an", reponses: ["год"] },
    { type: "paires", paires: [["мне … лет", "j'ai … ans"], ["сколько вам лет?", "quel âge avez-vous ?"], ["сорок", "quarante"], ["сто", "cent"], ["сколько стоит?", "combien coûte"]] },
    { type: "trous", question: "Ему три ___.", indice: "ans", reponses: ["года"] },
    { type: "ordre", question: "J'ai trente ans.", mots: ["Мне", "тридцать", "лет."], reponses: ["Мне тридцать лет."] },
    { type: "trous", question: "Мне тридцать ___.", indice: "ans", reponses: ["лет"] },
    { type: "dictee", audio: "Извините, сколько вам лет?", traduction: "Excusez-moi, quel âge avez-vous ?", reponses: ["Извините, сколько вам лет?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "40", options: ["сорок", "четырдесят", "четырнадцать"], reponse: "сорок" },
    { type: "ecoute", audio: "Моей маме сорок лет.", traduction: "Ma mère a quarante ans.", options: ["Моей маме сорок лет.", "Это стоит сто рублей.", "Сколько стоит этот хлеб?"], reponse: "Моей маме сорок лет." },
    { type: "traduction", sens: "fr-en", question: "Combien ça coûte ?", reponses: ["Сколько это стоит? / Сколько стоит?"] },
    { type: "ordre", question: "Le billet coûte un rouble.", mots: ["Билет", "стоит", "один", "рубль."], reponses: ["Билет стоит один рубль."] },
    { type: "traduction", sens: "fr-en", question: "J'ai vingt ans.", reponses: ["Мне двадцать лет."] },
    { type: "dictee", audio: "Сколько стоит этот хлеб?", traduction: "Combien coûte ce pain ?", reponses: ["Сколько стоит этот хлеб?"] },
  ],
});
