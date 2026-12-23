Cours.lecon("coreen", {
  id: "b1-u07-l01",
  titre: "아서, 니까, 기 때문에",
  objectifs: ["Choisir entre trois « parce que »", "Donner une raison à un ordre", "Remercier et s'excuser"],
  vocabulaire: [
    { id: "ko.neujeoseo", en: "늦어서", rom: "neujeoseo", fr: "parce que (je suis) en retard", exemple: { en: "늦어서 죄송합니다.", rom: "neujeoseo joesonghamnida.", fr: "Excusez-moi d'être en retard." } },
    { id: "ko.chuunikka", en: "추우니까", rom: "chuunikka", fr: "puisqu'il fait froid", exemple: { en: "추우니까 옷을 입으세요.", rom: "chuunikka oseul ibeuseyo.", fr: "Il fait froid, couvrez-vous." } },
    { id: "ko.bi-ttaemune", en: "비 때문에", rom: "bi ttaemune", fr: "à cause de la pluie", exemple: { en: "비 때문에 경기가 취소됐어요.", rom: "bi ttaemune gyeonggiga chwisodwaesseoyo.", fr: "Le match a été annulé à cause de la pluie." } },
    { id: "ko.bappeugi-ttaemune", en: "바쁘기 때문에", rom: "bappeugi ttaemune", fr: "parce qu'(il est) occupé", exemple: { en: "요즘 바쁘기 때문에 못 가요.", rom: "yojeum bappeugi ttaemune mot gayo.", fr: "Je ne peux pas y aller parce que je suis occupé en ce moment." } },
    { id: "ko.deokbune", en: "덕분에", rom: "deokbune", fr: "grâce à", exemple: { en: "선생님 덕분에 합격했어요.", rom: "seonsaengnim deokbune hapgyeokaesseoyo.", fr: "J'ai réussi grâce à vous, professeur." } },
    { id: "ko.dowajusyeoseo", en: "도와주셔서", rom: "dowajusyeoseo", fr: "de m'avoir aidé", exemple: { en: "도와주셔서 감사합니다.", rom: "dowajusyeoseo gamsahamnida.", fr: "Merci de m'avoir aidé." } },
  ],
  grammaire: `## Trois « parce que »
| Forme | Emploi | Interdit |
|---|---|---|
| *-아서/어서* | cause naturelle, excuses, merci | ordre, proposition ; passé devant |
| *-(으)니까* | raison que je donne, ordre, conseil | excuses, merci |
| *-기 때문에* | cause logique, soignée | ordre, proposition |

- *배가 아파**서** 병원에 갔어요.* (baega apaseo byeongwone gasseoyo) — J'avais mal au ventre, je suis allé à l'hôpital.
- *시간이 없**으니까** 빨리 갑시다.* (sigani eopseunikka ppalli gapsida) — On n'a pas le temps, allons-y vite.

## Le passé
*-아서* **n'accepte pas** le passé : *늦**어서***, jamais *늦었어서*. Les deux autres l'acceptent : *비가 **왔으니까***, *비가 **왔기 때문에***.

## Nom + 때문에, nom + 덕분에
- *친구 **때문에*** (chingu ttaemune) — à cause d'un ami (reproche)
- *친구 **덕분에*** (chingu deokbune) — grâce à un ami

Attention : *학생 때문에* à cause de l'élève ; *학생**이기** 때문에* parce que je suis élève.`,
  romanisation: {"도와주셔서 감사합니다.":"dowajusyeoseo gamsahamnida.","도와주니까 감사합니다.":"dowajunikka gamsahamnida.","도와주기 때문에 감사합니다.":"dowajugi ttaemune gamsahamnida.","추우니까 창문을 닫으세요.":"chuunikka changmuneul dadeuseyo.","추워서 창문을 닫으세요.":"chuwoseo changmuneul dadeuseyo.","춥기 때문에 창문을 닫으세요.":"chupgi ttaemune changmuneul dadeuseyo.","때문에":"ttaemune","덕분에":"deokbune","늦어서 죄송합니다.":"neujeoseo joesonghamnida.","늦어서 미안합니다.":"neujeoseo mianhamnida.","늦어서 죄송해요.":"neujeoseo joesonghaeyo."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Merci de m'avoir aidé. »", options: ["도와주셔서 감사합니다.", "도와주니까 감사합니다.", "도와주기 때문에 감사합니다."], reponse: "도와주셔서 감사합니다." },
    { type: "paires", paires: [["늦어서", "parce que (je suis) en retard"], ["추우니까", "puisqu'il fait froid"], ["비 때문에", "à cause de la pluie"], ["바쁘기 때문에", "parce qu'(il est) occupé"], ["덕분에", "grâce à"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Raison + ordre : « Il fait froid, fermez la fenêtre. »", options: ["추우니까 창문을 닫으세요.", "추워서 창문을 닫으세요.", "춥기 때문에 창문을 닫으세요."], reponse: "추우니까 창문을 닫으세요." },
    { type: "ordre", question: "Il fait froid, couvrez-vous.", mots: ["추우니까", "옷을", "입으세요."], reponses: ["추우니까 옷을 입으세요."] },
    { type: "trous", question: "비 ___ 못 갔어요.", indice: "à cause de", reponses: ["때문에"] },
    { type: "dictee", audio: "비 때문에 경기가 취소됐어요.", traduction: "Le match a été annulé à cause de la pluie.", reponses: ["비 때문에 경기가 취소됐어요."] },
    { type: "trous", question: "친구 ___ 이겼어요.", indice: "grâce à", reponses: ["덕분에"] },
    { type: "ecoute", audio: "요즘 바쁘기 때문에 못 가요.", traduction: "Je ne peux pas y aller parce que je suis occupé en ce moment.", options: ["요즘 바쁘기 때문에 못 가요.", "선생님 덕분에 합격했어요.", "늦어서 죄송합니다."], reponse: "요즘 바쁘기 때문에 못 가요." },
    { type: "traduction", sens: "fr-en", question: "Excusez-moi d'être en retard.", reponses: ["늦어서 죄송합니다. / 늦어서 미안합니다. / 늦어서 죄송해요."] },
    { type: "ordre", question: "Excusez-moi d'être en retard.", mots: ["늦어서", "죄송합니다."], reponses: ["늦어서 죄송합니다."] },
    { type: "dictee", audio: "선생님 덕분에 합격했어요.", traduction: "J'ai réussi grâce à vous, professeur.", reponses: ["선생님 덕분에 합격했어요."] },
  ],
});
