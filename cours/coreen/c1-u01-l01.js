Cours.lecon("coreen", {
  id: "c1-u01-l01",
  titre: "Les hanja derrière les mots",
  objectifs: ["Reconnaître une syllabe sino-coréenne", "Deviner un mot nouveau", "Éviter les homonymes"],
  vocabulaire: [
    { id: "ko.hakgyo-c1-u01-l01", en: "학교", rom: "hakgyo", fr: "école (學校)", exemple: { en: "아이가 학교에 다녀요.", rom: "aiga hakgyoe danyeoyo.", fr: "L'enfant va à l'école." } },
    { id: "ko.haksaengjeung", en: "학생증", rom: "haksaengjeung", fr: "carte d'étudiant", exemple: { en: "학생증을 보여 주세요.", rom: "haksaengjeungeul boyeo juseyo.", fr: "Montrez-moi votre carte d'étudiant." } },
    { id: "ko.oegugin", en: "외국인", rom: "oegugin", fr: "étranger (personne)", exemple: { en: "외국인도 신청할 수 있습니다.", rom: "oegugindo sincheonghal su itseumnida.", fr: "Les étrangers peuvent aussi postuler." } },
    { id: "ko.sudo", en: "수도", rom: "sudo", fr: "capitale / eau courante", exemple: { en: "한국의 수도는 서울이다.", rom: "hangugui sudoneun seourida.", fr: "La capitale de la Corée est Séoul." } },
    { id: "ko.bulganeung", en: "불가능", rom: "bulganeung", fr: "impossible", exemple: { en: "그것은 불가능한 일이다.", rom: "geugeoseun bulganeunghan irida.", fr: "C'est une chose impossible." } },
    { id: "ko.hanja", en: "한자", rom: "hanja", fr: "caractères chinois", exemple: { en: "이름을 한자로 쓸 수 있어요?", rom: "ireumeul hanjaro sseul su isseoyo?", fr: "Savez-vous écrire votre nom en hanja ?" } },
  ],
  grammaire: `## Plus de la moitié du dictionnaire
Le coréen a emprunté au chinois comme le français au latin et au grec. On n'écrit plus guère les hanja, mais les **syllabes** gardent leur sens.

## Une syllabe, dix mots
| Syllabe | Sens | Mots |
|---|---|---|
| *학* 學 | étude | *학생* élève, *학교* école, *과**학*** science, *방**학*** vacances |
| *국* 國 | pays | *한국, 외국* étranger, *국민* peuple |
| *인* 人 | personne | *외국인, 인구* population, *인기* popularité |
| *실* 室 | salle | *교실* classe, *화장실* toilettes |
| *대* 大 | grand | *대학* université, *대통령* président |

## Préfixes et suffixes
| | |
|---|---|
| *불-, 비-, 무-* | in-, sans : ***불**가능, **무**료* gratuit |
| *최-* | le plus : ***최**고* le meilleur |
| *-적* | -ique : *역사**적*** historique |
| *-자* | celui qui : *기**자*** journaliste |

## Homonymes
*수도* : 首都 capitale, 水道 eau courante. *사과* : pomme (沙果) ou excuses (謝過).`,
  romanisation: {"학생증":"haksaengjeung","불가능해요.":"bulganeunghaeyo","불가능합니다.":"bulganeunghamnida","그건 불가능해요.":"geugeon bulganeunghaeyo"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le sens de « 학 » (學)", options: ["étude", "pays", "salle"], reponse: "étude" },
    { type: "paires", paires: [["학교", "école (學校)"], ["학생증", "carte d'étudiant"], ["외국인", "étranger (personne)"], ["수도", "capitale / eau courante"], ["불가능", "impossible"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 무료 » (無) veut dire", options: ["gratuit", "impossible", "étranger"], reponse: "gratuit" },
    { type: "ordre", question: "L'enfant va à l'école.", mots: ["아이가", "학교에", "다녀요."], reponses: ["아이가 학교에 다녀요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 실 » dans 교실, 화장실", options: ["salle", "personne", "grand"], reponse: "salle" },
    { type: "dictee", audio: "학생증을 보여 주세요.", traduction: "Montrez-moi votre carte d'étudiant.", reponses: ["학생증을 보여 주세요."] },
    { type: "trous", question: "___을 보여 주세요.", indice: "carte d'étudiant", reponses: ["학생증"] },
    { type: "ecoute", audio: "외국인도 신청할 수 있습니다.", traduction: "Les étrangers peuvent aussi postuler.", options: ["외국인도 신청할 수 있습니다.", "한국의 수도는 서울이다.", "그것은 불가능한 일이다."], reponse: "외국인도 신청할 수 있습니다." },
    { type: "traduction", sens: "fr-en", question: "C'est impossible.", reponses: ["불가능해요. / 불가능합니다. / 그건 불가능해요."] },
    { type: "ordre", question: "Savez-vous écrire votre nom en hanja ?", mots: ["이름을", "한자로", "쓸", "수", "있어요?"], reponses: ["이름을 한자로 쓸 수 있어요?"] },
    { type: "dictee", audio: "그것은 불가능한 일이다.", traduction: "C'est une chose impossible.", reponses: ["그것은 불가능한 일이다."] },
  ],
});
