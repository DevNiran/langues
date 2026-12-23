Cours.lecon("coreen", {
  id: "b2-u08-l01",
  titre: "Texte : quitter Séoul",
  objectifs: ["Suivre une argumentation", "Repérer les connecteurs", "Résumer un point de vue"],
  vocabulaire: [
    { id: "ko.isahada", en: "이사하다", rom: "isahada", fr: "déménager", exemple: { en: "지난달에 시골로 이사했어요.", rom: "jinandare sigollo isahaesseoyo.", fr: "Le mois dernier, nous avons déménagé à la campagne." } },
    { id: "ko.geumanduda", en: "그만두다", rom: "geumanduda", fr: "quitter, arrêter", exemple: { en: "회사를 그만두기로 했어요.", rom: "hoesareul geumandugiro haesseoyo.", fr: "J'ai décidé de quitter mon entreprise." } },
    { id: "ko.jangjeom", en: "장점", rom: "jangjeom", fr: "avantage", exemple: { en: "시골의 장점은 조용한 거예요.", rom: "sigorui jangjeomeun joyonghan geoyeyo.", fr: "L'avantage de la campagne, c'est le calme." } },
    { id: "ko.danjeom", en: "단점", rom: "danjeom", fr: "inconvénient", exemple: { en: "단점도 없지는 않아요.", rom: "danjeomdo eopjineun anayo.", fr: "Il y a aussi des inconvénients." } },
    { id: "ko.huhoehada", en: "후회하다", rom: "huhoehada", fr: "regretter", exemple: { en: "한 번도 후회한 적이 없어요.", rom: "han beondo huhoehan jeogi eopseoyo.", fr: "Je ne l'ai jamais regretté." } },
    { id: "ko.yeoyu", en: "여유", rom: "yeoyu", fr: "temps libre, sérénité", exemple: { en: "요즘 마음에 여유가 생겼어요.", rom: "yojeum maeume yeoyuga saenggyeosseoyo.", fr: "Ces temps-ci, je me sens plus serein." } },
  ],
  grammaire: `## Le texte
*저희 부부는 2년 전에 회사를 그만두고 서울을 떠나기로 했습니다.* *친구들은 우리에게 미쳤다고 했습니다.*

*솔직히 말하면 저도 처음에는 불안했습니다.* *서울에는 뭐든지 있는 반면에 집값이 너무 비쌌습니다.* *게다가 야근 때문에 서로 얼굴 볼 시간도 없었습니다.*

*지금 남편은 집에서 일하고 저는 작은 빵집을 하고 있습니다.* *수입은 줄었지만 쓰는 돈도 줄었습니다.*

*물론 단점도 있습니다.* *병원이 멀 뿐만 아니라 겨울에는 눈 때문에 길이 막히기도 합니다.*

*그럼에도 불구하고 후회한 적은 한 번도 없습니다.* *아이들은 마당에서 뛰어놀고 우리는 매일 저녁을 같이 먹습니다.* *저에게는 이것이 바로 행복입니다.*

## La traduction
Il y a deux ans, mon mari et moi avons décidé de quitter nos entreprises et de partir de Séoul. Nos amis nous ont dit que nous étions fous. Pour être franche, au début j'étais inquiète aussi. À Séoul, il y a tout, mais les logements étaient bien trop chers. De plus, à cause des heures supplémentaires, nous n'avions même pas le temps de nous voir. Maintenant, mon mari travaille à la maison et je tiens une petite boulangerie. Nos revenus ont baissé, mais nos dépenses aussi. Bien sûr, il y a des inconvénients. Non seulement l'hôpital est loin, mais en hiver la neige bloque parfois la route. Malgré tout, je n'ai jamais regretté. Les enfants courent dans la cour et nous dînons ensemble tous les soirs. Pour moi, c'est précisément cela, le bonheur.

## À réutiliser
- *솔직히 말하면* (soljiki malhamyeon) — pour être franc
- *게다가* (gedaga) — de plus
- *-기도 하다* (gido hada) — il arrive aussi que
- *그럼에도 불구하고* (geureomedo bulguhago) — malgré tout
- *바로* (baro) — précisément`,
  romanisation: {"야근 때문에":"yageun ttaemune","눈 때문에":"nun ttaemune","아이들 때문에":"aideul ttaemune","빵집을 해요.":"ppangjibeul haeyo.","회사에 다녀요.":"hoesae danyeoyo.","병원에서 일해요.":"byeongwoneseo ilhaeyo.","적이":"jeogi","회사를 그만두기로 했어요.":"hoesareul geumandugiro haesseoyo.","저는 회사를 그만두기로 했어요.":"jeoneun hoesareul geumandugiro haesseoyo."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "왜 서로 볼 시간이 없었어요?", options: ["야근 때문에", "눈 때문에", "아이들 때문에"], reponse: "야근 때문에" },
    { type: "paires", paires: [["이사하다", "déménager"], ["그만두다", "quitter, arrêter"], ["장점", "avantage"], ["단점", "inconvénient"], ["후회하다", "regretter"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "지금 아내는 무슨 일을 해요?", options: ["빵집을 해요.", "회사에 다녀요.", "병원에서 일해요."], reponse: "빵집을 해요." },
    { type: "ordre", question: "Le mois dernier, nous avons déménagé à la campagne.", mots: ["지난달에", "시골로", "이사했어요."], reponses: ["지난달에 시골로 이사했어요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quel inconvénient cite-t-elle ?", options: ["L'hôpital est loin.", "Le bruit la nuit.", "Le manque d'amis pour les enfants."], reponse: "L'hôpital est loin." },
    { type: "dictee", audio: "회사를 그만두기로 했어요.", traduction: "J'ai décidé de quitter mon entreprise.", reponses: ["회사를 그만두기로 했어요."] },
    { type: "trous", question: "한 번도 후회한 ___ 없어요.", indice: "fois, expérience", reponses: ["적이"] },
    { type: "ecoute", audio: "시골의 장점은 조용한 거예요.", traduction: "L'avantage de la campagne, c'est le calme.", options: ["시골의 장점은 조용한 거예요.", "단점도 없지는 않아요.", "한 번도 후회한 적이 없어요."], reponse: "시골의 장점은 조용한 거예요." },
    { type: "traduction", sens: "fr-en", question: "J'ai décidé de quitter mon entreprise.", reponses: ["회사를 그만두기로 했어요. / 저는 회사를 그만두기로 했어요."] },
    { type: "ordre", question: "Ces temps-ci, je me sens plus serein.", mots: ["요즘", "마음에", "여유가", "생겼어요."], reponses: ["요즘 마음에 여유가 생겼어요."] },
    { type: "dictee", audio: "한 번도 후회한 적이 없어요.", traduction: "Je ne l'ai jamais regretté.", reponses: ["한 번도 후회한 적이 없어요."] },
  ],
});
