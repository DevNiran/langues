Cours.lecon("russe", {
  id: "b2-u05-l01",
  titre: "Кто-то, кто-нибудь, никто, некого",
  objectifs: ["Distinguer -то et -нибудь", "Nier avec ни-", "Employer некогда, нечего"],
  vocabulaire: [
    { id: "ru.kto-to", en: "кто-то", fr: "quelqu'un (précis, inconnu)", exemple: { en: "Кто-то звонил тебе утром.", fr: "Quelqu'un t'a appelé ce matin." } },
    { id: "ru.kto-nibud", en: "кто-нибудь", fr: "quelqu'un (n'importe qui)", exemple: { en: "Кто-нибудь говорит по-французски?", fr: "Quelqu'un parle français ?" } },
    { id: "ru.kogda-nibud", en: "когда-нибудь", fr: "un jour, un jour ou l'autre", exemple: { en: "Когда-нибудь я поеду в Сибирь.", fr: "Un jour, j'irai en Sibérie." } },
    { id: "ru.nikakoy", en: "никакой", fr: "aucun", exemple: { en: "У меня нет никаких вопросов.", fr: "Je n'ai aucune question." } },
    { id: "ru.mne-nekogda", en: "мне некогда", fr: "je n'ai pas le temps", exemple: { en: "Извини, мне сейчас некогда.", fr: "Désolé, je n'ai pas le temps maintenant." } },
    { id: "ru.nechego", en: "нечего", fr: "il n'y a rien à", exemple: { en: "Мне нечего тебе сказать.", fr: "Je n'ai rien à te dire." } },
    { id: "ru.koye-chto", en: "кое-что", fr: "quelque chose (que je sais)", exemple: { en: "Я хочу тебе кое-что показать.", fr: "Je veux te montrer quelque chose." } },
  ],
  grammaire: `## -то ou -нибудь ?
| | Sens | Où |
|---|---|---|
| *кто-**то*** | une personne précise, qu'on ne connaît pas | passé, présent |
| *кто-**нибудь*** | peu importe qui | question, futur, ordre |
| ***кое**-кто* | je sais qui, je ne le dis pas | partout |

- *Он **что-то** сказал, но я не понял.*
- *Скажи **что-нибудь**!*

La série : *что, где, куда, когда, как, какой, почему* + **-то / -нибудь**. Plus soigné : *кто-либо*.

## Ни- : jamais sans не
*Никто **не** пришёл.* *Я нигде **не** был.* *Он никому ничего **не** сказал.*

La préposition coupe le mot : *ни **с** кем*, *ни **о** чём*.

## Не- accentué : il n'y a pas de quoi
Datif + *не-* + infinitif :
- *Мне **нéкогда** читать.* — Je n'ai pas le temps de lire.
- *Нам **нéкуда** идти.* — Nous n'avons nulle part où aller.
- *Мне **нé с кем** поговорить.* — Je n'ai personne à qui parler.
- *Нé за что!* — Il n'y a pas de quoi !`,
  exercices: [
    { type: "trous", question: "Ты куда-___ поедешь летом?", indice: "quelque part (question)", reponses: ["нибудь"] },
    { type: "paires", paires: [["кто-то", "quelqu'un (précis, inconnu)"], ["кто-нибудь", "quelqu'un (n'importe qui)"], ["когда-нибудь", "un jour, un jour ou l'autre"], ["никакой", "aucun"], ["мне некогда", "je n'ai pas le temps"]] },
    { type: "trous", question: "Там ___-то есть, я слышу шаги.", indice: "quelqu'un", reponses: ["кто"] },
    { type: "ordre", question: "Quelqu'un t'a appelé ce matin.", mots: ["Кто-то", "звонил", "тебе", "утром."], reponses: ["Кто-то звонил тебе утром."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je n'en ai parlé à personne. »", options: ["Я ни с кем об этом не говорил.", "Я с никем об этом говорил.", "Я не с кем об этом говорил."], reponse: "Я ни с кем об этом не говорил." },
    { type: "dictee", audio: "Кто-нибудь говорит по-французски?", traduction: "Quelqu'un parle français ?", reponses: ["Кто-нибудь говорит по-французски?"] },
    { type: "traduction", sens: "fr-en", question: "Je n'ai rien à te dire.", reponses: ["Мне нечего тебе сказать. / Мне тебе нечего сказать."] },
    { type: "ecoute", audio: "Когда-нибудь я поеду в Сибирь.", traduction: "Un jour, j'irai en Sibérie.", options: ["Когда-нибудь я поеду в Сибирь.", "У меня нет никаких вопросов.", "Извини, мне сейчас некогда."], reponse: "Когда-нибудь я поеду в Сибирь." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Не за что! »", options: ["Il n'y a pas de quoi !", "Pour rien au monde !", "Pourquoi pas ?"], reponse: "Il n'y a pas de quoi !" },
    { type: "ordre", question: "Je veux te montrer quelque chose.", mots: ["Я", "хочу", "тебе", "кое-что", "показать."], reponses: ["Я хочу тебе кое-что показать."] },
    { type: "dictee", audio: "Мне нечего тебе сказать.", traduction: "Je n'ai rien à te dire.", reponses: ["Мне нечего тебе сказать."] },
  ],
});
